// src/lib/recommendRoutine.ts

export type RoutineStep = "limpeza" | "tratamento" | "hidratacao" | "protetor";
export type StrongActiveGroup = "retinoide" | "acido_esfoliante" | "spicule";

export interface RoutineMeta {
  eligible: boolean;
  step?: RoutineStep;
  goals?: string[];           // ex.: ["manchas", "poros", "firmeza", "hidratacao"]
  actives?: string[];         // ex.: ["niacinamida", "acido_tranexamico"]
  isGentle?: boolean;         // true para fórmulas calmantes/equilibrantes
  strongActive?: StrongActiveGroup;
  reason?: string;            // frase escrita manualmente por você para o "Por que indicamos"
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

// Dicionário validado por queixa/perfil (usado com word boundaries \b)
const KEYWORD_MAP: Record<string, string[]> = {
  // Perfis de pele
  oleosa: ["bha", "salicilico", "salicylic", "niacinamida", "niacinamide", "niacin", "poro", "pore", "sebo", "sebum", "matte"],
  seca: ["ceramida", "ceramide", "hialuronico", "hyaluronic", "hyaluron", "pantenol", "panthenol", "barreira", "barrier"],
  mista: ["niacinamida", "niacinamide", "niacin", "equilibr", "gel", "leve", "poro", "pore", "hialuronico", "hyaluronic"],
  acneica: ["acne", "cica", "centella", "heartleaf", "bha", "salicilico", "salicylic", "azelaico", "azelaic", "tea tree", "calm"],
  madura: ["retinol", "retinal", "peptideo", "peptide", "colageno", "collagen", "pdrn", "exossoma", "exosome", "firming"],

  // Objetivos principais (Skincare)
  manchas: ["niacinamida", "niacinamide", "niacin", "tranexamico", "tranexamic", "txa", "vitamina c", "vitamin c", "arbutin", "alpha-arbutin"],
  firmeza: ["retinol", "retinal", "peptideo", "peptide", "colageno", "collagen", "pdrn", "exossoma", "exosome", "firming"],
  poros: ["bha", "salicilico", "salicylic", "lha", "niacinamida", "niacinamide", "niacin", "pore", "poro"],
  hidratacao: ["ceramida", "ceramide", "pantenol", "panthenol", "cica", "centella", "heartleaf", "hialuronico", "hyaluronic", "hyaluron", "barrier", "barreira"],

  // Haircare
  fino: ["volume", "leve", "raiz", "oleos"],
  seco: ["nutri", "frizz", "oleo", "oil", "repara", "sela", "brilho"],
  quimica: ["reconstru", "aminoacido", "proteina", "queratina", "danific", "peptideo", "repair"],
  queda: ["queda", "biotina", "cafeina", "caffeine", "tonico", "tonic", "fortale", "crescimento", "densidade", "exosome"],
  brilho: ["brilho", "espelhado", "maciez", "alinhamento", "seda", "silky"],

  // Perfumes
  doce: ["baunilha", "gourmand", "caramelo", "doce", "ambar", "fava tonka"],
  floral: ["floral", "rosa", "jasmim", "frutado", "fresco", "almiscar"],
  amadeirado: ["oud", "amadeirado", "especiaria", "intenso", "ambar", "extrait"],
  decant: ["decant", "5ml", "10ml", "fracionado"],
  frasco: ["100ml", "frasco", "lacrado", "edp"],
};

const INELIGIBLE_SKINCARE_REGEX =
  /\b(kit|duo|set|combo|discovery|capilar|cabelo|shampoo|hair|scalp|steamer|cartuchos?|refil|escova|cepillo|massageadora|roller|gua sha|brush|cilios|lash|labial|lip|labios|corporal|body|maos|hand|olhos|eye|sheet mask|clay pack|mascara|mask|patches?|spot care|spot cover|pads?|discos?)\b/i;

const STEP_LABELS: Record<string, string> = {
  limpeza: "Limpeza",
  tratamento: "Tratamento",
  hidratacao: "Hidratação e Reparação",
  protetor: "Proteção Solar",
  shampoo: "Limpeza Capilar",
  condicionador: "Condicionamento",
  "mascara-capilar": "Tratamento Capilar",
  "tonico-capilar": "Tônico para Couro Cabeludo",
  "finalizador-capilar": "Finalização",
};

function hasWord(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(text);
}

function isSensitiveSkin(answers: QuizAnswers): boolean {
  const sens = normalize(answers.sensitivity);
  return sens.includes("sensivel") || sens.includes("alta") || sens === "sim";
}

function detectStrongActive(product: Product): StrongActiveGroup | undefined {
  if (product.routineMeta?.strongActive) return product.routineMeta.strongActive;

  const name = normalize(product.name);
  if (/\b(spicule|microespicula|reedle|shot\s*\d+|7500)\b/i.test(name)) {
    return "spicule";
  }
  if (/\b(retinol|retinal)\b/i.test(name)) {
    return "retinoide";
  }
  // Ácidos esfoliantes em leave-on (exclui limpadores com enxágue)
  const isWashOff = /\b(cleanser|espuma|foam|gel de limpeza|limpador)\b/i.test(name);
  if (!isWashOff && /\b(aha|bha|glicolico|glycolic|salicilico|salicylic|peeling)\b/i.test(name)) {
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
      tratamento: 2,
      hidratacao: 3,
      protetor: 4,
    };
    return {
      slot: product.routineMeta.step,
      order: stepOrder[product.routineMeta.step],
    };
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

  // Skincare: ordem estrita (protetor antes de creme para não confundir "Sun Cream")
  if (/\b(spf\s*\d+|fps\s*\d+|sun\s*(?:cream|fluid|stick|serum)|sunscreen|protetor solar)\b/.test(name)) {
    return { slot: "protetor", order: 4 };
  }
  if (/\b(cleanser|cleansing|espuma|foam|gel de limpeza|limpador|oleo de limpeza|agua de limpeza|micelar|balm|sabonete)\b/.test(name)) {
    return { slot: "limpeza", order: 1 };
  }
  if (/\b(serum|ampola|ampoule|shot|booster|essencia|essence|toner|tonico|bruma|mist)\b/.test(name)) {
    return { slot: "tratamento", order: 2 };
  }
  if (/\b(cream|creme|lotion|locao|moisturizer|milk|hidratante)\b/.test(name)) {
    return { slot: "hidratacao", order: 3 };
  }

  return { slot: "outro", order: 5 };
}

function getSearchText(product: Product): string {
  // Se houver curadoria manual (routineMeta), usa apenas ela + nome
  if (product.routineMeta) {
    return normalize(
      [
        product.name,
        ...(product.routineMeta.actives ?? []),
        ...(product.routineMeta.goals ?? []),
      ].join(" ")
    );
  }
  // Sem curadoria manual: lê APENAS o nome para não herdar falsos positivos de description
  return normalize(product.name);
}

function isGentleProduct(product: Product): boolean {
  if (product.routineMeta?.isGentle !== undefined) return product.routineMeta.isGentle;
  const name = normalize(product.name);
  return /\b(cica|centella|calm|calming|soothing|pantenol|panthenol|ceramid|ceramide|heartleaf|madecassoside|gentle|suave|mild|low ph|barrier|barreira|relief|hyaluronic|hialuronico)\b/.test(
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

  matchField(answers.mainGoal, 4);
  matchField(answers.profile, 3);
  matchField(answers.routineStyle, 1);

  if (sensitive && isGentleProduct(product)) {
    score += 6;
  }

  return score;
}

function buildReason(product: Product, slot: string, answers: QuizAnswers): string {
  // 1. Se você escreveu um motivo curado no catálogo, usa ele
  if (product.routineMeta?.reason) {
    return product.routineMeta.reason;
  }

  // 2. Se o produto tiver benefícios reais e não genéricos, usa o primeiro benefício
  const firstBenefit = product.benefits?.find((b) => b && b.trim().length > 10);
  if (firstBenefit) {
    return firstBenefit;
  }

  // 3. Fallback honesto baseado apenas no que está no nome/etapa
  const goal = answers.mainGoal ? ` com foco em ${answers.mainGoal.toLowerCase()}` : "";
  const label = STEP_LABELS[slot] ?? "Cuidado";
  return `Selecionado para a etapa de ${label}${goal}.`;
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

  // 2. Filtra elegibilidade e bloqueia ativos fortes se a pele for sensível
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
      return {
        product,
        score: scoreProduct(product, answers, sensitive),
        index,
        slot,
        order,
        strongActive: detectStrongActive(product),
      };
    })
    .filter((item) => item.slot !== "outro")
    .sort((a, b) => b.score - a.score || a.index - b.index);

  // 4. Define quantidade de etapas
  const style = normalize(answers.routineStyle);
  const limit = style.includes("essencial") || style.includes("minimal") ? 3 : 4;

  const seenProducts = new Set<string>();
  const usedSlots = new Set<string>();
  const selected: typeof ranked = [];
  let usedStrongActive: StrongActiveGroup | undefined;

  // Helper para escolher o melhor candidato de uma etapa respeitando anti-conflito
  const pickBest = (candidates: typeof ranked) => {
    for (const item of candidates) {
      const dedupeKey = `${item.product.id}::${normalize(item.product.name)}`;
      if (seenProducts.has(dedupeKey)) continue;
      if (usedSlots.has(item.slot)) continue;
      // Nunca combinar dois ativos fortes na mesma rotina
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
    // Em skincare, garante primeiro a ordem lógica de etapas (com protetor solar obrigatório)
    const mandatoryOrder: RoutineStep[] =
      limit === 3 && !normalize(answers.mainGoal).includes("manchas")
        ? ["limpeza", "tratamento", "hidratacao"]
        : ["limpeza", "tratamento", "hidratacao", "protetor"];

    for (const slot of mandatoryOrder) {
      pickBest(ranked.filter((item) => item.slot === slot));
    }

    // Se ainda não incluiu protetor solar mas existe um ativo forte selecionado, força protetor
    if (usedStrongActive && !usedSlots.has("protetor")) {
      pickBest(ranked.filter((item) => item.slot === "protetor"));
    }
  } else {
    // Haircare e Perfumes: 1 produto por etapa
    while (selected.length < limit) {
      if (!pickBest(ranked)) break;
    }
  }

  // 5. Ordena na sequência real de uso
  const ordered = selected.sort((a, b) => a.order - b.order);

  // 6. Alertas obrigatórios de segurança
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

  if (isSkincare && !usedSlots.has("protetor") && (usedStrongActive || normalize(answers.mainGoal).includes("manchas"))) {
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
    })),
    warnings,
    disclaimer: COSMETIC_DISCLAIMER,
    hasStrongActive: Boolean(usedStrongActive),
  };
}

// Mantém 100% de compatibilidade com o restante do seu código atual
export function getPrescribedRoutine<T extends Product>(
  products: T[],
  answers: QuizAnswers
): T[] {
  return getCuratedRoutine(products, answers).items.map((item) => item.product);
}
