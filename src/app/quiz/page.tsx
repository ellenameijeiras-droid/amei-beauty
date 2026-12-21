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
  Gift,
  Copy,
  Check,
  User,
  AlertTriangle,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { getCuratedRoutine } from "@/lib/recommendRoutine";
import { useStore } from "@/context/StoreContext";

const DISCLAIMER_STORAGE_KEY = "amei_dermato_disclaimer_seen_v1";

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
  const [showDisclaimer, setShowDisclaimer] = useState(false);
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

  // Perguntas dinâmicas que mudam conforme o universo escolhido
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

    // Padrão: Skincare Coreano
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

    const alreadySeenDisclaimer =
      typeof window !== "undefined" &&
      localStorage.getItem(DISCLAIMER_STORAGE_KEY) === "true";

    if (alreadySeenDisclaimer) {
      setCompleted(true);
      return;
    }

    setShowDisclaimer(true);
  };

  const handleConfirmDisclaimer = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem(DISCLAIMER_STORAGE_KEY, "true");
    }
    setShowDisclaimer(false);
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

  // Curadoria real usando as justificativas técnicas do recommendRoutine.ts
  const curatedResult = useMemo(() => {
    if (!answers.niche) {
      return { items: [], warnings: [], disclaimer: "", hasStrongActive: false };
    }

    return getCuratedRoutine(products, {
      niche: answers.niche,
      profile: answers.profile,
      sensitivity: answers.sensitivity,
      mainGoal: answers.mainGoal,
      routineStyle: answers.routineStyle,
    });
  }, [
    products,
    answers.niche,
    answers.profile,
    answers.sensitivity,
    answers.mainGoal,
    answers.routineStyle,
  ]);

  const prescribedRoutine = curatedResult.items;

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
      {/* MODAL DE AVISO OBRIGATÓRIO (EXIBIDO APENAS 1 VEZ POR NAVEGADOR) */}
      {showDisclaimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white border border-taupe-light p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-clay" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-graphite">
                Aviso importante
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-graphite-muted">
              Esta rotina é apenas uma{" "}
              <strong className="text-graphite">sugestão</strong> baseada nas
              suas respostas e{" "}
              <strong className="text-graphite">
                não exclui nem substitui uma consulta com dermatologista
              </strong>
              . É necessário consultar um profissional para diagnóstico e
              tratamento adequados à sua pele.
            </p>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleConfirmDisclaimer}
                className="w-full sm:w-auto rounded-full bg-sage hover:bg-sage-hover px-8 py-3 text-sm font-semibold text-white transition"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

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

          {/* ETAPA FINAL: PERSONALIZAÇÃO COM NOME + CUPOM */}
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
                  Personalizamos o seu protocolo e liberamos um{" "}
                  <strong className="text-graphite">cupom de 10% OFF</strong>{" "}
                  para sua primeira rotina completa.
                </p>
              </div>

              <form onSubmit={handleFinishCapture} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                    Seu primeiro nome
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-graphite-muted absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Ex: Mariana"
                      className="w-full bg-cream border border-taupe-light rounded-xl pl-11 pr-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                    Seu melhor e-mail ou WhatsApp (para desbloquear 10% OFF)
                  </label>
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="seuemail@exemplo.com ou (11) 99999-9999"
                    className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="w-full sm:flex-1 bg-sage hover:bg-sage-hover text-white font-semibold py-3.5 px-6 rounded-full text-sm flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    Ver minha rotina personalizada <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleFinishCapture()}
                    className="text-xs font-semibold text-graphite-muted hover:text-graphite underline py-2"
                  >
                    Pular e ver resultado
                  </button>
                </div>
              </form>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setStepIndex((prev) => prev - 1)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-graphite transition"
                >
                  <ArrowLeft className="w-4 h-4" /> Voltar
                </button>
              </div>
            </div>
          )}

          {/* TELA DE RESULTADO */}
          {completed && (
            <div className="space-y-8">
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 bg-sage/10 text-sage text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                    <CheckCircle2 className="w-4 h-4" /> Curadoria {answers.niche}
                  </span>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-clay transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Refazer diagnóstico
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
                    Sua prescrição passo a passo está pronta
                  </h2>
                  <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
                    Selecionamos uma combinação sinérgica de fórmulas originais
                    importadas que atuam juntas para entregar resultado real sem
                    sobrecarregar sua rotina.
                  </p>
                </div>

                {curatedResult.warnings.length > 0 && (
                  <div className="space-y-2">
                    {curatedResult.warnings.map((warning, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 text-xs sm:text-sm leading-relaxed"
                      >
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{warning}</span>
                      </div>
                    ))}
                  </div>
                )}

                {couponUnlocked && (
                  <div className="bg-rose-soft/70 border border-clay/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-clay flex items-center gap-1.5">
                        <Gift className="w-4 h-4" /> Cupom Desbloqueado!
                      </p>
                      <p className="text-xs sm:text-sm text-graphite">
                        Use o código <strong>ROTINA10</strong> no checkout e
                        ganhe 10% de desconto na sua rotina.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={copyCoupon}
                      className="inline-flex items-center justify-center gap-2 bg-white border border-taupe text-graphite font-bold text-xs px-4 py-2.5 rounded-xl shrink-0 hover:bg-cream transition"
                    >
                      {copiedCoupon ? (
                        <>
                          <Check className="w-4 h-4 text-sage" /> ROTINA10 copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-clay" /> Copiar ROTINA10
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* CTA Comprar Rotina Completa em 1 Clique */}
                {prescribedRoutine.length > 0 && (
                  <div className="bg-cream border border-taupe-light rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-graphite-muted">
                        Rotina Completa ({prescribedRoutine.length} itens)
                      </p>
                      <p className="text-2xl font-bold text-sage">
                        R$ {totalPixBundle.toFixed(2).replace(".", ",")}{" "}
                        <span className="text-xs font-normal text-graphite-muted">
                          no Pix
                        </span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddAllToCart}
                      className="bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      {addedAll
                        ? "Rotina adicionada à sacola!"
                        : "Adicionar rotina completa à sacola"}
                    </button>
                  </div>
                )}
              </div>

              {/* Cards das Etapas da Rotina */}
              <div className="space-y-5">
                {prescribedRoutine.map(({ product, stepLabel, order, reason }) => (
                  <div
                    key={`${product.id}-${product.slug}`}
                    className="bg-white border border-taupe-light rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center shadow-xs"
                  >
                    <Link
                      href={`/produto/${product.slug}`}
                      className="md:col-span-4 aspect-[4/5] w-full h-full bg-white overflow-hidden block"
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </Link>

                    <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
                      <span className="inline-block bg-rose-soft text-clay text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        Passo {order} • {stepLabel}
                      </span>

                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-graphite-muted">
                          {product.brand}
                        </p>
                        <Link href={`/produto/${product.slug}`}>
                          <h3 className="font-serif text-2xl font-semibold text-graphite hover:text-sage transition">
                            {product.name}
                          </h3>
                        </Link>
                      </div>

                      <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed bg-cream/80 p-3.5 rounded-xl border border-taupe-light/60">
                        <strong className="text-graphite">Por que indicamos:</strong>{" "}
                        {reason}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <div>
                          <p className="text-2xl font-bold text-sage">
                            R$ {product.pricePix.toFixed(2).replace(".", ",")}{" "}
                            <span className="text-xs font-normal text-graphite-muted">
                              no Pix
                            </span>
                          </p>
                          <p className="text-xs text-graphite-muted">
                            ou R$ {product.priceCard.toFixed(2).replace(".", ",")}{" "}
                            no cartão
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            addToCart({
                              variantId: product.variants[0].id,
                              productSlug: product.slug,
                              productName: product.name,
                              variantName: product.variants[0].name,
                              pricePix: product.variants[0].pricePix,
                              priceCard: product.variants[0].priceCard,
                              imageUrl: product.imageUrl,
                            })
                          }
                          className="bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full flex items-center gap-2 transition"
                        >
                          <ShoppingBag className="w-4 h-4" /> Adicionar item
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Aviso em destaque no final da rotina */}
              <div className="bg-amber-50/90 border border-amber-300 border-l-4 border-l-amber-500 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Aviso Importante
                  </p>
                  <p className="text-sm sm:text-base font-medium text-amber-950 leading-relaxed">
                    {curatedResult.disclaimer ||
                      "Esta é uma sugestão cosmética da curadoria da loja e não substitui uma consulta com dermatologista (especialmente em casos de melasma persistente, acne moderada/grave, rosácea ou gestação)."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
