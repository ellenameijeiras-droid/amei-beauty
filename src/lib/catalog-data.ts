export interface ProductVariant {
  id: string;
  name: string;
  label?: string;
  pricePix: number;
  priceCard: number;
  originalPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  brand: string;
  category: "Skincare Coreano" | "Haircare" | "Perfumes Árabes" | "Kits e Combos";
  categoryLabel: string;
  origin: string;
  originCountry: string;
  volume?: string;
  badge?: string;
  pricePix: number;
  priceCard: number;
  originalPrice?: number;
  stock: number;
  shortDescription: string;
  description: string;
  howToUse: string;
  ingredientsHighlight: string[];
  benefits: string[];
  tags: string[];
  skinTypes?: string[];
  isBestSeller?: boolean;
  isOfferOfDay?: boolean;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  images: string[];
  gallery: string[];
  variants: ProductVariant[];
}

export const CATEGORIES = [
  {
    slug: "skincare-coreano",
    name: "Skincare Coreano",
    description: "Tecnologia coreana de alta performance para barreira cutânea, luminosidade e poros.",
  },
  {
    slug: "haircare",
    name: "Haircare",
    description: "Tratamentos capilares japoneses e coreanos de reconstrução profunda e brilho espelhado.",
  },
  {
    slug: "perfumes-arabes",
    name: "Perfumes Árabes",
    description: "Fragrâncias orientais intensas, marcantes e de altíssima fixação.",
  },
  {
    slug: "kits",
    name: "Kits e Combos",
    description: "Rotinas completas selecionadas com condições especiais.",
  },
];

const CELIMAX_IMAGES = [
  "/images/products/CELIMAX - Retinal Shot Tightening Booster15ml 0.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 1.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 2.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 3.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 4.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 5.webp",
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "celimax-retinal-shot-15ml",
    slug: "celimax-retinal-shot-tightening-booster-15ml",
    name: "Retinal Shot Tightening Booster 15ml",
    subtitle: "Booster Intensivo de Retinal 0,1% & Matrixyl 3%",
    brand: "CELIMAX",
    category: "Skincare Coreano",
    categoryLabel: "Skincare Coreano",
    origin: "100% Original • Coreia do Sul",
    originCountry: "Coreia do Sul",
    volume: "15ml",
    badge: "Oferta • -23% OFF",
    pricePix: 169.0,
    priceCard: 179.9,
    originalPrice: 219.0,
    stock: 15,
    shortDescription:
      "Booster intensivo com Retinal 0,1% e Matrixyl 3% para firmeza, poros dilatados e textura uniforme.",
    description:
      "Tratamento coreano de alta performance formulado com Retinal puro estabilizado (0,1%), peptídeos Matrixyl® 3000 e Pantenol 1%. Estimula a renovação celular com máxima tolerância, melhora a elasticidade da pele, suaviza linhas finas e reduz visivelmente a aparência dos poros.",
    howToUse:
      "À noite, após limpar e tonificar a pele, aplique uma pequena quantidade (tamanho de uma ervilha) nas áreas desejadas ou em todo o rosto, evitando a região imediata dos olhos. Finalize com hidratante reparador. Use protetor solar na manhã seguinte.",
    ingredientsHighlight: ["Retinal 0,1%", "Matrixyl® 3000 (3%)", "Pantenol 1%", "Niacinamida"],
    benefits: [
      "Reduz visivelmente poros dilatados",
      "Aumenta a firmeza e elasticidade com Retinal 0,1%",
      "Suaviza linhas finas sem irritar",
    ],
    tags: ["Poros", "Anti-idade", "Firmeza", "Retinal", "CELIMAX"],
    skinTypes: ["Todos os tipos de pele", "Pele madura", "Poros dilatados"],
    isBestSeller: true,
    isOfferOfDay: true,
    rating: 4.9,
    reviewCount: 48,
    imageUrl: CELIMAX_IMAGES[0],
    images: CELIMAX_IMAGES,
    gallery: CELIMAX_IMAGES,
    variants: [
      {
        id: "celimax-retinal-15ml",
        name: "Frasco Original 15ml",
        label: "15ml",
        pricePix: 169.0,
        priceCard: 179.9,
        originalPrice: 219.0,
        stock: 15,
      },
    ],
  },
];

export const PRODUCTS = DEMO_PRODUCTS;

export function getProductBySlug(slug: string): Product | undefined {
  return DEMO_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  if (categorySlug === "todos") return DEMO_PRODUCTS;
  const cat = CATEGORIES.find((c) => c.slug === categorySlug);
  if (!cat) return DEMO_PRODUCTS;
  return DEMO_PRODUCTS.filter((p) => p.category === cat.name);
}
