export interface QuizAnswers {
  niche: string;        // "Skincare Coreano" | "Haircare" | "Perfumes Árabes"
  profile?: string;     // ex.: "Oleosa", "Seca", "Mista", "Fino", "Doce/Oriental"
  sensitivity?: string; // ex.: "Alta", "Moderada", "Baixa"
  mainGoal?: string;    // ex.: "Acne", "Manchas", "Hidratação", "Reconstrução", "Fixação"
  routineStyle?: string;// ex.: "Minimalista", "Equilibrada", "Completa"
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

// Dicionário de palavras-chave por resposta do quiz
const KEYWORD_MAP: Record<string, string[]> = {
  // Perfis de pele / cabelo / perfume
  oleosa: ["oil", "sebo", "poro", "acne", "bha", "salicilico", "matte", "niacinamida", "controle"],
  seca: ["hidrat", "ceramida", "hialuronico", "nutri", "manteiga", "pantenol", "barreira"],
  mista: ["equilibr", "niacinamida", "leve", "gel", "poro", "hidrat"],
  acneica: ["acne", "cica", "centella", "tea tree", "bha", "salicilico", "acalma"],
  madura: ["colageno", "peptideo", "retinol", "pdrn", "exossoma", "firmeza", "anti-idade"],

  // Objetivos principais
  manchas: ["vitamina c", "niacinamida", "tranexamico", "clarea", "uniform", "glow", "arbutin"],
  hidratacao: ["hialuronico", "ceramida", "pantenol", "snail", "mucina", "hidrat", "agua"],
  firmeza: ["colageno", "peptideo", "pdrn", "exossoma", "elast", "lifting"],
  poros: ["poro", "bha", "pha", "argila", "niacinamida", "shot", "esfoli"],
  reconstrucao: ["queratina", "proteina", "aminoacido", "repara", "dano", "reconstru"],
  queda: ["queda", "biotina", "cafeina", "tonico", "fortale", "crescimento"],
  fixacao: ["oud", "ambar", "extrait", "edp", "intenso", "longa duracao", "amadeirado"],
  doce: ["baunilha", "gourmand", "caramelo", "doce", "ambar", "fava tonka"],
  fresco: ["citrico", "bergamota", "aquatico", "fresco", "almiscar", "musk", "floral"],
};

// Ativos fortes para penalizar quando a sensibilidade for alta
const HARSH_ACTIVES = ["7500", "retinol", "aha", "bha", "glicolico", "peeling", "acido forte"];
const SOOTHING_TERMS = ["cica", "centella", "calm", "pantenol", "sensiv", "suave", "madecassoside"];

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

    // Match direto do texto da resposta no produto
    if (norm.length >= 4 && text.includes(norm)) {
      score += weight * 2;
    }

    // Match pelas palavras-chave associadas
    for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
      if (norm.includes(key)) {
        const hits = keywords.filter((kw) => text.includes(kw)).length;
        score += Math.min(hits, 3) * weight;
      }
    }
  };

  matchField(answers.mainGoal, 4);     // Peso maior: objetivo principal
  matchField(answers.profile, 3);      // Peso médio: tipo de pele/cabelo/família olfativa
  matchField(answers.routineStyle, 1); // Peso leve: estilo de rotina

  // Ajuste por sensibilidade
  const sens = normalize(answers.sensitivity);
  const isSensitive = sens.includes("alta") || sens.includes("sensiv") || sens.includes("sim");
  if (isSensitive) {
    if (HARSH_ACTIVES.some((term) => text.includes(term))) score -= 5;
    if (SOOTHING_TERMS.some((term) => text.includes(term))) score += 4;
  } else if (sens.includes("baixa") || sens.includes("resisten")) {
    if (HARSH_ACTIVES.some((term) => text.includes(term))) score += 2;
  }

  return score;
}

export function getPrescribedRoutine(
  products: Product[],
  answers: QuizAnswers
): Product[] {
  const targetSlug = toSlug(answers.niche);
  const targetLabel = normalize(answers.niche);

  // 1. Filtra pela categoria comparando tanto slug quanto label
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
  const limit = style.includes("minimal")
    ? 2
    : style.includes("complet")
      ? 4
      : 3;

  // 3. Pontua e ordena (mantendo a ordem original em caso de empate)
  const ranked = pool
    .map((product, index) => ({
      product,
      score: scoreProduct(product, answers),
      index,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index);

  // 4. Evita duplicatas (mesmo nome ou mesmo id)
  const seen = new Set<string>();
  const result: Product[] = [];

  for (const { product } of ranked) {
    const dedupeKey = `${product.id}::${normalize(product.name)}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    result.push(product);
    if (result.length >= limit) break;
  }

  return result;
}
