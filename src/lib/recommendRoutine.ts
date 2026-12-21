// src/lib/recommendRoutine.ts

export type RoutineStep = "limpeza" | "tonico" | "tratamento" | "hidratacao" | "protetor";
export type StrongActiveGroup = "retinoide" | "acido_esfoliante" | "spicule";

export interface RoutineMeta {
  eligible: boolean;
  step?: RoutineStep;
  goals?: string[];           // ex.: ["manchas", "poros", "firmeza", "hidratacao"]
  actives?: string[];         // ex.: ["niacinamida", "acido_tranexamico", "retinal"]
  isGentle?: boolean;
  strongActive?: StrongActiveGroup;
  bestsellerBoost?: number;   // bônus manual opcional para priorizar ainda mais um SKU
  reason?: string;            // justificativa técnica escrita manualmente
}

export interface QuizAnswers {
  niche: string;
  profile?: string;
  sensitivity?: string;
  mainGoal?: string;
  routineStyle?: string;
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  categoryLabel?: string;
  description?: string;
  shortDescription?: string;
  tags?: string[];
  benefits?: string[];
  variants?: { id: string; price?: number }[];
  routineMeta?: RoutineMeta;
}

export interface RoutineItem<T extends Product = Product> {
  product: T;
  step: string;
  stepLabel: string;
  order: number;
  reason: string;
  strongActive?: StrongActiveGroup;
  isGlobalBestseller: boolean;
}

export interface CuratedRoutineResult<T extends Product = Product> {
  items: RoutineItem<T>[];
  warnings: string[];
  disclaimer: string;
  hasStrongActive: boolean;
}

const COSMETIC_DISCLAIMER =
  "Esta é uma sugestão cosmética da curadoria da loja e não substitui uma consulta com dermatologista (especialmente em casos de melasma persistente, acne moderada/grave, rosácea ou gestação).";

const normalize = (value = "") =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const toSlug = (value = "") =>
  normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function hasWord(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

// ---------------------------------------------------------------------------
// 1. Marcas e best-sellers globais (baseados nos mais vendidos mundiais de 2026)
// ---------------------------------------------------------------------------
const TRUSTED_BRANDS = new Set([
  "medicube",
  "celimax",
  "numbuzin",
  "haruharu",
  "haruharu wonder",
  "anua",
  "skin1004",
  "skin 1004",
  "dr. althea",
  "dr althea",
  "beauty of joseon",
  "round lab",
  "purito",
  "purito seoul",
  "cosrx",
  "biodance",
  "torriden",
]);

const GLOBAL_BESTSELLER_RULES: { pattern: RegExp; boost: number }[] = [
  // Protetores solares mais vendidos (inglês e português)
  { pattern: /\bbeauty of joseon\b.*\brelief sun\b/i, boost: 22 },
  { pattern: /\bround lab\b.*\bbirch juice\b.*\b(sun|sunscreen|protetor|spf|fps)\b/i, boost: 20 },
  { pattern: /\banua\b.*\bheartleaf\b.*\b(sun|sunscreen|protetor|spf|fps)\b/i, boost: 19 },
  { pattern: /\bcelimax\b.*\b(oil control|dark spot|pore)\b.*\b(sun|sunscreen|protetor|spf|fps)\b/i, boost: 18 },
  { pattern: /\bmedicube\b.*\b(sun|sunscreen|protetor|spf|fps)\b/i, boost: 17 },
  { pattern: /\bharuharu\b.*\bblack rice\b.*\b(airyfit|sun|sunscreen|protetor|spf|fps)\b/i, boost: 16 },

  // Medicube
  { pattern: /\bmedicube\b.*\bzero pore pad\b/i, boost: 18 },
  { pattern: /\bmedicube\b.*\bpdrn pink collagen\b/i, boost: 14 },
  { pattern: /\bmedicube\b.*\b(deep vita c|kojic acid)\b/i, boost: 12 },

  // Celimax
  { pattern: /\bcelimax\b.*\b(vita[- ]?a|retinal shot|retinal)\b/i, boost: 20 },
  { pattern: /\bcelimax\b.*\bpore\s*\+?\s*dark\s*spot\b/i, boost: 18 },
  { pattern: /\bcelimax\b.*\bheartleaf bha peeling pad\b/i, boost: 14 },

  // numbuzin
  { pattern: /\bnumbuzin\b.*\bno\.?\s*(5|9|3)\b/i, boost: 16 },
  { pattern: /\bnumbuzin\b.*\b(serum|toner|essence)\b/i, boost: 12 },

  // Haruharu Wonder
  { pattern: /\bharuharu\b.*\bblack rice\b.*\b(toner|tonico|cleansing)\b/i, boost: 16 },

  // Anua
  { pattern: /\banua\b.*\bniacinamide\s*10.*txa\s*4\b/i, boost: 16 },
  { pattern: /\banua\b.*\bazelaic\s*acid\s*10\b/i, boost: 15 },
  { pattern: /\banua\b.*\bheartleaf\b.*\b(cleansing|quercetinol|77)\b/i, boost: 14 },
  { pattern: /\banua\b.*\bpdrn\b/i, boost: 12 },

  // SKIN1004 / Dr. Althea / Purito / COSRX
  { pattern: /\bskin\s*1004\b.*\bcentella\b/i, boost: 14 },
  { pattern: /\bdr\.?\s*althea\b.*\b345 relief cream\b/i, boost: 16 },
  { pattern: /\bpurito\b.*\bmighty bamboo\b/i, boost: 13 },
  { pattern: /\bcosrx\b.*\b(salicylic acid|low ph good morning|bha blackhead)\b/i, boost: 13 },
];

// ---------------------------------------------------------------------------
// 2. Dicionário de palavras-chave validadas por queixa/perfil
// ---------------------------------------------------------------------------
const KEYWORD_MAP: Record<string, string[]> = {
  // Perfis de pele
  oleosa: ["bha", "salicilico", "salicylic", "niacinamida", "niacinamide", "niacin", "poro", "pore", "sebo", "sebum", "oil control", "matte"],
  seca: ["ceramida", "ceramide", "hialuronico", "hyaluronic", "hyaluron", "pantenol", "panthenol", "barreira", "barrier", "black rice", "arroz"],
  mista: ["niacinamida", "niacinamide", "niacin", "equilibr", "gel", "leve", "poro", "pore", "hialuronico", "hyaluronic", "black rice"],
  acneica: ["acne", "cica", "centella", "heartleaf", "bha", "salicilico", "salicylic", "azelaico", "azelaic", "zero pore", "calm"],
  madura: ["retinol", "retinal", "peptideo", "peptide", "colageno", "collagen", "pdrn", "exossoma", "exosome", "firming", "tightening"],

  // Objetivos principais (Skincare)
  manchas: [
    "dark spot",
    "pore dark",
    "txa",
    "tranexamico",
    "tranexamic",
    "arbutin",
    "alpha-arbutin",
    "niacinamida",
    "niacinamide",
    "niacin",
    "vitamina c",
    "vitamin c",
    "vita",
    "azelaico",
    "azelaic",
    "blemish",
    "glutathione",
    "kojic",
  ],
  firmeza: [
    "retinal",
    "retinol",
    "vita-a",
    "tightening",
    "peptideo",
    "peptide",
    "colageno",
    "collagen",
    "pdrn",
    "exossoma",
    "exosome",
    "firming",
    "nad+",
  ],
  poros: [
    "zero pore",
    "pore",
    "poro",
    "bha",
    "aha",
    "salicilico",
    "salicylic",
    "lha",
    "niacinamida",
    "niacinamide",
    "niacin",
    "oil control",
    "peeling pad",
  ],
  hidratacao: [
    "ceramida",
    "ceramide",
    "pantenol",
    "panthenol",
    "cica",
    "centella",
    "heartleaf",
    "hialuronico",
    "hyaluronic",
    "hyaluron",
    "barrier",
    "barreira",
    "black rice",
    "relief",
  ],

  // Haircare / Perfumes
  fino: ["volume", "leve", "raiz", "oleos"],
  seco: ["nutri", "frizz", "oleo", "oil", "repara", "sela", "brilho"],
  quimica: ["reconstru", "aminoacido", "proteina", "queratina", "danific", "peptideo", "repair"],
  queda: ["queda", "biotina", "cafeina", "caffeine", "tonico", "tonic", "fortale", "crescimento", "densidade", "exosome"],
  brilho: ["brilho", "espelhado", "maciez", "alinhamento", "seda", "silky"],
  doce: ["baunilha", "gourmand", "caramelo", "doce", "ambar", "fava tonka"],
  floral: ["floral", "rosa", "jasmim", "frutado", "fresco", "almiscar"],
  amadeirado: ["oud", "amadeirado", "especiaria", "intenso", "ambar", "extrait"],
  decant: ["decant", "5ml", "10ml", "fracionado"],
  frasco: ["100ml", "frasco", "lacrado", "edp"],
};

// Mantém toner pads (como Medicube Zero Pore Pad) elegíveis!
// Bloqueia apenas itens fora da rotina facial básica.
const INELIGIBLE_SKINCARE_REGEX =
  /\b(kit|duo|set|combo|discovery|capilar|cabelo|shampoo|hair|scalp|steamer|cartuchos?|refil|escova|cepillo|massageadora|roller|gua sha|brush|cilios|lash|labial|lip|labios|corporal|body|maos|hand|olhos|eye|sheet mask|clay pack|wrapping mask|gel mask|spot care|spot cover|microdart|acne patch|pimple patch)\b/i;

const STEP_LABELS: Record<string, string> = {
  limpeza: "Limpeza",
  tonico: "Tonificação / Preparo",
  tratamento: "Tratamento",
  hidratacao: "Hidratação e Reparação",
  protetor: "Proteção Solar",
  shampoo: "Limpeza Capilar",
  condicionador: "Condicionamento",
  "mascara-capilar": "Tratamento Capilar",
  "tonico-capilar": "Tônico para Couro Cabeludo",
  "finalizador-capilar": "Finalização",
};

// ---------------------------------------------------------------------------
// 3. Base científica ampliada para o "Por que indicamos"
// ---------------------------------------------------------------------------
const ACTIVE_SCIENCE: Record<string, { label: string; mechanism: string }> = {
  // Clareamento / Manchas / Antioxidantes
  niacinamida: {
    label: "Niacinamida (Vitamina B3)",
    mechanism:
      "inibe a transferência de melanossomas para os queratinócitos (reduzindo manchas superficiais), regula a produção de sebo e estimula a síntese de ceramidas",
  },
  acido_tranexamico: {
    label: "Ácido Tranexâmico",
    mechanism:
      "modula a cascata inflamatória (via plasmina) que ativa os melanócitos, sendo referência cosmética para manchas pós-inflamatórias e melasma leve",
  },
  vitamina_c: {
    label: "Vitamina C",
    mechanism:
      "neutraliza radicais livres induzidos por UV e inibe a enzima tirosinase, reduzindo a síntese de melanina e aumentando o viço",
  },
  alpha_arbutin: {
    label: "Alpha-Arbutin",
    mechanism:
      "inibe competitivamente a tirosinase de forma gradual e com baixo potencial irritativo, auxiliando no clareamento progressivo de áreas hiperpigmentadas",
  },
  acido_azelaico: {
    label: "Ácido Azelaico",
    mechanism:
      "possui ação anti-inflamatória, normaliza a queratinização dos poros e reduz a hiperatividade dos melanócitos — ótimo para peles com acne e vermelhidão",
  },
  glutationa: {
    label: "Glutationa",
    mechanism:
      "tripeptídeo antioxidante que atua na via da melanogênese favorecendo a síntese de feomelanina (mais clara) e combatendo o estresse oxidativo",
  },
  acido_kojico: {
    label: "Ácido Kójico",
    mechanism:
      "quela o cobre necessário para a ação da enzima tirosinase, auxiliando na redução da produção de melanina em áreas escurecidas",
  },

  // Anti-idade / Firmeza / Renovação
  retinal: {
    label: "Retinaldeído (Retinal)",
    mechanism:
      "converte-se em ácido retinoico em apenas uma etapa metabólica na pele, promovendo renovação celular e estímulo de colágeno com resposta mais rápida que o retinol",
  },
  retinol: {
    label: "Retinol",
    mechanism:
      "acelera a renovação epidérmica e estimula a síntese de colágeno dérmico, suavizando linhas finas e textura irregular com uso contínuo",
  },
  bakuchiol: {
    label: "Bakuchiol",
    mechanism:
      "ativo vegetal com sinalização semelhante ao retinoide para firmeza e renovação, porém com alta tolerabilidade para peles sensíveis",
  },
  nad: {
    label: "NAD+",
    mechanism:
      "coenzima envolvida no metabolismo energético celular e nos mecanismos de reparo e proteção contra o estresse oxidativo",
  },
  peptideos: {
    label: "Peptídeos",
    mechanism:
      "atuam como sinalizadores celulares que apoiam firmeza, elasticidade e integridade da matriz extracelular com excelente tolerabilidade",
  },
  colageno: {
    label: "Colágeno",
    mechanism:
      "forma um filme umectante na superfície que retém água, melhora o viço e suaviza linhas finas de desidratação",
  },
  pdrn: {
    label: "PDRN",
    mechanism:
      "fração de DNA purificado usada para apoiar a reparação tecidual, elasticidade e recuperação da barreira em peles sensibilizadas ou maduras",
  },
  exossoma: {
    label: "Exossomas / Microespículas",
    mechanism:
      "vesículas/estruturas de alta tecnologia que auxiliam na sinalização de reparo cutâneo e otimizam a permeação dos ativos da fórmula",
  },
  ginseng: {
    label: "Ginseng",
    mechanism:
      "rico em ginsenosídeos antioxidantes que ajudam a estimular a microcirculação cutânea e apoiar a elasticidade e vitalidade da pele",
  },

  // Esfoliação / Poros / Acne
  bha: {
    label: "Ácido Salicílico (BHA)",
    mechanism:
      "por ser lipossolúvel, penetra nos poros para solubilizar sebo oxidado e células mortas, auxiliando no controle de cravos e oleosidade",
  },
  aha: {
    label: "AHA (Ácido Glicólico/Lático)",
    mechanism:
      "promove esfoliação química superficial, desprendendo células mortas para refinar a textura e suavizar o relevo da pele",
  },
  lha: {
    label: "LHA",
    mechanism:
      "derivado lipossolúvel de esfoliação mais lenta e superficial que o BHA, ideal para desobstruir poros com menor risco de irritação",
  },
  pha: {
    label: "PHA (Gluconolactona)",
    mechanism:
      "esfoliante químico de molécula maior e ação gradual, que suaviza a textura retendo água e respeitando a barreira sensível",
  },
  tea_tree: {
    label: "Tea Tree (Melaleuca)",
    mechanism:
      "possui ação antimicrobiana e seborreguladora natural, ajudando a controlar lesões de acne e oleosidade excessiva",
  },

  // Barreira / Calmantes / Hidratação
  ceramidas: {
    label: "Ceramidas",
    mechanism:
      "repõem os lipídios estruturais do estrato córneo, reduzindo a perda transepidérmica de água (TEWL) e fortalecendo a barreira",
  },
  pantenol: {
    label: "Pantenol (Pró-vitamina B5)",
    mechanism:
      "atua como umectante e reparador epidérmico, auxiliando na recuperação da barreira e na redução de desconforto em peles reativas",
  },
  centella_asiatica: {
    label: "Centella Asiática / Heartleaf",
    mechanism:
      "concentram compostos calmantes e antioxidantes que ajudam a reduzir mediadores inflamatórios, vermelhidão e sensibilidade",
  },
  cha_verde: {
    label: "Chá Verde (Camellia Sinensis)",
    mechanism:
      "rico em polifenóis (EGCG) com ação antioxidante, calmante e coadjuvante no controle do sebo e da vermelhidão",
  },
  mugwort: {
    label: "Artemísia (Mugwort)",
    mechanism:
      "extrato botânico com ação anti-inflamatória e calmante, indicado para aliviar reatividade e desequilíbrio da barreira",
  },
  propolis: {
    label: "Própolis",
    mechanism:
      "rico em flavonoides com ação antioxidante, calmante e protetora, auxiliando na recuperação de peles sensibilizadas ou com acne",
  },
  mucina_caracol: {
    label: "Mucina de Caracol",
    mechanism:
      "contém alantoína, ácido glicólico natural e peptídeos que auxiliam na regeneração da barreira e na hidratação profunda",
  },
  acido_hialuronico: {
    label: "Ácido Hialurônico",
    mechanism:
      "molécula higroscópica que retém grande volume de água na epiderme, restaurando turgor e hidratação sem ocluir os poros",
  },
  beta_glucana: {
    label: "Beta-Glucana",
    mechanism:
      "polissacarídeo umectante e calmante que ajuda a reter hidratação e reforçar a resistência da barreira cutânea",
  },
  esqualano: {
    label: "Esqualano",
    mechanism:
      "emoliente biomimético leve que imita os lipídios naturais da pele, selando a hidratação sem obstruir os poros",
  },
  fermentados: {
    label: "Fermentados (Bifida / Galactomyces)",
    mechanism:
      "filtrados probióticos que equilibram o microbioma cutâneo, reforçam a barreira e melhoram luminosidade e textura",
  },
  seiva_betula: {
    label: "Seiva de Bétula (Birch Juice)",
    mechanism:
      "rica em aminoácidos e minerais que promovem hidratação imediata e conforto térmico em peles desidratadas",
  },
  extrato_arroz: {
    label: "Extrato de Arroz (Black Rice)",
    mechanism:
      "rico em polifenóis e aminoácidos antioxidantes, ajuda a proteger contra estresse oxidativo, hidratar e uniformizar o viço",
  },
  ectoin: {
    label: "Ectoína",
    mechanism:
      "molécula extremólita que estabiliza as membranas celulares e protege a barreira contra desidratação e agressões externas",
  },
  bambu: {
    label: "Extrato de Bambu",
    mechanism:
      "auxilia na hidratação leve e na recuperação da elasticidade e integridade da barreira cutânea",
  },

  // Haircare
  biotina: {
    label: "Biotina",
    mechanism:
      "vitamina do complexo B essencial na síntese de queratina, apoiando a resistência e a densidade dos fios",
  },
  cafeina: {
    label: "Cafeína",
    mechanism:
      "atua na microcirculação do couro cabeludo e auxilia no suporte ao ciclo de crescimento capilar",
  },
  queratina_aminoacidos: {
    label: "Queratina / Aminoácidos",
    mechanism:
      "repõem a massa proteica da haste capilar danificada, melhorando elasticidade, alinhamento e resistência à quebra",
  },
};

const ACTIVE_DETECTORS: { key: string; pattern: RegExp }[] = [
  { key: "niacinamida", pattern: /\b(niacinamid[ae]a?|niacin)\b/i },
  { key: "acido_tranexamico", pattern: /\b(acido tranexamico|tranexamic|txa)\b/i },
  { key: "vitamina_c", pattern: /\b(vitamina?\s*c|ascorbic|deep vita c|vita c)\b/i },
  { key: "alpha_arbutin", pattern: /\b(alpha[- ]?arbutin|alfa[- ]?arbutin|arbutin)\b/i },
  { key: "acido_azelaico", pattern: /\b(acido azelaico|azelaic)\b/i },
  { key: "glutationa", pattern: /\b(glutathion[ae]|glutationa)\b/i },
  { key: "acido_kojico", pattern: /\b(kojic|acido kojico)\b/i },
  { key: "retinal", pattern: /\b(retinal|vita[- ]?a)\b/i },
  { key: "retinol", pattern: /\bretinol\b/i },
  { key: "bakuchiol", pattern: /\bbakuchiol\b/i },
  { key: "nad", pattern: /\bnad\+?\b/i },
  { key: "peptideos", pattern: /\b(peptideos?|peptides?|matrixyl|argireline)\b/i },
  { key: "colageno", pattern: /\b(colageno|collagen)\b/i },
  { key: "pdrn", pattern: /\bpdrn\b/i },
  { key: "exossoma", pattern: /\b(exosome|exossoma|spicule|reedle|microespicula)\b/i },
  { key: "ginseng", pattern: /\bginseng\b/i },
  { key: "bha", pattern: /\b(bha|salicylic|acido salicilico|zero pore pad)\b/i },
  { key: "aha", pattern: /\b(aha|glicolico|glycolic|lactic|latico)\b/i },
  { key: "lha", pattern: /\blha\b/i },
  { key: "pha", pattern: /\b(pha|gluconolactona|gluconolactone)\b/i },
  { key: "tea_tree", pattern: /\b(tea tree|melaleuca)\b/i },
  { key: "ceramidas", pattern: /\b(ceramid[ae]s?)\b/i },
  { key: "pantenol", pattern: /\b(pantenol|panthenol|b5)\b/i },
  { key: "centella_asiatica", pattern: /\b(centella|cica|heartleaf|madecassoside|asiaticoside)\b/i },
  { key: "cha_verde", pattern: /\b(green tea|cha verde|matcha|camellia)\b/i },
  { key: "mugwort", pattern: /\b(mugwort|artemisia)\b/i },
  { key: "propolis", pattern: /\bpropolis\b/i },
  { key: "mucina_caracol", pattern: /\b(snail|caracol|mucin|mucina)\b/i },
  { key: "acido_hialuronico", pattern: /\b(hyaluron(?:ic)?|hialuronico)\b/i },
  { key: "beta_glucana", pattern: /\b(beta[- ]?glucan[a]?)\b/i },
  { key: "esqualano", pattern: /\b(squalane|esqualano)\b/i },
  { key: "fermentados", pattern: /\b(bifida|galactomyces|ferment)\b/i },
  { key: "seiva
