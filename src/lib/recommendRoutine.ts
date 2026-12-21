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
 { key: "seiva_betula", pattern: /\b(birch|betula)\b/i },
  { key: "extrato_arroz", pattern: /\b(black rice|rice|arroz)\b/i },
  { key: "ectoin", pattern: /\bectoin[a]?\b/i },
  { key: "bambu", pattern: /\b(bamboo|bambu)\b/i },
  { key: "biotina", pattern: /\b(biotin|biotina)\b/i },
  { key: "cafeina", pattern: /\b(caffeine|cafeina)\b/i },
  { key: "queratina_aminoacidos", pattern: /\b(keratin|queratina|amino acid|aminoacido)\b/i },
];

function isSensitiveSkin(answers: QuizAnswers): boolean {
  const sens = normalize(answers.sensitivity);
  return sens.includes("sensivel") || sens.includes("alta") || sens === "sim";
}

function getBestsellerBoost(product: Product): { boost: number; isBestseller: boolean } {
  if (typeof product.routineMeta?.bestsellerBoost === "number") {
    return {
      boost: product.routineMeta.bestsellerBoost,
      isBestseller: product.routineMeta.bestsellerBoost > 0,
    };
  }

  const label = normalize(`${product.brand ?? ""} ${product.name}`);
  let best = 0;
  for (const rule of GLOBAL_BESTSELLER_RULES) {
    if (rule.pattern.test(label) && rule.boost > best) {
      best = rule.boost;
    }
  }

  if (best > 0) return { boost: best, isBestseller: true };

  const brand = normalize(product.brand);
  if (brand && TRUSTED_BRANDS.has(brand)) {
    return { boost: 4, isBestseller: false };
  }
  return { boost: 0, isBestseller: false };
}

function detectStrongActive(product: Product): StrongActiveGroup | undefined {
  if (product.routineMeta?.strongActive) return product.routineMeta.strongActive;

  const name = normalize(product.name);
  if (/\b(spicule|microespicula|reedle|shot\s*\d+|7500)\b/i.test(name)) {
    return "spicule";
  }
  if (/\b(retinol|retinal|vita[- ]?a)\b/i.test(name)) {
    return "retinoide";
  }
  const isWashOff = /\b(cleanser|espuma|foam|gel de limpeza|limpador)\b/i.test(name);
  if (
    !isWashOff &&
    /\b(aha|bha|glicolico|glycolic|salicilico|salicylic|peeling|zero pore pad)\b/i.test(name)
  ) {
    return "acido_esfoliante";
  }
  return undefined;
}

function isProductEligible(product: Product, nicheSlug: string): boolean {
  if (product.routineMeta && typeof product.routineMeta.eligible === "boolean") {
    return product.routineMeta.eligible;
  }
  if (nicheSlug.includes("skincare")) {
    return !INELIGIBLE_SKINCARE_REGEX.test(normalize(product.name));
  }
  return true;
}

function getProductSlot(product: Product, nicheSlug: string): { slot: string; order: number } {
  if (product.routineMeta?.step) {
    const stepOrder: Record<RoutineStep, number> = {
      limpeza: 1,
      tonico: 2,
      tratamento: 3,
      hidratacao: 4,
      protetor: 5,
    };
    return { slot: product.routineMeta.step, order: stepOrder[product.routineMeta.step] };
  }

  const name = normalize(product.name);

  if (nicheSlug.includes("perfume")) {
    return { slot: `perfume-${product.id}`, order: 1 };
  }

  if (nicheSlug.includes("hair")) {
    if (/\bshampoo\b/.test(name)) return { slot: "shampoo", order: 1 };
    if (/\b(condicionador|conditioner)\b/.test(name)) return { slot: "condicionador", order: 2 };
    if (/\b(mascara|mask|tratamento|treatment)\b/.test(name)) return { slot: "mascara-capilar", order: 3 };
    if (/\b(tonico|tonic)\b/.test(name)) return { slot: "tonico-capilar", order: 4 };
    if (/\b(oleo|oil|leave-in|serum)\b/.test(name)) return { slot: "finalizador-capilar", order: 5 };
    return { slot: "hair-extra", order: 6 };
  }

  // Skincare: ordem fisiológica estrita (protetor antes de creme!)
  if (/\b(spf\s*\d+|fps\s*\d+|sun\s*(?:cream|fluid|stick|serum)|sunscreen|protetor solar|airyfit)\b/.test(name)) {
    return { slot: "protetor", order: 5 };
  }
  if (/\b(cleanser|cleansing|espuma|foam|gel de limpeza|limpador|oleo de limpeza|agua de limpeza|micelar|balm|sabonete)\b/.test(name)) {
    return { slot: "limpeza", order: 1 };
  }
  if (/\b(toner|tonico|pads?|discos?|essence|essencia)\b/.test(name)) {
    return { slot: "tonico", order: 2 };
  }
  if (/\b(serum|ampola|ampoule|shot|booster|bruma|mist)\b/.test(name)) {
    return { slot: "tratamento", order: 3 };
  }
  if (/\b(cream|creme|lotion|locao|moisturizer|milk|hidratante|jelly cream)\b/.test(name)) {
    return { slot: "hidratacao", order: 4 };
  }

  return { slot: "outro", order: 6 };
}

function getSearchText(product: Product): string {
  if (product.routineMeta) {
    return normalize(
      [
        product.brand ?? "",
        product.name,
        ...(product.routineMeta.actives ?? []),
        ...(product.routineMeta.goals ?? []),
      ].join(" ")
    );
  }
  return normalize(`${product.brand ?? ""} ${product.name}`);
}

function isGentleProduct(product: Product): boolean {
  if (product.routineMeta?.isGentle !== undefined) return product.routineMeta.isGentle;
  const name = normalize(product.name);
  return /\b(cica|centella|calm|calming|soothing|pantenol|panthenol|ceramid|ceramide|heartleaf|madecassoside|gentle|suave|mild|low ph|barrier|barreira|relief|hyaluronic|hialuronico|black rice)\b/.test(
    name
  );
}

function scoreProduct(product: Product, answers: QuizAnswers, sensitive: boolean): number {
  const text = getSearchText(product);
  let score = 0;

  const matchField = (fieldValue: string | undefined, weight: number) => {
    if (!fieldValue) return;
    const norm = normalize(fieldValue);

    for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
      if (norm.includes(key)) {
        const hits = keywords.filter((kw) => hasWord(text, kw)).length;
        score += Math.min(hits, 3) * weight;
      }
    }
  };

  matchField(answers.mainGoal, 5);
  matchField(answers.profile, 3);
  matchField(answers.routineStyle, 1);

  const goal = normalize(answers.mainGoal);
  if (goal.includes("manchas") && /\b(dark\s*spot|txa|tranexamic|tranexamico|arbutin)\b/i.test(text)) {
    score += 12;
  }
  if (goal.includes("firmeza") && /\b(retinal|vita[- ]?a|pdrn|peptide|peptideo)\b/i.test(text)) {
    score += 10;
  }
  if (goal.includes("poros") && /\b(zero pore|bha|peeling pad|oil control)\b/i.test(text)) {
    score += 12;
  }

  // Bônus para mais vendidos mundiais e marcas consolidadas
  score += getBestsellerBoost(product).boost;

  if (sensitive && isGentleProduct(product)) {
    score += 8;
  }

  return score;
}

function extractActives(product: Product): string[] {
  if (product.routineMeta?.actives?.length) {
    return product.routineMeta.actives;
  }
  // Analisa nome + descrição + tags + benefícios
  const text = normalize(
    [
      product.name,
      product.shortDescription ?? "",
      product.description ?? "",
      ...(product.tags ?? []),
      ...(product.benefits ?? []),
    ].join(" ")
  );
  return ACTIVE_DETECTORS.filter((d) => d.pattern.test(text)).map((d) => d.key);
}

function buildReason(product: Product, slot: string, answers: QuizAnswers): string {
  if (product.routineMeta?.reason) {
    return product.routineMeta.reason;
  }

  const name = normalize(product.name);
  const goal = normalize(answers.mainGoal);

  // Explicações específicas para ícones globais quando ainda não há reason manual
  if (/\bcelimax\b/.test(name) && /\bpore\s*\+?\s*dark\s*spot\b/.test(name) && slot !== "protetor") {
    return "Combina Niacinamida (inibe a transferência de melanina para a superfície e regula o sebo nos poros) com Ácido Tranexâmico (modula o estímulo inflamatório que agrava manchas pós-inflamatórias), com baixo risco de sensibilização.";
  }
  if (/\bmedicube\b/.test(name) && /\bzero pore pad\b/.test(name)) {
    return "Pads de esfoliação química (AHA/BHA) que removem células mortas na superfície e penetram nos poros para solubilizar sebo oxidado, auxiliando no controle de cravos e textura.";
  }
  if (/\bcelimax\b/.test(name) && /\b(retinal|vita[- ]?a)\b/.test(name)) {
    return "Atua com Retinaldeído, retinoide que se converte em ácido retinoico em apenas uma etapa metabólica na pele — estimulando renovação celular e colágeno com uso noturno gradual.";
  }

  const actives = extractActives(product).filter((key) => ACTIVE_SCIENCE[key]);

  if (slot === "protetor") {
    const uvNote = goal.includes("manchas")
      ? "Bloqueia a radiação UV que estimula a melanogênese, etapa indispensável para clarear manchas e evitar efeito rebote."
      : "Protege o colágeno da degradação fotoinduzida e previne hiperpigmentação ao longo do uso da rotina.";

    if (actives.length > 0) {
      const top = ACTIVE_SCIENCE[actives[0]];
      return `${uvNote} Contém ${top.label}, que ${top.mechanism}.`;
    }
    return uvNote;
  }

  if (actives.length >= 2) {
    const a1 = ACTIVE_SCIENCE[actives[0]];
    const a2 = ACTIVE_SCIENCE[actives[1]];
    return `Combina ${a1.label} (${a1.mechanism}) com ${a2.label} (${a2.mechanism}).`;
  }

  if (actives.length === 1) {
    const a1 = ACTIVE_SCIENCE[actives[0]];
    return `Atua por meio de ${a1.label}, que ${a1.mechanism}.`;
  }

  const stepFallbacks: Record<string, string> = {
    limpeza:
      "Etapa de higienização formulada para remover sebo, filtro solar e partículas poluentes preservando o filme hidrolipídico.",
    tonico:
      "Etapa de preparo que reequilibra o pH, repõe hidratação inicial e melhora a permeação dos ativos de tratamento aplicados em seguida.",
    tratamento:
      "Etapa concentrada destinada a entregar ativos direcionados após a limpeza, quando a absorção epidérmica é mais uniforme.",
    hidratacao:
      "Etapa de manutenção da barreira cutânea, reduzindo a perda transepidérmica de água (TEWL) e melhorando a tolerabilidade da rotina.",
  };

  return (
    stepFallbacks[slot] ??
    "Selecionado para cumprir uma etapa específica sem sobrepor ativos irritativos na mesma rotina."
  );
}

export function getCuratedRoutine<T extends Product>(
  products: T[],
  answers: QuizAnswers
): CuratedRoutineResult<T> {
  const targetSlug = toSlug(answers.niche);
  const targetLabel = normalize(answers.niche);
  const isSkincare = targetSlug.includes("skincare") || !targetSlug;
  const sensitive = isSensitiveSkin(answers);

  // 1. Filtra pela categoria
  const categoryPool = products.filter((p) => {
    const catSlug = toSlug(p.category ?? "");
    const catLabel = normalize(p.categoryLabel ?? "");
    return (
      (catSlug && catSlug === targetSlug) ||
      (catLabel && catLabel === targetLabel) ||
      (catSlug && targetSlug.includes(catSlug))
    );
  });

  const pool = categoryPool.length > 0 ? categoryPool : products;

  // 2. Filtra elegibilidade e trava ativos fortes se a pele for sensível
  const safePool = pool.filter((product) => {
    if (!isProductEligible(product, targetSlug)) return false;
    const strong = detectStrongActive(product);
    if (sensitive && strong) return false;
    return true;
  });

  // 3. Pontua e ordena
  const ranked = safePool
    .map((product, index) => {
      const { slot, order } = getProductSlot(product, targetSlug);
      const { isBestseller } = getBestsellerBoost(product);
      return {
        product,
        score: scoreProduct(product, answers, sensitive),
        index,
        slot,
        order,
        strongActive: detectStrongActive(product),
        isGlobalBestseller: isBestseller,
      };
    })
    .filter((item) => item.slot !== "outro")
    .sort((a, b) => b.score - a.score || a.index - b.index);

  const style = normalize(answers.routineStyle);
  const isComplete = style.includes("complet");
  const goal = normalize(answers.mainGoal);

  const seenProducts = new Set<string>();
  const usedSlots = new Set<string>();
  const selected: typeof ranked = [];
  let usedStrongActive: StrongActiveGroup | undefined;

  const pickBest = (candidates: typeof ranked) => {
    for (const item of candidates) {
      const dedupeKey = `${item.product.id}::${normalize(item.product.name)}`;
      if (seenProducts.has(dedupeKey)) continue;
      if (usedSlots.has(item.slot)) continue;
      // Trava anti-conflito: nunca combinar 2 ativos fortes na mesma rotina
      if (usedStrongActive && item.strongActive) continue;

      seenProducts.add(dedupeKey);
      usedSlots.add(item.slot);
      if (item.strongActive) usedStrongActive = item.strongActive;
      selected.push(item);
      return true;
    }
    return false;
  };

  if (isSkincare) {
    // Se for rotina completa (ou foco em poros onde o Zero Pore Pad entra), inclui a etapa de tônico/pad
    const mandatoryOrder: RoutineStep[] = isComplete
      ? ["limpeza", "tonico", "tratamento", "hidratacao", "protetor"]
      : goal.includes("poros")
        ? ["limpeza", "tonico", "tratamento", "hidratacao", "protetor"]
        : ["limpeza", "tratamento", "hidratacao", "protetor"];

    // Para poros (pele não sensível), prioriza o tônico/pad antes do tratamento para que Zero Pore Pad entre sem ser bloqueado
    if (goal.includes("poros") && !sensitive) {
      pickBest(ranked.filter((item) => item.slot === "limpeza"));
      pickBest(ranked.filter((item) => item.slot === "tonico"));
      pickBest(ranked.filter((item) => item.slot === "tratamento"));
      pickBest(ranked.filter((item) => item.slot === "hidratacao"));
      pickBest(ranked.filter((item) => item.slot === "protetor"));
    } else {
      for (const slot of mandatoryOrder) {
        pickBest(ranked.filter((item) => item.slot === slot));
      }
    }

    if (usedStrongActive && !usedSlots.has("protetor")) {
      pickBest(ranked.filter((item) => item.slot === "protetor"));
    }
  } else {
    const limit = isComplete ? 4 : 3;
    while (selected.length < limit) {
      if (!pickBest(ranked)) break;
    }
  }

  const ordered = selected.sort((a, b) => a.order - b.order);

  // Alertas obrigatórios
  const warnings: string[] = [];
  if (usedStrongActive === "retinoide" || usedStrongActive === "acido_esfoliante") {
    warnings.push(
      "Contém ativo renovador: introduza gradualmente à noite, use protetor solar durante o dia e não recomendado para gestantes sem aval médico."
    );
  } else if (usedStrongActive === "spicule") {
    warnings.push(
      "Contém microespículas/shot de alta intensidade: use em dias alternados, mantenha a barreira hidratada e aplique protetor solar diariamente."
    );
  }

  if (sensitive && isSkincare) {
    warnings.push(
      "Como você informou pele sensível, bloqueamos ativos de alto potencial irritativo (retinoides, ácidos esfoliantes e microespículas) e priorizamos fórmulas suaves/calmantes."
    );
  }

  if (isSkincare && !usedSlots.has("protetor") && (usedStrongActive || goal.includes("manchas"))) {
    warnings.push(
      "Esta rotina exige protetor solar diário (FPS 50+), mas nenhum produto elegível foi encontrado nesta categoria."
    );
  }

  return {
    items: ordered.map((item) => ({
      product: item.product,
      step: item.slot,
      stepLabel: STEP_LABELS[item.slot] ?? "Etapa",
      order: item.order,
      reason: buildReason(item.product, item.slot, answers),
      strongActive: item.strongActive,
      isGlobalBestseller: item.isGlobalBestseller,
    })),
    warnings,
    disclaimer: COSMETIC_DISCLAIMER,
    hasStrongActive: Boolean(usedStrongActive),
  };
}

export function getPrescribedRoutine<T extends Product>(
  products: T[],
  answers: QuizAnswers
): T[] {
  return getCuratedRoutine(products, answers).items.map((item) => item.product);
}
