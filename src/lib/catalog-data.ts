export interface ProductVariant {
  id: string;
  name: string;
  label: string;
  priceCard: number;
  pricePix: number;
  stock?: number;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  subtitle: string;
  category: 'Skincare Coreano' | 'Haircare' | 'Perfumes Árabes' | 'Kits e Combos';
  categoryLabel: string;
  origin: string;
  originCountry: string;
  shortDescription: string;
  description: string;
  priceCard: number;
  pricePix: number;
  imageUrl: string;
  images?: string[];
  badge?: string;
  featured?: boolean;
  stock?: number;
  volume?: string;
  benefits?: string[];
  howToUse?: string;
  variants: ProductVariant[];
}

const IMG_PDRN =
  '/Medicube PDRN Pink Collagen Gel Mask - Mascara Facial em Gel Caixa 4Pc 28g/1781888512844.webp';
const IMG_NUMBUZIN =
  '/Máscara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp';
const IMG_KOJIC =
  '/Kojic/D_NQ_NP_2X_835615-MLB116010937002_092026-F-kit-4-mascaras-faciais-medicube-acido-kojico-curcuma-28g.webp';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'medicube-pdrn-pink-collagen',
    slug: 'medicube-pdrn-pink-collagen-gel-mask',
    brand: 'MEDICUBE',
    name: 'PDRN Pink Collagen Gel Mask (28g)',
    subtitle: 'Máscara facial em gel com PDRN de salmão e colágeno para firmeza e viço imediato',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara facial em gel com PDRN de salmão e colágeno para firmeza e viço imediato',
    description:
      'Máscara de hidrogel coreana formulada com PDRN e colágeno de baixo peso molecular que melhora a elasticidade, uniformiza o tom e devolve o efeito glass skin.',
    priceCard: 40.0,
    pricePix: 38.0,
    imageUrl: IMG_PDRN,
    images: [
      IMG_PDRN,
      '/Medicube PDRN Pink Collagen Gel Mask - Mascara Facial em Gel Caixa 4Pc 28g/1781888523962.webp',
      '/Medicube PDRN Pink Collagen Gel Mask - Mascara Facial em Gel Caixa 4Pc 28g/1781888535532.webp',
    ],
    badge: 'Mais Vendido',
    featured: true,
    stock: 20,
    volume: '28g',
    benefits: [
      'Efeito glass skin imediato',
      'Firmeza e elasticidade com PDRN e colágeno',
      'Hidratação profunda',
    ],
    howToUse:
      'Aplique sobre a pele limpa e tonificada por 20 a 30 minutos e massageie o sérum restante.',
    variants: [
      { id: 'medicube-pdrn-1un', name: '1 Unidade (28g)', label: '1 Unidade (28g)', priceCard: 40.0, pricePix: 38.0, stock: 20 },
      { id: 'medicube-pdrn-4un', name: 'Caixa com 4 Unidades', label: 'Caixa com 4 Unidades', priceCard: 160.0, pricePix: 152.0, stock: 10 },
    ],
  },
  {
    id: 'numbuzin-no9-lifting-mask',
    slug: 'numbuzin-no9-mascara-facial-lifting-nad-peptideos',
    brand: 'NUMBUZIN',
    name: 'No. 9 Máscara Facial Lifting NAD+ 50 Peptídeos',
    subtitle: 'Máscara tensor facial com NAD+ e complexo de 50 peptídeos para efeito lifting',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara tensor facial com NAD+ e complexo de 50 peptídeos para efeito lifting',
    description:
      'Tratamento intensivo coreano com NAD+ bioativo e 50 tipos de peptídeos que auxiliam na sustentação do contorno facial, preenchimento de linhas finas e luminosidade.',
    priceCard: 40.0,
    pricePix: 38.0,
    imageUrl: IMG_NUMBUZIN,
    images: [IMG_NUMBUZIN],
    badge: 'Lifting Coreano',
    featured: true,
    stock: 20,
    volume: '1 Unidade',
    benefits: [
      'Efeito lifting e firmeza do contorno facial',
      'Complexo com NAD+ e 50 peptídeos',
      'Suaviza linhas finas',
    ],
    howToUse:
      'Ajuste a máscara sobre o rosto limpo, deixe agir por 20 minutos e remova massageando suavemente.',
    variants: [
      { id: 'numbuzin-no9-1un', name: '1 Unidade', label: '1 Unidade', priceCard: 40.0, pricePix: 38.0, stock: 20 },
      { id: 'numbuzin-no9-4un', name: 'Caixa com 4 Unidades', label: 'Caixa com 4 Unidades', priceCard: 160.0, pricePix: 152.0, stock: 10 },
    ],
  },
  {
    id: 'kit-4-medicube-kojic-curcuma',
    slug: 'kit-4-mascaras-faciais-medicube-acido-kojico-curcuma',
    brand: 'MEDICUBE',
    name: 'Kit 4 Máscaras Faciais Ácido Kójico & Cúrcuma (28g)',
    subtitle: 'Kit com 4 máscaras em gel iluminadoras com ácido kójico e extrato de cúrcuma',
    category: 'Kits e Combos',
    categoryLabel: 'Kits e Combos',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Kit com 4 máscaras em gel iluminadoras com ácido kójico e extrato de cúrcuma',
    description:
      'Combo completo com 4 unidades da máscara de hidrogel Medicube Kojic Acid Turmeric, ideal para clarear manchas, uniformizar a textura e revitalizar a pele.',
    priceCard: 160.0,
    pricePix: 152.0,
    imageUrl: IMG_KOJIC,
    images: [IMG_KOJIC],
    badge: 'Kit 4 Unidades',
    featured: true,
    stock: 15,
    volume: '4 x 28g',
    benefits: [
      'Ação iluminadora e uniformizadora do tom',
      'Ácido kójico + cúrcuma antioxidante',
      'Kit econômico com 4 máscaras',
    ],
    howToUse: 'Aplique sobre a pele limpa à noite por 20 a 30 minutos e retire sem enxaguar.',
    variants: [
      { id: 'kit-4-kojic-un', name: 'Kit 4 Unidades (28g)', label: 'Kit 4 Unidades (28g)', priceCard: 160.0, pricePix: 152.0, stock: 15 },
    ],
  },
];

export const DEMO_PRODUCTS = INITIAL_PRODUCTS;
