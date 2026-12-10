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
  '/Medicube%20PDRN%20Pink%20Collagen%20Gel%20Mask%20-%20Mascara%20Facial%20em%20Gel%20Caixa%204Pc%2028g/1781888512844.webp';
const IMG_NUMBUZIN =
  '/M%C3%A1scara/numbuzin-no9-mascara-facial-lifting-nad-50-peptideos-4un.webp';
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
      '/Medicube%20PDRN%20Pink%20Collagen%20Gel%20Mask%20-%20Mascara%20Facial%20em%20Gel%20Caixa%204Pc%2028g/1781888523962.webp',
      '/Medicube%20PDRN%20Pink%20Collagen%20Gel%20Mask%20-%20Mascara%20Facial%20em%20Gel%20Caixa%204Pc%2028g/1781888535532.webp',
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
      { id: 'medicube-pdrn-1un', name: '1 Unidade (28g)', label: '1 Unidade (28g)', priceCard: 40
