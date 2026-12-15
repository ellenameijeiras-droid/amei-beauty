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
      "O Dr. Althea 345 Relief Cream combina 3 ativos de controle de manchas, 4 ingredientes nutritivos e 5 ativos calmantes para recuperar a barreira cutânea e suavizar marcas pós-acne.",
    imageUrl: img("Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 1.webp"),
    images: [
      img("Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 1.webp"),
      img("Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 2.webp"),
      img("Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 3.webp"),
      img("Dr.Althea 345 Relief Cream - Creme Facial Calmante 50ml 4.webp"),
    ],
    originalPrice: 249.0,
    pricePix: 189.9,
    priceCard: 199.9,
    installments: 6,
    benefits: [
      "Acalma vermelhidão e sensibilidade imediatamente",
      "Auxilia na recuperação de marcas pós-acne",
      "Reconstrói a barreira cutânea com Ceramidas e Pantenol",
      "Textura gel-creme leve, não comedogênica e vegana",
    ],
    howToUse:
      "Na última etapa da rotina de skincare (antes do protetor solar pela manhã), aplique uma camada uniforme no rosto e pescoço, massageando suavemente até absorver.",
    variants: [
      {
        id: "var-dr-althea-345-50ml",
        name: "Bisnaga 50ml",
        label: "Bisnaga 50ml",
        pricePix: 189.9,
        priceCard: 199.9,
        stock: 22,
      },
    ],
  },
  {
    id: "prod-medicube-zero-pore-pad",
    slug: "medicube-toner-pads-zero-poros-2-0-70pad",
    name: "MEDICUBE Toner Pads Zero Poros 2.0 - 70 Pads (155g)",
    brand: "MEDICUBE",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "13% OFF • Best Seller",
    tag: "13% OFF • Best Seller",
    subtitle: "Discos tônicos esfoliantes com AHA + BHA para desobstruir poros, controlar oleosidade e refinar a textura da pele",
    shortDescription:
      "Toner pads duplos embebidos em essência com AHA (ácido lático) e BHA (ácido salicílico) que removem células mortas, reduzem cravos e minimizam a aparência dos poros dilatados sem ressecar.",
    fullDescription:
      "O MEDICUBE Zero Pore Pad 2.0 é o tratamento viral coreano número 1 para controle de poros e oleosidade. Cada pote contém 70 discos de dupla face (um lado texturizado para esfoliação suave e remoção de impurezas e outro lado macio para acalmar e hidratar) acompanhados de pinça higiênica. Sua fórmula combina AHA e BHA naturais com Pantenol, Alantoína e Ácido Hialurônico para purificar profundamente enquanto mantém a barreira cutânea hidratada e equilibrada.",
    description:
      "O MEDICUBE Zero Pore Pad 2.0 é o tratamento viral coreano número 1 para controle de poros e oleosidade, com 70 discos de dupla face embebidos em AHA, BHA, Pantenol e Ácido Hialurônico.",
    imageUrl: img("medicube-zero-pore-pad- 1.webp"),
    images: [
      img("medicube-zero-pore-pad- 1.webp"),
      img("medicube-zero-pore-pad- 2.webp"),
      img("medicube-zero-pore-pad- 3.webp"),
    ],
    originalPrice: 298.0,
    pricePix: 259.0,
    priceCard: 259.0,
    installments: 6,
    benefits: [
      "Reduz visivelmente o tamanho e a profundidade dos poros dilatados",
      "Esfoliação química e física suave com AHA + BHA",
      "Controla o excesso de sebo e previne cravos",
      "Acalma e hidrata com Pantenol, Alantoína e Ácido Hialurônico",
    ],
    howToUse:
      "Após limpar o rosto, utilize a pinça para retirar um disco. Passe primeiro o lado em relevo suavemente por todo o rosto (evitando a área dos olhos) para esfoliar. Em seguida, vire o disco e passe o lado macio para acalmar e hidratar a pele. Dê leves batidinhas até total absorção.",
    variants: [
      {
        id: "var-medicube-zero-pore-70",
        name: "Pote 155g (70 Pads + Pinça)",
        label: "Pote 155g (70 Pads + Pinça)",
        pricePix: 259.0,
        priceCard: 259.0,
        stock: 15,
      },
    ],
  },
  {
    id: "prod-medicube-egf-nad-serum",
    slug: "medicube-serum-firmador-egf-nad-30ml",
    name: "MEDICUBE Sérum Firmador com EGF + NAD 30ml",
    brand: "MEDICUBE",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "Lançamento K-Beauty",
    tag: "Lançamento K-Beauty",
    subtitle: "Sérum anti-idade avançado com Fator de Crescimento Epidérmico (EGF) + NAD+ para firmeza, elasticidade e regeneração celular",
    shortDescription:
      "Concentrado firmador de alta tecnologia coreana que combina EGF e NAD+ para estimular a renovação celular, restaurar o volume facial e suavizar linhas profundas.",
    fullDescription:
      "O MEDICUBE Sérum Firmador com EGF + NAD 30ml reúne dois dos ativos mais avançados da biotecnologia dermatológica coreana: o EGF (Fator de Crescimento Epidérmico), que acelera a regeneração da pele e a síntese de colágeno e elastina, e o NAD+ (Nicotinamida Adenina Dinucleotídeo), coenzima essencial para a vitalidade celular e prevenção do envelhecimento precoce. Sua textura leve de rápida absorção devolve firmeza imediata, melhora o contorno facial e promove luminosidade revitalizada sem deixar sensação pegajosa.",
    description:
      "Sérum firmador coreano com EGF + NAD+ para regeneração celular profunda, melhora da elasticidade, firmeza do contorno facial e redução de linhas finas.",
    imageUrl: img("MEDICUBE Serum Firmador com EGF e NAD 30ml.webp"),
    images: [
      img("MEDICUBE Serum Firmador com EGF e NAD 30ml.webp"),
      img("MEDICUBE Serum Firmador com EGF e NAD 30ml 2.webp"),
      img("MEDICUBE Serum Firmador com EGF e NAD 30ml 3.webp"),
      img("MEDICUBE Serum Firmador com EGF e NAD 30ml 4.webp"),
      img("MEDICUBE Serum Firmador com EGF e NAD 30ml 5.webp"),
    ],
    originalPrice: 289.0,
    pricePix: 249.0,
    priceCard: 249.0,
    installments: 6,
    benefits: [
      "Efeito firmador e redensificador com EGF + NAD+",
      "Estimula a produção natural de colágeno e elastina",
      "Suaviza linhas finas, vincos e sinais de fadiga",
      "Textura sedosa de rápida absorção para uso diurno e noturno",
    ],
    howToUse:
      "Após limpar e tonificar a pele, aplique de 2 a 3 gotas no rosto e pescoço, espalhando com movimentos ascendentes suaves até total absorção. Finalize com seu hidratante habitual.",
    variants: [
      {
        id: "var-medicube-egf-nad-30ml",
        name: "Frasco 30ml",
        label: "Frasco 30ml",
        pricePix: 249.0,
        priceCard: 249.0,
        stock: 16,
      },
    ],
  },
  {
    id: "prod-medicube-pdrn-pink-peptide-serum",
    slug: "medicube-serum-pink-de-peptideo-com-pdrn-30ml",
    name: "MEDICUBE Sérum Pink de Peptídeo com PDRN 30ml",
    brand: "MEDICUBE",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "Viral Glass Skin",
    tag: "Viral Glass Skin",
    subtitle: "Sérum reparador e iluminador com PDRN de Salmão + Complexo de 5 Peptídeos e Niacinamida",
    shortDescription:
      "Tratamento coreano de alta performance com PDRN rosa e 5 tipos de peptídeos que estimulam o colágeno, uniformizam o tom da pele e entregam brilho espelhado (Glass Skin).",
    fullDescription:
      "O MEDICUBE PDRN Pink Peptide Serum 30ml combina o poder regenerador do PDRN (DNA de salmão altamente purificado) com um complexo de 5 Peptídeos, Niacinamida e Extrato de Manjericão Sagrado. Sua fórmula de coloração naturalmente rosada (proveniente da vitamina B12, sem corantes artificiais) acelera a renovação celular, melhora a elasticidade, suaviza marcas e devolve luminosidade intensa desde as primeiras aplicações.",
    description:
      "Sérum coreano com PDRN de salmão, 5 peptídeos e Niacinamida para regeneração profunda, elasticidade, uniformização do tom e efeito Glass Skin.",
    imageUrl: img("MEDICUBE Sérum Pink de Peptídeo com PDRN 30ml 1.webp"),
    images: [
      img("MEDICUBE Sérum Pink de Peptídeo com PDRN 30ml 1.webp"),
      img("MEDICUBE Sérum Pink de Peptídeo com PDRN 30ml 2.webp"),
      img("MEDICUBE Sérum Pink de Peptídeo com PDRN 30ml 3.webp"),
    ],
    originalPrice: 269.0,
    pricePix: 229.0,
    priceCard: 229.0,
    installments: 6,
    benefits: [
      "Regeneração celular e estímulo de colágeno com PDRN + 5 Peptídeos",
      "Uniformiza o tom da pele e devolve luminosidade Glass Skin",
      "Melhora a firmeza, elasticidade e hidratação profunda",
      "Cor rosa natural da Vitamina B12, sem corantes artificiais",
    ],
    howToUse:
      "Após limpar e tonificar o rosto, aplique de 2 a 3 gotas e espalhe suavemente por todo o rosto e pescoço até completa absorção. Pode ser usado de manhã (com protetor solar) e à noite.",
    variants: [
      {
        id: "var-medicube-pdrn-pink-30ml",
        name: "Frasco 30ml",
        label: "Frasco 30ml",
        pricePix: 229.0,
        priceCard: 229.0,
        stock: 20,
      },
    ],
  },
  {
    id: "prod-medicube-pdrn-pink-multibalm",
    slug: "medicube-multibalm-volumizador-de-colageno-pdrn-pink-10g",
    name: "MEDICUBE MultiBalm Volumizador de Colágeno PDRN Pink 10g",
    brand: "MEDICUBE",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "14% OFF • Stick Viral",
    tag: "14% OFF • Stick Viral",
    subtitle: "Bastão multifuncional hidratante e volumizador com PDRN + Colágeno Hidrolisado para glow imediato e preenchimento de linhas finas",
    shortDescription:
      "Balm em bastão prático de alta concentração com PDRN e Colágeno que hidrata profundamente, devolve viço espelhado e suaviza linhas finas ao redor dos olhos, lábios e pescoço.",
    fullDescription:
      "O MEDICUBE PDRN Pink Collagen MultiBalm 10g é o bastão multifuncional coreano desenvolvido para entrega direcionada de hidratação, elasticidade e efeito volumizador imediato. Enriquecido com PDRN de Salmão, Colágeno Hidrolisado e Peptídeos, desliza suavemente sem deixar sensação pegajosa, podendo ser aplicado antes ou depois da maquiagem para criar pontos de luminosidade (Glass Skin) e tratar áreas ressecadas ou com linhas de expressão ao longo do dia.",
    description:
      "Bastão hidratante e volumizador coreano com PDRN + Colágeno para preenchimento de linhas finas, firmeza e glow imediato em qualquer hora do dia.",
    imageUrl: img("MEDICUBE MultiBalm Volumizador de Colageno PDRN Pink 10g 1.webp"),
    images: [
      img("MEDICUBE MultiBalm Volumizador de Colageno PDRN Pink 10g 1.webp"),
      img("MEDICUBE MultiBalm Volumizador de Colageno PDRN Pink 10g 2.webp"),
      img("MEDICUBE MultiBalm Volumizador de Colageno PDRN Pink 10g 3.webp"),
      img("MEDICUBE MultiBalm Volumizador de Colageno PDRN Pink 10g 4.webp"),
    ],
    originalPrice: 219.0,
    pricePix: 189.0,
    priceCard: 189.0,
    installments: 6,
    benefits: [
      "Efeito preenchedor e volumizador imediato com PDRN + Colágeno",
      "Suaviza linhas finas na região dos olhos, bigode chinês e pescoço",
      "Proporciona acabamento luminoso Glass Skin sem pesar",
      "Formato em bastão portátil para reaplicar por cima da maquiagem",
    ],
    howToUse:
      "Gire a base do bastão e deslize suavemente sobre as áreas que precisam de hidratação, firmeza ou luminosidade extra (contorno dos olhos, maçãs do rosto, lábios e pescoço). Pode ser usado na etapa final do skincare ou ao longo do dia.",
    variants: [
      {
        id: "var-medicube-pdrn-multibalm-10g",
        name: "Bastão 10g",
        label: "Bastão 10g",
        pricePix: 189.0,
        priceCard: 189.0,
        stock: 18,
      },
    ],
  },
  {
    id: "prod-medicube-egf-nad-multibalm",
    slug: "medicube-multibalm-firmador-com-egf-nad-10g",
    name: "MEDICUBE MultiBalm Firmador com EGF + NAD 10g",
    brand: "MEDICUBE",
    category: "skincare-coreano",
    categoryLabel: "Skincare Coreano",
    origin: "Coreia do Sul",
    originCountry: "Coreia do Sul",
    badge: "14% OFF • Lifting Stick",
    tag: "14% OFF • Lifting Stick",
    subtitle: "Bastão firmador anti-idade com Fator de Crescimento Epidérmico (EGF) + NAD+ para firmeza imediata, elasticidade e preenchimento de linhas finas",
    shortDescription:
      "Balm em bastão concentrado com EGF e NAD+ que estimula a regeneração celular, devolve firmeza ao contorno facial e suaviza linhas finas nos olhos, lábios e pescoço.",
    fullDescription:
      "O MEDICUBE MultiBalm Firmador com EGF + NAD 10g combina a biotecnologia coreana do EGF (Fator de Crescimento Epidérmico) e do NAD+ em um bastão prático de alta absorção. Desenvolvido para tratar perda de elasticidade e linhas de expressão de forma direcionada, promove efeito lifting suave, hidratação profunda e viço imediato sem deixar sensação pegajosa, podendo ser reaplicado ao longo do dia.",
    description:
      "Bastão firmador coreano com EGF + NAD+ para firmeza, elasticidade, regeneração celular e suavização de linhas finas a qualquer hora do dia.",
    imageUrl: img("medicube-egf-nad-multibalm-1.webp"),
    images: [
      img("medicube-egf-nad-multibalm-1.webp"),
      img("medicube-egf-nad-multibalm-2.webp"),
      img("medicube-egf-nad-multibalm-3.webp"),
      img("medicube-egf-nad-multibalm-4.webp"),
    ],
    originalPrice: 219.0,
    pricePix: 189.0,
    priceCard: 189.0,
    installments: 6,
    benefits: [
      "Ação firmadora e redensificadora com EGF + NAD+",
      "Suaviza linhas finas na área dos olhos, bigode chinês e pescoço",
      "Devolve elasticidade e luminosidade saudável sem pesar",
      "Formato em bastão portátil para retoques rápidos no dia a dia",
    ],
    howToUse:
      "Gire a base do bastão e deslize suavemente sobre as regiões que precisam de firmeza e hidratação (contorno dos olhos, maçãs do rosto, lábios e pescoço). Pode ser aplicado na etapa final do skincare ou ao longo do dia.",
    variants: [
      {
        id: "var-medicube-egf-nad-multibalm-10g",
        name: "Bastão 10g",
        label: "Bastão 10g",
        pricePix: 189.0,
        priceCard: 189.0,
        stock: 18,
      },
    ],
  },
];
