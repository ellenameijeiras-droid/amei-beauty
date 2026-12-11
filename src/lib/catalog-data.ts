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

const CELIMAX_RETINAL_IMAGES = [
  "/images/products/CELIMAX - Retinal Shot Tightening Booster15ml 0.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 1.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 2.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 3.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 4.webp",
  "/images/products/CELIMAX - Retinal Shot Tightening Booster 15ml 5.webp",
];

const CELIMAX_CREME_CLAREADOR_IMAGES = [
  "/images/products/CELIMAX - Creme Clareador e Iluminador 35ml 1.webp",
  "/images/products/CELIMAX - Creme Clareador e Iluminador 35ml 2.webp",
  "/images/products/CELIMAX - Creme Clareador e Iluminador 35ml 3.webp",
  "/images/products/CELIMAX - Creme Clareador e Iluminador 35ml 4.webp",
  "/images/products/CELIMAX - Creme Clareador e Iluminador 35ml 5.webp",
];

const DR_ALTHEA_345_IMAGES = [
  "/images/products/Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 1.webp",
  "/images/products/Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 2.webp",
  "/images/products/Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 3.webp",
  "/images/products/Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 4.webp",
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
    imageUrl: CELIMAX_RETINAL_IMAGES[0],
    images: CELIMAX_RETINAL_IMAGES,
    gallery: CELIMAX_RETINAL_IMAGES,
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
  {
    id: "celimax-creme-clareador-iluminador-35ml",
    slug: "celimax-creme-clareador-e-iluminador-35ml",
    name: "Creme Clareador e Iluminador 35ml",
    subtitle: "Tratamento Antimanchas & Luminosidade Uniforme",
    brand: "CELIMAX",
    category: "Skincare Coreano",
    categoryLabel: "Skincare Coreano",
    origin: "100% Original • Coreia do Sul",
    originCountry: "Coreia do Sul",
    volume: "35ml",
    badge: "14% OFF",
    pricePix: 189.0,
    priceCard: 189.0,
    originalPrice: 219.0,
    stock: 12,
    shortDescription:
      "Creme coreano de ação clareadora e iluminadora que uniformiza o tom da pele e devolve o viço natural.",
    description:
      "Desenvolvido pela CELIMAX para tratar manchas escuras, marcas pós-acne e opacidade. Sua fórmula combina ativos clareadores de alta eficácia com agentes calmantes e hidratantes que fortalecem a barreira cutânea, deixando a pele visivelmente mais luminosa, uniforme e macia.",
    howToUse:
      "Após a limpeza e o sérum, aplique uma quantidade adequada sobre o rosto e pescoço, espalhando suavemente até completa absorção. Pode ser usado de manhã (seguido de protetor solar) e à noite.",
    ingredientsHighlight: ["Niacinamida", "Ácido Tranexâmico", "Alpha-Arbutin", "Pantenol"],
    benefits: [
      "Clareia manchas e marcas escurecidas",
      "Uniformiza o tom e devolve o viço glass skin",
      "Hidrata profundamente sem pesar ou obstruir os poros",
    ],
    tags: ["Manchas", "Clareador", "Iluminador", "Uniformização", "CELIMAX"],
    skinTypes: ["Todos os tipos de pele", "Pele com manchas", "Pele opaca"],
    isBestSeller: true,
    isOfferOfDay: false,
    rating: 4.9,
    reviewCount: 31,
    imageUrl: CELIMAX_CREME_CLAREADOR_IMAGES[0],
    images: CELIMAX_CREME_CLAREADOR_IMAGES,
    gallery: CELIMAX_CREME_CLAREADOR_IMAGES,
    variants: [
      {
        id: "celimax-creme-clareador-35ml",
        name: "Bisnaga Original 35ml",
        label: "35ml",
        pricePix: 189.0,
        priceCard: 189.0,
        originalPrice: 219.0,
        stock: 12,
      },
    ],
  },
  {
    id: "dr-althea-345-relief-cream-50ml",
    slug: "dr-althea-345-relief-cream-creme-facial-calmante-50ml",
    name: "345 Relief Cream - Creme Facial Calmante 50ml",
    subtitle: "Gel-Creme Regenerador Pós-Acne & Barreira Cutânea",
    brand: "DR. ALTHEA",
    category: "Skincare Coreano",
    categoryLabel: "Skincare Coreano",
    origin: "100% Original • Coreia do Sul",
    originCountry: "Coreia do Sul",
    volume: "50ml",
    badge: "Viral K-Beauty",
    pricePix: 269.0,
    priceCard: 269.0,
    stock: 14,
    shortDescription:
      "Gel-creme coreano viral com Niacinamida, Pantenol e Resveratrol para acalmar vermelhidão e reparar a barreira cutânea.",
    description:
      "O fenômeno viral do K-Beauty: o 345 Relief Cream combina 3 ativos focados em manchas pós-acne (Niacinamida, Hibisco e Resveratrol), 4 ativos nutritivos (Ceramida NP, Beta-Glucano, Ácido Hialurônico e Prímula) e 5 ativos calmantes (Centella Asiática, Pantenol, Madecassoside, Calêndula e Houttuynia Cordata). Textura leve em gel-creme que hidrata profundamente sem obstruir os poros.",
    howToUse:
      "Como etapa final da rotina de skincare (manhã e noite), aplique uma camada uniforme sobre o rosto e pescoço, massageando suavemente até total absorção. Ideal também após o uso de ácidos ou retinoides.",
    ingredientsHighlight: ["Niacinamida", "Pantenol", "Centella Asiática", "Resveratrol", "Ceramida NP"],
    benefits: [
      "Acalma imediatamente a vermelhidão e pele sensibilizada",
      "Atenua marcas pós-acne sem deixar oleosidade",
      "Fortalece a barreira cutânea com textura gel-creme leve",
    ],
    tags: ["Calmante", "Barreira Cutânea", "Pós-Acne", "Sensível", "Dr. Althea"],
    skinTypes: ["Pele sensível", "Pele acneica", "Todos os tipos de pele"],
    isBestSeller: true,
    isOfferOfDay: false,
    rating: 5.0,
    reviewCount: 64,
    imageUrl: DR_ALTHEA_345_IMAGES[0],
    images: DR_ALTHEA_345_IMAGES,
    gallery: DR_ALTHEA_345_IMAGES,
    variants: [
      {
        id: "dr-althea-345-50ml",
        name: "Bisnaga Original 50ml",
        label: "50ml",
        pricePix: 269.0,
        priceCard: 269.0,
        stock: 14,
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
