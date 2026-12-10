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
const PDRN_DIR = '/Medicube PDRN Pink Collagen Gel Mask - Mascara Facial em Gel Caixa 4Pc 28g';
const DRAFT_FILES = [
  '07888956054218.webp',
  '14-5b299aa5b8d34ea39d17726323100699-1024-1024.webp',
  '14-7a0b869e43202ab72117726294100687-1024-1024.webp',
  '15607490622-img-9375.webp',
  '17610548295476.webp',
  '17610548338034.webp',
  '17610548377658.webp',
  '17610548493412.webp',
  '17691230654555.webp',
  '17829176647344.webp',
  '17829176660410.webp',
  '17829176672967.webp',
  '17839725656552.webp',
  '17839725669576.webp',
  '17839725681666.webp',
  '17895083286875.webp',
  '17895083329490.webp',
  '17895521903085.webp',
  '17895521912072.webp',
  '17895521924647.webp',
  '17895521953002.webp',
  'D_NQ_NP_987553-MLA116085613322_092026-R.webp',
  'Design_sem_nome_-_2026-08-29T185520.606.webp',
  'd56e22570548517b9edeb7ee091b2ab6-3bfe30d79e330c646317857706625688-1024-1024.webp',
  'feed-jini-14-0e93cf699886ce16fc17724547679523-1024-1024.webp',
  'img_2843-d4f3482db5c724f32b17557377640393-1024-1024.webp',
  'medicube-age-r-booster-pro-pink-edition-1-962859e17864ff905117724554671567-1024-1024.webp',
  'ou-12-3385e30c15529d6bde17767131913519-1024-1024.webp',
  'ou-69dc6eec559ca5f48b17732508439346-1024-1024.webp',
];
const CORE_PRODUCTS: Product[] = [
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
    imageUrl: `${PDRN_DIR}/1781888512844.webp`,
    images: [`${PDRN_DIR}/1781888512844.webp`, `${PDRN_DIR}/1781888523962.webp`, `${PDRN_DIR}/1781888535532.webp`],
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
    imageUrl: '/Máscara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp',
    images: ['/Máscara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp'],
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
    imageUrl: '/Kojic/D_NQ_NP_2X_835615-MLB116010937002_092026-F-kit-4-mascaras-faciais-medicube-acido-kojico-curcuma-28g.webp',
    images: ['/Kojic/D_NQ_NP_2X_835615-MLB116010937002_092026-F-kit-4-mascaras-faciais-medicube-acido-kojico-curcuma-28g.webp'],
    badge: 'Kit 4 Unidades',
    featured: true,
    stock: 15,
    volume: '4 x 28g',
    benefits: ['Ação iluminadora', 'Kit econômico com 4 máscaras'],
    howToUse: 'Aplique à noite por 20 a 30 minutos e retire sem enxaguar.',
    variants: [{ id: 'kojic-4', name: 'Kit 4 Unidades (28g)', label: 'Kit 4 Unidades (28g)', priceCard: 160, pricePix: 152, stock: 15 }],
  },
];
const DRAFT_PRODUCTS: Product[] = DRAFT_FILES.map((file, i) => {
  const num = i + 4;
  return {
    id: `produto-novo-${num}`,
    slug: `produto-novo-${num}`,
    brand: 'AMEI BEAUTY',
    name: `Produto Novo #${num} (Editar no Admin)`,
    subtitle: 'Produto recém-adicionado — edite nome, categoria e preço no painel Admin',
    category: 'Skincare Coreano',
    categoryLabel: 'Skincare Coreano',
    origin: 'Original • Importado',
    originCountry: 'Coreia do Sul',
    shortDescription: 'Edite a descrição curta no painel Admin',
    description: 'Produto cadastrado a partir da galeria. Atualize nome, descrição e valores no Admin.',
    priceCard: 100,
    pricePix: 95,
    imageUrl: `/${file}`,
    images: [`/${file}`],
    featured: true,
    stock: 10,
    volume: '1 Unidade',
    variants: [{ id: `var-${num}`, name: 'Padrão', label: 'Padrão', priceCard: 100, pricePix: 95, stock: 10 }],
  };
});
export const INITIAL_PRODUCTS: Product[] = [...CORE_PRODUCTS, ...DRAFT_PRODUCTS];
export const DEMO_PRODUCTS = INITIAL_PRODUCTS;
