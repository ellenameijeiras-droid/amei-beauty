export interface DemoProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  niche: "SKINCARE" | "HAIRCARE" | "PERFUME";
  categorySlug: string;
  categoryLabel: string;
  brand: string;
  originCountry: string;
  barcode: string;
  pricePix: number;
  priceCard: number;
  compareAtPrice?: number;
  imageUrl: string;
  isDailyDeal?: boolean;
  isNew?: boolean;
  batchCode: string;
  expiresAt: string;
  stock: number;
  attributes: Record<string, any>;
  variants: { id: string; name: string; pricePix: number; priceCard: number; isDecant?: boolean; stock: number }[];
  reviews: { id: string; user: string; rating: number; comment: string; skinHairType: string; usageTime: string }[];
}

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "prod-1",
    slug: "cosrx-advanced-snail-96-mucin",
    name: "Advanced Snail 96 Mucin Power Essence",
    subtitle: "Essência reparadora e hidratante com 96% de mucina de caracol",
    niche: "SKINCARE",
    categorySlug: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    brand: "COSRX",
    originCountry: "Coreia do Sul",
    barcode: "8809416470009",
    pricePix: 134.9,
    priceCard: 149.9,
    compareAtPrice: 179.9,
    imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    isDailyDeal: true,
    batchCode: "KR2027A",
    expiresAt: "08/2027",
    stock: 25,
    attributes: {
      skinType: "Mista / Sensível",
      concern: "Hidratação e Manchas",
      keyIngredient: "Mucina de Caracol 96%",
      routineStep: "Tratamento / Essência",
      pao: "12M",
      howToUse: "Após limpeza e tônico, aplique 2 pumps no rosto e dê leves batidinhas até absorver.",
      inci: "Snail Secretion Filtrate, Betaine, Butylene Glycol, 1,2-Hexanediol, Sodium Hyaluronate, Panthenol, Arginine.",
    },
    variants: [
      { id: "v-1", name: "Frasco 100ml", pricePix: 134.9, priceCard: 149.9, stock: 25 },
    ],
    reviews: [
      { id: "r-1", user: "Camila R.", rating: 5, comment: "Minha pele mista com marcas de acne mudou completamente em 3 semanas!", skinHairType: "Pele Mista / Acneica", usageTime: "3 semanas" },
      { id: "r-2", user: "Juliana M.", rating: 5, comment: "Textura leve, não deixa oleoso e acalma na hora.", skinHairType: "Pele Sensível", usageTime: "1 mês" },
    ],
  },
  {
    id: "prod-2",
    slug: "beauty-of-joseon-relief-sun",
    name: "Relief Sun : Rice + Probiotics SPF50+ PA++++",
    subtitle: "Protetor solar coreano com 30% de extrato de arroz e probióticos",
    niche: "SKINCARE",
    categorySlug: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    brand: "Beauty of Joseon",
    originCountry: "Coreia do Sul",
    barcode: "8809738312636",
    pricePix: 119.9,
    priceCard: 132.9,
    imageUrl: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    isNew: true,
    batchCode: "BOJ2027R",
    expiresAt: "10/2027",
    stock: 34,
    attributes: {
      skinType: "Todas as peles",
      concern: "Proteção e Luminosidade",
      keyIngredient: "Extrato de Arroz 30% + Niacinamida",
      routineStep: "Proteção Solar",
      pao: "12M",
      howToUse: "Aplique generosamente como último passo da rotina diurna.",
      inci: "Water, Oryza Sativa (Rice) Extract, Dibutyl Adipate, Propanediol, Niacinamide, Glycerin.",
    },
    variants: [
      { id: "v-2", name: "Bisnaga 50ml", pricePix: 119.9, priceCard: 132.9, stock: 34 },
    ],
    reviews: [
      { id: "r-3", user: "Fernanda L.", rating: 5, comment: "Zero whitecast, parece um hidratante leve!", skinHairType: "Pele Oleosa", usageTime: "2 meses" },
    ],
  },
  {
    id: "prod-3",
    slug: "tsubaki-premium-ex-repair-mask",
    name: "Tsubaki Premium EX Repair Mask",
    subtitle: "Máscara japonesa de reparação instantânea com óleo de camélia",
    niche: "HAIRCARE",
    categorySlug: "haircare",
    categoryLabel: "Haircare",
    brand: "Shiseido Tsubaki",
    originCountry: "Japão",
    barcode: "4901872471234",
    pricePix: 125.9,
    priceCard: 139.9,
    imageUrl: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80",
    batchCode: "JP2027M",
    expiresAt: "11/2027",
    stock: 18,
    attributes: {
      hairType: "Todos os tipos de cabelo",
      need: "Reparação e Frizz",
      routineStep: "Máscara de Tratamento",
      pao: "12M",
      howToUse: "Aplique nos fios úmidos após o shampoo, massageie e enxágue imediatamente sem precisar esperar.",
      inci: "Water, Glycerin, Dimethicone, Camellia Japonica Seed Oil, Royal Jelly Extract, Soy Protein.",
    },
    variants: [
      { id: "v-3", name: "Pote 180g", pricePix: 125.9, priceCard: 139.9, stock: 18 },
    ],
    reviews: [
      { id: "r-4", user: "Beatriz S.", rating: 5, comment: "Desmaia o cabelo na hora sem pesar.", skinHairType: "Cabelo Ondulado", usageTime: "1 mês" },
    ],
  },
  {
    id: "prod-4",
    slug: "fino-premium-touch-hair-mask",
    name: "Shiseido Fino Premium Touch Hair Mask",
    subtitle: "Máscara capilar japonesa nº 1 para brilho espelhado e maciez",
    niche: "HAIRCARE",
    categorySlug: "haircare",
    categoryLabel: "Haircare",
    brand: "Shiseido Fino",
    originCountry: "Japão",
    barcode: "4901872837144",
    pricePix: 114.9,
    priceCard: 127.9,
    imageUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    isNew: true,
    batchCode: "JP2028F",
    expiresAt: "03/2028",
    stock: 22,
    attributes: {
      hairType: "Liso / Ondulado / Cacheado",
      need: "Brilho e Nutrição",
      routineStep: "Máscara Capilar",
      pao: "12M",
      howToUse: "Deixe agir por 3 a 5 minutos após o shampoo e enxágue.",
      inci: "Water, Sorbitol, Dimethicone, Royal Jelly Extract, Squalane, Glutamic Acid.",
    },
    variants: [
      { id: "v-4", name: "Pote 230g", pricePix: 114.9, priceCard: 127.9, stock: 22 },
    ],
    reviews: [],
  },
  {
    id: "prod-5",
    slug: "lattafa-yara-edp",
    name: "Lattafa Yara Eau de Parfum",
    subtitle: "Fragrância árabe gourmand cremosa com orquídea e baunilha",
    niche: "PERFUME",
    categorySlug: "perfumes-arabes",
    categoryLabel: "Perfumes Árabes",
    brand: "Lattafa Perfumes",
    originCountry: "Emirados Árabes Unidos",
    barcode: "6291107459876",
    pricePix: 259.9,
    priceCard: 289.9,
    compareAtPrice: 329.9,
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    isDailyDeal: true,
    batchCode: "UAE2028Y",
    expiresAt: "05/2028",
    stock: 14,
    attributes: {
      olfactoryFamily: "Gourmand",
      concentration: "EDP",
      gender: "Feminino",
      projection: 4,
      longevity: 5,
      occasion: "Dia e Noite",
      season: "Todas as estações",
      topNotes: "Orquídea, Heliotrópio, Tangerina",
      heartNotes: "Acorde Gourmand, Frutas Tropicais",
      baseNotes: "Baunilha, Almíscar, Sândalo",
    },
    variants: [
      { id: "v-5a", name: "Frasco Lacrado 100ml", pricePix: 259.9, priceCard: 289.9, stock: 14 },
      { id: "v-5b", name: "Decant 10ml", pricePix: 44.9, priceCard: 49.9, isDecant: true, stock: 40 },
      { id: "v-5c", name: "Decant 5ml", pricePix: 26.9, priceCard: 29.9, isDecant: true, stock: 60 },
    ],
    reviews: [
      { id: "r-5", user: "Mariana C.", rating: 5, comment: "Comprei o decant de 10ml primeiro e já voltei para pegar o frasco grande. Fixa o dia todo!", skinHairType: "Pele Seca", usageTime: "2 semanas" },
    ],
  },
  {
    id: "prod-6",
    slug: "armaf-club-de-nuit-intense-man",
    name: "Armaf Club de Nuit Intense Man",
    subtitle: "Clássico amadeirado especiado de alta projeção",
    niche: "PERFUME",
    categorySlug: "perfumes-arabes",
    categoryLabel: "Perfumes Árabes",
    brand: "Armaf",
    originCountry: "Emirados Árabes Unidos",
    barcode: "6294015102345",
    pricePix: 279.9,
    priceCard: 309.9,
    imageUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    batchCode: "UAE2028C",
    expiresAt: "09/2028",
    stock: 19,
    attributes: {
      olfactoryFamily: "Amadeirado",
      concentration: "EDP",
      gender: "Masculino",
      projection: 5,
      longevity: 5,
      occasion: "Noite e Eventos",
      season: "Outono / Inverno",
      topNotes: "Limão, Abacaxi, Bergamota, Groselha Preta",
      heartNotes: "Vidoeiro, Jasmim, Rosa",
      baseNotes: "Almíscar, Âmbar Cinzento, Patchouli, Baunilha",
    },
    variants: [
      { id: "v-6a", name: "Frasco Lacrado 105ml", pricePix: 279.9, priceCard: 309.9, stock: 19 },
      { id: "v-6b", name: "Decant 10ml", pricePix: 46.9, priceCard: 52.9, isDecant: true, stock: 35 },
      { id: "v-6c", name: "Decant 5ml", pricePix: 28.9, priceCard: 32.9, isDecant: true, stock: 50 },
    ],
    reviews: [],
  },
];
