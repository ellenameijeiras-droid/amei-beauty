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

const P1 = '/Medicube%20PDRN%20Pink%20Collagen%20Gel%20Mask%20-%20Mascara%20Facial%20em%20Gel%20Caixa%204Pc%2028g/1781888512844.webp';
const P2 = '/M%C3%A1scara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp';
const P3 = '/Kojic/D_NQ_NP_2X_835615-MLB116010937002_092026-F-kit-4-mascaras-faciais-medicube-acido-kojico-curcuma-28g.webp';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'medicube-pdrn-pink-collagen',
    slug: 'medicube-pdrn-pink-collagen-gel-mask',
    brand: 'MEDICUBE',
    name: 'PDRN Pink Collagen Gel Mask (28g)',
    subtitle: 'Máscara facial em gel com PDRN e colágeno para firmeza e viço imediato',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara facial em gel com PDRN e colágeno para firmeza e viço imediato',
    description: 'Máscara de hidrogel coreana com PDRN e colágeno que melhora a elasticidade e devolve o efeito glass skin.',
    priceCard: 40,
    pricePix: 38,
    imageUrl: P1,
    images: [P1],
    badge: 'Mais Vendido',
    featured: true,
    stock: 20,
    volume: '28g',
    benefits: ['Efeito glass skin imediato', 'Firmeza e elasticidade'],
    howToUse: 'Aplique sobre a pele limpa por 20 a 30 minutos e massageie o sérum.',
    variants: [
      { id: 'pdrn-1', name: '1 Unidade (28g)', label: '1 Unidade (28g)', priceCard: 40, pricePix: 38, stock: 20 },
      { id: 'pdrn-4', name: 'Caixa 4 Unidades', label: 'Caixa 4 Unidades', priceCard: 160, pricePix: 152, stock: 10 },
    ],
  },
  {
    id: 'numbuzin-no9-lifting-mask',
    slug: 'numbuzin-no9-mascara-facial-lifting-nad-peptideos',
    brand: 'NUMBUZIN',
    name: 'No. 9 Máscara Facial Lifting NAD+ 50 Peptídeos',
    subtitle: 'Máscara tensor facial com NAD+ e 50 peptídeos para efeito lifting',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara tensor facial com NAD+ e 50 peptídeos para efeito lifting',
    description: 'Tratamento intensivo coreano com NAD+ bioativo e 50 tipos de peptídeos para sustentação facial.',
    priceCard: 40,
    pricePix: 38,
    imageUrl: P2,
    images: [P2],
    badge: 'Lifting Coreano',
    featured: true,
    stock: 20,
    volume: '1 Unidade',
    benefits: ['Efeito lifting imediato', 'NAD+ e 50 peptídeos'],
    howToUse: 'Deixe agir por 20 minutos sobre o rosto limpo e massageie.',
    variants: [
      { id: 'n9-1', name: '1 Unidade', label: '1 Unidade', priceCard: 40, pricePix: 38, stock: 20 },
      { id: 'n9-4', name: 'Caixa 4 Unidades', label: 'Caixa 4 Unidades', priceCard: 160, pricePix: 152, stock: 10 },
    ],
  },
  {
    id: 'kit-4-medicube-kojic-curcuma',
    slug: 'kit-4-mascaras-faciais-medicube-acido-kojico-curcuma',
    brand: 'MEDICUBE',
    name: 'Kit 4 Máscaras Faciais Ácido Kójico & Cúrcuma (28g)',
    subtitle: 'Kit com 4 máscaras em gel iluminadoras com ácido kójico e cúrcuma',
    category: 'Kits e Combos',
    categoryLabel: 'Kits e Combos',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Kit com 4 máscaras em gel iluminadoras com ácido kójico e cúrcuma',
    description: 'Combo com 4 unidades da máscara Medicube Kojic Acid Turmeric para clarear e uniformizar a pele.',
    priceCard: 160,
    pricePix: 152,
    imageUrl: P3,
    images: [P3],
    badge: 'Kit 4 Unidades',
    featured: true,
    stock: 15,
    volume: '4 x 28g',
    benefits: ['Ação iluminadora', 'Kit econômico com 4 máscaras'],
    howToUse: 'Aplique à noite por 20 a 30 minutos e retire sem enxaguar.',
    variants: [
      { id: 'kojic-4', name: 'Kit 4 Unidades (28g)', label: 'Kit 4 Unidades (28g)', priceCard: 160, pricePix: 152, stock: 15 },
    ],
  },
];

export const DEMO_PRODUCTS = INITIAL_PRODUCTS;
