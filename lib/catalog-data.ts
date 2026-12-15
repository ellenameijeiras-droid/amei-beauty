export interface ProductVariant {
  id: string;
  name: string;
  label?: string;
  sku?: string;
  pricePix: number;
  priceCard: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  origin: string;
  originCountry: string;
  badge?: string;
  tag?: string;
  subtitle?: string;
  shortDescription: string;
  fullDescription: string;
  description?: string;
  imageUrl: string;
  images?: string[];
  originalPrice?: number;
  pricePix: number;
  priceCard: number;
  installments?: number;
  benefits?: string[];
  howToUse?: string;
  specs?: string[];
  variants: ProductVariant[];
}

const img = (filename: string) =>
  `/images/products/${encodeURIComponent(filename)}`;

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-celimax-retinal-shot",
    slug: "celimax-retinal-shot-15ml",
    name: "CELIMAX The Vita-A Retinal Shot Tightening Booster 15ml",
    brand: "CELIMAX",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "Viral Coreano",
    tag: "Viral Coreano",
    subtitle: "Booster concentrado com Retinal 0,1% + Matrixyl 3% para firmeza, poros e textura uniforme",
    shortDescription:
      "Tratamento intensivo noturno com microespículas (A-Shot™) e Retinal de alta absorção que estimula colágeno, refina poros dilatados e suaviza linhas finas.",
    fullDescription:
      "O CELIMAX The Vita-A Retinal Shot Tightening Booster combina 0,1% de Retinal estabilizado com 3% de Matrixyl® 3000 e Pantenol, potencializados pela tecnologia exclusiva de microespículas A-Shot™ para entrega profunda dos ativos. Promove renovação celular acelerada, melhora visível da elasticidade e redução de poros sem comprometer a barreira cutânea.",
    description:
      "O CELIMAX The Vita-A Retinal Shot Tightening Booster combina 0,1% de Retinal estabilizado com 3% de Matrixyl® 3000 e Pantenol, potencializados pela tecnologia exclusiva de microespículas A-Shot™ para entrega profunda dos ativos.",
    imageUrl: img("CELIMAX - Retinal Shot Tightening Booster15ml 0.webp"),
    images: [
      img("CELIMAX - Retinal Shot Tightening Booster15ml 0.webp"),
      img("CELIMAX - Retinal Shot Tightening Booster 15ml 1.webp"),
      img("CELIMAX - Retinal Shot Tightening Booster 15ml 2.webp"),
      img("CELIMAX - Retinal Shot Tightening Booster 15ml 3.webp"),
      img("CELIMAX - Retinal Shot Tightening Booster 15ml 4.webp"),
      img("CELIMAX - Retinal Shot Tightening Booster 15ml 5.webp"),
    ],
    originalPrice: 239.0,
    pricePix: 179.9,
    priceCard: 189.9,
    installments: 6,
    benefits: [
      "Retinal 0,1% + Matrixyl 3% para efeito lifting e firmeza",
      "Tecnologia A-Shot™ que aumenta a penetração dos ativos",
      "Minimiza poros dilatados e linhas de expressão",
      "Com Pantenol para acalmar e proteger a pele",
    ],
    howToUse:
      "À noite, após limpar e tonificar a pele, aplique uma pequena quantidade nas áreas desejadas (ou em todo o rosto) e pressione suavemente até absorver. Finalize com hidratante reparador. Use protetor solar na manhã seguinte.",
    variants: [
      {
        id: "var-celimax-retinal-15ml",
        name: "Bisnaga 15ml",
        label: "Bisnaga 15ml",
        pricePix: 179.9,
        priceCard: 189.9,
        stock: 18,
      },
    ],
  },
  {
    id: "prod-celimax-creme-clareador",
    slug: "celimax-creme-clareador-35ml",
    name: "CELIMAX Pore+ Dark Spot Brightening Cream 35ml",
    brand: "CELIMAX",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "Alta Procura",
    tag: "Alta Procura",
    subtitle: "Creme clareador multifuncional com Niacinamida 5%, Ácido Tranexâmico 3% e Melazero V2",
    shortDescription:
      "Fórmula coreana de alta potência para uniformizar o tom da pele, clarear manchas de acne e melasma e refinar a aparência dos poros.",
    fullDescription:
      "Desenvolvido para tratar hiperpigmentação e textura irregular em todas as camadas, o CELIMAX Pore+ Dark Spot Brightening Cream reúne 5% de Niacinamida, 3% de Ácido Tranexâmico e o complexo patenteado Melazero V2. Hidrata profundamente com textura leve de rápida absorção, devolvendo luminosidade uniforme (efeito Glass Skin) sem deixar sensação oleosa.",
    description:
      "Desenvolvido para tratar hiperpigmentação e textura irregular em todas as camadas, o CELIMAX Pore+ Dark Spot Brightening Cream reúne 5% de Niacinamida, 3% de Ácido Tranexâmico e o complexo patenteado Melazero V2.",
    imageUrl: img("CELIMAX - Creme Clareador e Iluminador 35ml.webp"),
    images: [
      img("CELIMAX - Creme Clareador e Iluminador 35ml.webp"),
      img("CELIMAX - Creme Clareador e Iluminador 35ml 2.webp"),
      img("CELIMAX - Creme Clareador e Iluminador 35ml 3.webp"),
      img("CELIMAX - Creme Clareador e Iluminador 35ml 4.webp"),
      img("CELIMAX - Creme Clareador e Iluminador 35ml 5.webp"),
    ],
    originalPrice: 229.0,
    pricePix: 169.9,
    priceCard: 179.9,
    installments: 6,
    benefits: [
      "Clareia manchas escuras, marcas pós-acne e melasma",
      "Niacinamida 5% + Ácido Tranexâmico 3% + Melazero V2",
      "Uniformiza o tom e ilumina sem pesar na pele",
      "Refina poros e fortalece a hidratação diária",
    ],
    howToUse:
      "Aplique uma quantidade adequada sobre o rosto limpo após o sérum, manhã e noite, espalhando suavemente até completa absorção. Durante o dia, associe com protetor solar FPS 50+.",
    variants: [
      {
        id: "var-celimax-clareador-35ml",
        name: "Bisnaga 35ml",
        label: "Bisnaga 35ml",
        pricePix: 169.9,
        priceCard: 179.9,
        stock: 20,
      },
    ],
  },
  {
    id: "prod-dr-althea-345-relief-cream",
    slug: "dr-althea-345-relief-cream-50ml",
    name: "Dr. Althea 345 Relief Cream 50ml",
    brand: "Dr. Althea",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "Best Seller",
    tag: "Best Seller",
    subtitle: "Creme regenerador pós-acne com Resveratrol, Niacinamida, Pantenol e Centella Asiática",
    shortDescription:
      "Hidratante gel-creme calmante e reparador da barreira cutânea, ideal para peles sensibilizadas, com vermelhidão ou marcas pós-acne.",
    fullDescription:
      "O Dr. Althea 345 Relief Cream combina 3 ativos de controle de manchas (Niacinamida, Resveratrol e Hibisco), 4 ingredientes nutritivos (Beta-Glucana, Ácido Hialurônico, Ceramidas e Prímula) e 5 ativos calmantes (Centella Asiática, Pantenol, Madecassoside, Houttuynia Cordata e Calêndula). Sua textura leve em gel-creme acalma irritações imediatamente, acelera a recuperação da pele e devolve viço saudável sem obstruir os poros.",
    description:
      "O Dr. Althea 345 Relief Cream combina 3 ativos de controle de manchas
