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
}

const normalize = (value = "") =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const toSlug = (value = "") =>
  normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Dicionário de palavras-chave (sem "oil" genérico para não puxar só Cleansing Oil)
const KEYWORD_MAP: Record<string, string[]> = {
  // Perfis de pele
  oleosa: ["sebo", "poro", "acne", "bha", "salicilico", "matte", "niacinamida", "oleosidade", "zero pore"],
  seca: ["hidrat", "ceramida", "hialuronico", "nutri", "manteiga", "pantenol", "barreira"],
  mista: ["equilibr", "niacinamida", "leve", "gel", "poro", "hidrat"],
  acneica: ["acne", "cica", "centella", "tea tree", "bha", "salicilico", "acalma"],
  madura: ["colageno", "peptideo", "retinol", "retinal", "pdrn", "exossoma", "firmeza", "anti-idade"],

  // Objetivos principais (Skincare)
  firmeza: ["colageno", "peptideo", "pdrn", "exossoma", "retinol", "retinal", "lifting", "firmeza", "elastic"],
  manchas: ["vitamina c", "niacinamida", "tranexamico", "clarea", "uniform", "glow", "arbutin", "txa"],
  poros: ["poro", "bha", "pha", "argila", "niacinamida", "shot", "esfoli", "bakuchiol"],
  hidratacao: ["hialuronico", "ceramida", "pantenol", "snail", "mucina", "hidrat", "barreira"],

  // Haircare
  fino: ["leve", "volume", "raiz", "oleos"],
  seco: ["nutri", "frizz", "oleo", "repara", "sela", "brilho"],
  quimica: ["reconstru", "aminoacido", "proteina", "queratina", "danific", "peptideo"],
  queda: ["queda", "biotina", "cafeina", "tonico", "fortale", "crescimento", "densidade"],
  brilho: ["brilho", "espelhado", "maciez", "alinhamento", "seda"],

  // Perfumes
  doce: ["baunilha", "gourmand", "caramelo", "doce", "ambar", "fava tonka"],
  floral: ["floral", "rosa", "jasmim", "frutado", "fresco", "almiscar"],
  amadeirado: ["oud", "amadeirado", "especiaria", "intenso", "ambar", "extrait"],
  decant: ["decant", "5ml", "10ml", "fracionado"],
  frasco: ["100ml", "frasco", "lacrado", "edp"],
};

const HARSH_ACTIVES = ["7500", "retinol", "retinal", "aha", "bha", "glicolico", "peeling", "acido forte"];
const SOOTHING_TERMS = ["cica", "centella", "calm", "pantenol", "sensiv", "suave", "madecassoside", "heartleaf"];

// Identifica a etapa/função do produto para evitar repetir o mesmo tipo na rotina
function getProductSlot(product: Product, nicheSlug: string): { slot: string; order: number } {
  const name = normalize(product.name);

  if (nicheSlug.includes("perfume")) {
    return { slot: `perfume-${product.id}`, order: 1 };
  }

  if (nicheSlug.includes("hair")) {
    if (name.includes("shampoo")) return { slot: "shampoo", order: 1 };
    if (name.includes("condicionador") || name.includes("conditioner")) return { slot: "condicionador", order: 2 };
    if (name.includes("mascara") || name.includes("mask") || name.includes("tratamento")) return { slot: "mascara-capilar", order: 3 };
    if (name.includes("tonico") || name.includes("tonic")) return { slot: "tonico-capilar", order: 4 };
    if (name.includes("oleo") || name.includes("oil") || name.includes("leave-in") || name.includes("serum")) return { slot: "finalizador-capilar", order: 5 };
    return { slot: "hair-extra", order: 6 };
  }

  // Skincare Coreano (ordem real de uso)
  if (name.includes("cleansing oil") || name.includes("oleo de limpeza") || name.includes("balm")) {
    return { slot: "limpeza-oleo", order: 1 };
  }
  if (name.includes("cleanser") || name.includes("espuma") || name.includes("foam") || name.includes("gel de limpeza") || name.includes("sabonete")) {
    return { slot: "limpeza-agua", order: 2 };
  }
  if (name.includes("pad") || name.includes("toner") || name.includes("tonico") || name.includes("essencia") || name.includes("essence")) {
    return { slot: "tonico", order: 3 };
  }
  if (name.includes("serum") || name.includes("ampola") || name.includes("ampoule") || name.includes("shot") || name.includes("booster")) {
    return { slot: "tratamento", order: 4 };
  }
  if (name.includes("sun") || name.includes("protetor") || name.includes("spf") || name.includes("fps")) {
    return { slot: "protetor", order: 6 };
  }
  if (name.includes("cream") || name.includes("creme") || name.includes("gel") || name.includes("lotion") || name.includes("hidratante") || name.includes("mask") || name.includes("mascara")) {
    return { slot: "hidratacao", order: 5 };
  }

  return { slot: "outro", order: 4 };
}

function buildSearchableText(product: Product): string {
  return normalize(
    [
      product.name,
      product.description,
      product.shortDescription,
      ...(product.tags ?? []),
      ...(product.benefits ?? []),
    ]
      .filter(Boolean)
      .join(" ")
  );
}

function scoreProduct(product: Product, answers: QuizAnswers): number {
  const text = buildSearchableText(product);
  let score = 0;

  const matchField = (fieldValue: string | undefined, weight: number) => {
    if (!fieldValue) return;
    const norm = normalize(fieldValue);

    if (norm.length >= 4 && text.includes(norm)) {
      score += weight * 2;
    }

    for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
      if (norm.includes(key)) {
        const hits = keywords.filter((kw) => text.includes(kw)).length;
        score += Math.min(hits, 3) * weight;
      }
    }
  };

  matchField(answers.mainGoal, 4);
  matchField(answers.profile, 3);
  matchField(answers.routineStyle, 1);

  const sens = normalize(answers.sensitivity);
  const isSensitive = sens.includes("sensivel") || sens.includes("alta") || sens.includes("sim");
  if (isSensitive) {
    if (HARSH_ACTIVES.some((term) => text.includes(term))) score -= 5;
    if (SOOTHING_TERMS.some((term) => text.includes(term))) score += 4;
  } else if (sens.includes("resistente") || sens.includes("baixa")) {
    if (HARSH_ACTIVES.some((term) => text.includes(term))) score += 2;
  }

  return score;
}

export function getPrescribedRoutine<T extends Product>(
  products: T[],
  answers: QuizAnswers
): T[] {
  const targetSlug = toSlug(answers.niche);
  const targetLabel = normalize(answers.niche);

  // 1. Filtra pela categoria (slug ou label)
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

  // 2. Define a quantidade de produtos conforme o estilo de rotina
  const style = normalize(answers.routineStyle);
  const limit = style.includes("essencial") || style.includes("minimal")
    ? 3
    : style.includes("complet")
      ? 4
      : 3;

  // 3. Pontua e ordena
  const ranked = pool
    .map((product, index) => ({
      product,
      score: scoreProduct(product, answers),
      index,
      ...getProductSlot(product, targetSlug),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index);

  // 4. Seleciona evitando duplicatas E repetindo no máximo 1 produto por etapa
  const seenProducts = new Set<string>();
  const usedSlots = new Set<string>();
  const selected: { product: T; order: number }[] = [];

  for (const item of ranked) {
    const dedupeKey = `${item.product.id}::${normalize(item.product.name)}`;
    if (seenProducts.has(dedupeKey)) continue;
    if (usedSlots.has(item.slot)) continue;

    seenProducts.add(dedupeKey);
    usedSlots.add(item.slot);
    selected.push({ product: item.product, order: item.order });

    if (selected.length >= limit) break;
  }

  // Fallback: se o catálogo não tiver etapas variadas o suficiente, completa sem repetir o mesmo produto
  if (selected.length < limit) {
    for (const item of ranked) {
      const dedupeKey = `${item.product.id}::${normalize(item.product.name)}`;
      if (seenProducts.has(dedupeKey)) continue;

      seenProducts.add(dedupeKey);
      selected.push({ product: item.product, order: item.order });
      if (selected.length >= limit) break;
    }
  }

  // 5. Ordena na sequência real de uso (Limpeza -> Tônico -> Tratamento -> Hidratação -> Proteção)
  return selected
    .sort((a, b) => a.order - b.order)
    .map((item) => item.product);
}
