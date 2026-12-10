export interface ProductVariant {
  id: string;
  label: string;
  priceCard: number;
  pricePix: number;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: 'Skincare Coreano' | 'Haircare' | 'Perfumes Árabes' | 'Kits e Combos';
  categoryLabel: string;
  origin: string;
  originCountry: string;
  shortDescription: string;
  description: string;
  priceCard: number;
  pricePix: number;
  imageUrl: string;
  badge?: string;
  featured?: boolean;
  variants?: ProductVariant[];
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'medicube-pdrn-pink-collagen',
    slug: 'medicube-pdrn-pink-collagen-gel-mask',
    brand: 'MEDICUBE',
    name: 'PDRN Pink Collagen Gel Mask (28g)',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara facial em gel com PDRN de salmão e colágeno para firmeza e viço imediato',
    description:
      'Máscara de hidrogel coreana formulada com PDRN e colágeno de baixo peso molecular que melhora a elasticidade, uniformiza o tom e devolve o efeito glass skin.',
    priceCard: 40.0,
    pricePix: 38.0,
    imageUrl:
      '/Medicube PDRN Pink Collagen Gel Mask - Mascara Facial em Gel Caixa 4Pc 28g/1781888512844.webp',
    badge: 'Mais Vendido',
    featured: true,
    variants: [
      {
        id: 'medicube-pdrn-1un',
        label: '1 Unidade (28g)',
        priceCard: 40.0,
        pricePix: 38.0,
      },
      {
        id: 'medicube-pdrn-4un',
        label: 'Caixa com 4 Unidades',
        priceCard: 160.0,
        pricePix: 152.0,
      },
    ],
  },
  {
    id: 'numbuzin-no9-lifting-mask',
    slug: 'numbuzin-no9-mascara-facial-lifting-nad-peptideos',
    brand: 'NUMBUZIN',
    name: 'No. 9 Máscara Facial Lifting NAD+ 50 Peptídeos',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Máscara tensor facial com NAD+ e complexo de 50 peptídeos para efeito lifting',
    description:
      'Tratamento intensivo coreano com NAD+ bioativo e 50 tipos de peptídeos que auxiliam na sustentação do contorno facial, preenchimento de linhas finas e luminosidade.',
    priceCard: 40.0,
    pricePix: 38.0,
    imageUrl: '/Máscara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp',
    badge: 'Lifting Coreano',
    featured: true,
    variants: [
      {
        id: 'numbuzin-no9-1un',
        label: '1 Unidade',
        priceCard: 40.0,
        pricePix: 38.0,
      },
      {
        id: 'numbuzin-no9-4un',
        label: 'Caixa com 4 Unidades',
        priceCard: 160.0,
        pricePix: 152.0,
      },
    ],
  },
  {
    id: 'kit-4-medicube-kojic-curcuma',
    slug: 'kit-4-mascaras-faciais-medicube-acido-kojico-curcuma',
    brand: 'MEDICUBE',
    name: 'Kit 4 Máscaras Faciais Ácido Kójico & Cúrcuma (28g)',
    category: 'Kits e Combos',
    categoryLabel: 'Kits e Combos',
    origin: 'Original • Coreia do Sul',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Kit com 4 máscaras em gel iluminadoras com ácido kójico e extrato de cúrcuma',
    description:
      'Combo completo com 4 unidades da máscara de hidrogel Medicube Kojic Acid Turmeric Night Wrapping/Gel Mask, ideal para clarear manchas, uniformizar a textura e revitalizar a pele.',
    priceCard: 160.0,
    pricePix: 152.0,
    imageUrl:
      '/Kojic/D_NQ_NP_2X_835615-MLB116010937002_092026-F-kit-4-mascaras-faciais-medicube-acido-kojico-curcuma-28g.webp',
    badge: 'Kit 4 Unidades',
    featured: true,
  },
];

export const DEMO_PRODUCTS = INITIAL_PRODUCTS;
