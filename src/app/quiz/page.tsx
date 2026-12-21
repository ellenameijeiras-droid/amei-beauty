"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  RotateCcw,
  ShieldCheck,
  Gift,
  Copy,
  Check,
  User,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { getPrescribedRoutine } from "@/lib/recommendRoutine";
import { useStore } from "@/context/StoreContext";

type Niche = "Skincare Coreano" | "Haircare" | "Perfumes Árabes";

interface QuizState {
  niche?: Niche;
  profile?: string;
  sensitivity?: string;
  mainGoal?: string;
  routineStyle?: string;
  userName?: string;
  userContact?: string;
}

interface QuestionStep {
  id: keyof QuizState;
  title: string;
  subtitle: string;
  options: { value: string; label: string; desc: string }[];
}

export default function QuizPage() {
  const { addToCart } = useStore();
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizState>({});
  const [nameInput, setNameInput] = useState("");
  const [contactInput, setContactInput] = useState("");
  const [couponUnlocked, setCouponUnlocked] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [addedAll, setAddedAll] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(console.error);
  }, []);

  // Perguntas dinâmicas que mudam conforme o universo escolhido (igual às grandes marcas)
  const dynamicSteps: QuestionStep[] = useMemo(() => {
    const firstStep: QuestionStep = {
      id: "niche",
      title: "O que você gostaria de transformar na sua rotina hoje?",
      subtitle:
        "Nosso algoritmo de curadoria seleciona fórmulas originais sob medida para o seu perfil.",
      options: [
        {
          value: "Skincare Coreano",
          label: "Skincare Coreano (K-Beauty)",
          desc: "Tratamento facial de alta tecnologia: firmeza, poros, manchas e efeito glass skin.",
        },
        {
          value: "Haircare",
          label: "Haircare Internacional (K-Hair & J-Beauty)",
          desc: "Reconstrução capilar profunda, brilho espelhado e saúde do couro cabeludo.",
        },
        {
          value: "Perfumes Árabes",
          label: "Alta Perfumaria Árabe",
          desc: "Descoberta da sua assinatura olfativa com fixação intensa e sofisticação.",
        },
      ],
    };

    if (answers.niche === "Haircare") {
      return [
        firstStep,
        {
          id: "profile",
          title: "Como você descreve a estrutura atual dos seus fios?",
          subtitle: "Isso define o peso molecular dos ativos que vamos indicar.",
          options: [
            {
              value: "fino-oleoso",
              label: "Fios finos ou com raiz oleosa",
              desc: "Precisam de tratamento leve que não pese nem tire o movimento.",
            },
            {
              value: "seco-poroso",
              label: "Ressecados, opacos ou com frizz",
              desc: "Pedem nutrição lipídica e selagem imediata das cutículas.",
            },
            {
              value: "quimica-danificado",
              label: "Com química, coloração ou quebradiços",
              desc: "Necessitam de reconstrução intensiva com aminoácidos e peptídeos.",
            },
          ],
        },
        {
          id: "sensitivity",
          title: "Como está a saúde do seu couro cabeludo?",
          subtitle: "Fios fortes nascem de um couro cabeludo equilibrado.",
          options: [
            {
              value: "queda-enfraquecimento",
              label: "Sinto queda acentuada ou afinamento",
              desc: "Foco em fortalecimento do bulbo e densidade capilar.",
            },
            {
              value: "sensivel-irritado",
              label: "Sensível, com descamação ou coceira",
              desc: "Fórmulas calmantes e equilibrantes.",
            },
            {
              value: "equilibrado",
              label: "Equilibrado, meu foco é no comprimento",
              desc: "Tratamento direto na fibra capilar.",
            },
          ],
        },
        {
          id: "mainGoal",
          title: "Qual resultado visual você mais deseja ver no espelho?",
          subtitle: "Escolha sua prioridade número 1.",
          options: [
            {
              value: "brilho-espelhado",
              label: "Brilho espelhado e maciez de salão",
              desc: "Alinhamento imediato e toque sedoso.",
            },
            {
              value: "crescimento-forca",
              label: "Crescimento acelerado e fios encorpados",
              desc: "Ação antiquebra e revitalização da raiz.",
            },
          ],
        },
      ];
    }

    if (answers.niche === "Perfumes Árabes") {
      return [
        firstStep,
        {
          id: "profile",
          title: "Qual família olfativa mais combina com a sua personalidade?",
          subtitle: "A perfumaria oriental é rica em camadas que evoluem na pele.",
          options: [
            {
              value: "doce-baunilha",
              label: "Adocicado envolvente (Baunilha, Caramelo, Âmbar)",
              desc: "Quente, sensual e irresistível.",
            },
            {
              value: "floral-frutado",
              label: "Floral luminoso e frutado elegante",
              desc: "Feminino, sofisticado e marcante sem ser pesado.",
            },
            {
              value: "amadeirado-intenso",
              label: "Amadeirado, Oud e Especiarias",
              desc: "Imponente, misterioso e de presença inesquecível.",
            },
          ],
        },
        {
          id: "sensitivity",
          title: "Em quais momentos você mais pretende usar essa fragrância?",
          subtitle: "Adaptamos a projeção e intensidade ideais.",
          options: [
            {
              value: "assinatura-diaria",
              label: "Assinatura para o dia a dia e trabalho",
              desc: "Elegância versátil que rende elogios por onde passa.",
            },
            {
              value: "noite-eventos",
              label: "Noite, encontros e ocasiões especiais",
              desc: "Alta projeção e rastro marcante por horas.",
            },
          ],
        },
        {
          id: "mainGoal",
          title: "Como você prefere adquirir seu perfume árabe?",
          subtitle: "Na Amei Beauty você pode testar antes ou ir direto no frasco.",
          options: [
            {
              value: "decant",
              label: "Quero conhecer em Decants (5ml ou 10ml)",
              desc: "Fracionados originais para testar na pele antes de investir.",
            },
            {
              value: "frasco-lacrado",
              label: "Quero o Frasco Original Lacrado",
              desc: "Apresentação luxuosa completa para a sua coleção.",
            },
          ],
        },
      ];
    }

    // Padrão: Skincare Coreano (inspirado em Sallve + Sephora)
    return [
      firstStep,
      {
        id: "profile",
        title: "Como você sente a sua pele ao longo do dia?",
        subtitle:
          "Identificar o comportamento natural da sua pele é a base de toda rotina eficaz.",
        options: [
          {
            value: "oleosa",
            label: "Pele Oleosa",
            desc: "Sinto brilho excessivo em todo o rosto e poros mais aparentes.",
          },
          {
            value: "mista",
            label: "Pele Mista",
            desc: "Brilho concentrado na zona T (testa, nariz e queixo), mas bochechas normais ou secas.",
          },
          {
            value: "seca",
            label: "Pele Seca",
            desc: "Sinto ela opaca, repuxando após lavar ou com áreas descamando.",
          },
          {
            value: "normal",
            label: "Pele Normal / Equilibrada",
            desc: "Textura uniforme, sem excesso de oleosidade nem ressecamento.",
          },
        ],
      },
      {
        id: "sensitivity",
        title: "Sua pele fica vermelha ou sensibilizada com facilidade?",
        subtitle: "Isso nos ajuda a selecionar ativos calmantes e seguros.",
        options: [
          {
            value: "sensivel",
            label: "Sim, é sensível ou reativa",
            desc: "Fica vermelha com facilidade ao sol, atrito ou ácidos fortes.",
          },
          {
            value: "resistente",
            label: "Não, tolera bem ativos concentrados",
            desc: "Acostumada com tratamentos e fórmulas de alta performance.",
          },
        ],
      },
      {
        id: "mainGoal",
        title: "O que mais te incomoda e você gostaria de tratar primeiro?",
        subtitle: "Selecione o foco principal da sua prescrição K-Beauty.",
        options: [
          {
            value: "firmeza-lifting",
            label: "Perda de firmeza, linhas finas e contorno",
            desc: "Peptídeos, PDRN e colágeno para efeito lifting e preenchimento.",
          },
          {
            value: "manchas-vico",
            label: "Manchas, melasma e falta de luminosidade",
            desc: "Ativos clareadores coreanos para uniformizar e dar efeito glass skin.",
          },
          {
            value: "poros-textura",
            label: "Poros dilatados, cravos e textura irregular",
            desc: "Controle de sebo e renovação celular suave.",
          },
          {
            value: "hidratacao-barreira",
            label: "Desidratação e barreira cutânea fragilizada",
            desc: "Reparação profunda e viço imediato.",
          },
        ],
      },
      {
        id: "routineStyle",
        title: "Quanto tempo você quer dedicar ao seu ritual diário?",
        subtitle: "Montamos uma rotina realista para você manter constância.",
        options: [
          {
            value: "essencial",
            label: "Essencial e prática (2 a 3 minutos)",
            desc: "Poucos produtos, multifuncionais e de absorção imediata.",
          },
          {
            value: "completa",
            label: "Ritual completo de autocuidado",
            desc: "Gosto de combinar séruns, cremes e tratamentos intensivos.",
          },
        ],
      },
    ];
  }, [answers.niche]);

  // Total de passos inclui a etapa final de captura opcional de nome/cupom
  const totalSteps = dynamicSteps.length + 1;
  const isCaptureStep = stepIndex === dynamicSteps.length;
  const progress = completed
    ? 100
    : Math.round(((stepIndex + 1) / totalSteps) * 100);

  const handleSelectOption = (key: keyof QuizState, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStepIndex((prev) => prev + 1);
  };

  const handleFinishCapture = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (contactInput.trim()) {
      setCouponUnlocked(true);
    }
    setAnswers((prev) => ({
      ...prev,
      userName: nameInput.trim() || "Você",
      userContact: contactInput.trim(),
    }));
    setCompleted(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
    setAddedAll(false);
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText("ROTINA10");
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  // Produtos recomendados em etapas da rotina
  const prescribedRoutine = useMemo(() => {
    if (!answers.niche) return [];

    const selected = getPrescribedRoutine(products, {
      niche: answers.niche,
      profile: answers.profile,
      sensitivity: answers.sensitivity,
      mainGoal: answers.mainGoal,
      routineStyle: answers.routineStyle,
    });

    const stepLabels = [
      {
        step: "Passo 1 • Preparar & Tratar",
        reason:
          "Atua diretamente na necessidade principal identificada no seu diagnóstico, preparando a absorção dos ativos.",
      },
      {
        step: "Passo 2 • Potencializar Resultados",
        reason:
          "Fórmula concentrada de alta performance para acelerar a resposta visível desde as primeiras aplicações.",
      },
      {
        step: "Passo 3 • Selar & Proteger",
        reason:
          "Mantém os ativos agindo por horas e garante acabamento luminoso e confortável.",
      },
    ];

    return selected.map((product, idx) => ({
      product,
      stepLabel: stepLabels[idx]?.step || `Passo ${idx + 1} • Cuidado Diário`,
      reason:
        stepLabels[idx]?.reason ||
        "Selecionado pela curadoria Amei Beauty para complementar sua rotina.",
    }));
  }, [
    products,
    answers.niche,
    answers.profile,
    answers.sensitivity,
    answers.mainGoal,
    answers.routineStyle,
  ]);

  const totalPixBundle = prescribedRoutine.reduce(
    (sum, item) => sum + item.product.pricePix,
    0
  );

  const handleAddAllToCart = () => {
    prescribedRoutine.forEach(({ product }) => {
      addToCart({
        variantId: product.variants[0].id,
        productSlug: product.slug,
        productName: product.name,
        variantName: product.variants[0].name,
        pricePix: product.variants[0].pricePix,
        priceCard: product.variants[0].priceCard,
        imageUrl: product.imageUrl,
      });
    });
    setAddedAll(true);
  };

  return (
    <SiteShell>
      <section className="min-h-[82vh] bg-gradient-to-b from-cream via-surface to-surface py-10 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Cabeçalho */}
          <div className="text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 bg-rose-soft text-graphite text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-clay" /> Diagnóstico Inteligente Amei Beauty
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-graphite">
              {completed
                ? `Protocolo exclusivo de ${answers.userName || "Você"}`
                : "Descubra sua Rotina Ideal"}
            </h1>
          </div>

          {/* Barra de Progresso */}
          <div className="max-w-2xl mx-auto space-y-2">
            <div className="flex justify-between text-xs font-semibold text-graphite-muted">
              <span>
                {completed
                  ? "Prescrição concluída"
                  : `Etapa ${stepIndex + 1} de ${totalSteps}`}
              </span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-2 bg-taupe-light/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-sage transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* ETAPAS DE PERGUNTAS */}
          {!completed && !isCaptureStep && (
            <div className="max-w-2xl mx-auto bg-white border border-taupe-light rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite leading-snug">
                  {dynamicSteps[stepIndex].title}
                </h2>
                <p className="text-sm text-graphite-muted">
                  {dynamicSteps[stepIndex].subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {dynamicSteps[stepIndex].options.map((opt) => {
                  const isSelected =
                    answers[dynamicSteps[stepIndex].id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        handleSelectOption(dynamicSteps[stepIndex].id, opt.value)
                      }
                      className={`text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 group ${
                        isSelected
                          ? "border-sage bg-rose-soft/30"
                          : "border-taupe-light hover:border-sage bg-surface/40 hover:bg-white"
                      }`}
                    >
                      <div className="space-y-1">
                        <p className="font-serif text-lg font-semibold text-graphite group-hover:text-sage transition">
                          {opt.label}
                        </p>
                        <p className="text-xs sm:text-sm text-graphite-muted">
                          {opt.desc}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-clay shrink-0 transition-transform group-hover:translate-x-1" />
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStepIndex((prev) => prev - 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-graphite transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Voltar para etapa anterior
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ETAPA FINAL: PERSONALIZAÇÃO COM NOME + CUPOM DE MIMO (ESTILO SALLVE) */}
          {!completed && isCaptureStep && (
            <div className="max-w-2xl mx-auto bg-white border border-taupe-light rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-clay">
                  <Gift className="w-4 h-4" /> Quase lá! Presente de boas-vindas
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
                  Como podemos te chamar?
                </h2>
                <p className="text-sm text-graphite-muted">
                  Personalizamos o seu protocolo e liberamos
