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
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

type FocusArea = "Skincare Coreano" | "Haircare" | "Perfumes Árabes";

interface QuizAnswers {
  focus?: FocusArea;
  concern?: string;
  experience?: string;
  preference?: string;
}

const QUESTIONS = [
  {
    id: "focus",
    step: "Passo 1 de 4",
    title: "Qual universo você deseja transformar hoje?",
    subtitle:
      "Nossa curadoria vai selecionar os ativos e fórmulas ideais para o seu objetivo.",
    options: [
      {
        value: "Skincare Coreano",
        label: "Skincare Coreano (K-Beauty)",
        desc: "Firmeza, efeito glass skin, viço imediato e uniformização da pele.",
      },
      {
        value: "Haircare",
        label: "Haircare (Coreia & Japão)",
        desc: "Reconstrução profunda, brilho espelhado e saúde do couro cabeludo.",
      },
      {
        value: "Perfumes Árabes",
        label: "Perfumes Árabes",
        desc: "Assinatura olfativa marcante, fixação intensa e sofisticação.",
      },
    ],
  },
  {
    id: "concern",
    step: "Passo 2 de 4",
    title: "Qual é a sua principal prioridade no momento?",
    subtitle: "Escolha o resultado que mais faz sentido para a sua rotina atual.",
    options: [
      {
        value: "firmeza-lifting",
        label: "Firmeza, efeito lifting e preenchimento",
        desc: "Peptídeos, PDRN e colágeno para revitalização visível.",
      },
      {
        value: "luminosidade",
        label: "Luminosidade, uniformização e viço",
        desc: "Ativos iluminadores e hidratação profunda em camadas.",
      },
      {
        value: "reparacao-intensiva",
        label: "Reparação intensiva e proteção",
        desc: "Recuperação acelerada de danos e fortalecimento da barreira.",
      },
      {
        value: "assinatura-marcante",
        label: "Presença elegante e longa duração",
        desc: "Notas envolventes que deixam rastro sofisticado o dia todo.",
      },
    ],
  },
  {
    id: "experience",
    step: "Passo 3 de 4",
    title: "Como é a sua rotina de cuidados hoje?",
    subtitle: "Adaptamos a complexidade do protocolo ao seu tempo disponível.",
    options: [
      {
        value: "pratica",
        label: "Prática e objetiva (1 a 2 passos)",
        desc: "Prefiro produtos multifuncionais de alto impacto imediato.",
      },
      {
        value: "completa",
        label: "Ritual completo de autocuidado",
        desc: "Gosto de combinar tratamentos e potencializar cada etapa.",
      },
      {
        value: "descoberta",
        label: "Quero testar os mais desejados",
        desc: "Busco os best-sellers consagrados internacionalmente.",
      },
    ],
  },
  {
    id: "preference",
    step: "Passo 4 de 4",
    title: "Qual formato você prefere para começar?",
    subtitle: "Você pode escolher entre unidades avulsas ou combos econômicos.",
    options: [
      {
        value: "unitario",
        label: "Produto individual para experimentar",
        desc: "Ideal para conhecer a textura e a performance na primeira aplicação.",
      },
      {
        value: "kit",
        label: "Kits e caixas completas de tratamento",
        desc: "Melhor custo-benefício para resultados contínuos.",
      },
    ],
  },
] as const;

export default function QuizPage() {
  const { addToCart } = useStore();
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [completed, setCompleted] = useState(false);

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

  const currentQuestion = QUESTIONS[stepIndex];
  const progress = completed
    ? 100
    : Math.round(((stepIndex + 1) / QUESTIONS.length) * 100);

  const handleSelectOption = (value: string) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);

    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
    setCompleted(false);
  };

  // Seleciona os produtos mais alinhados com as respostas
  const recommendedProducts = useMemo(() => {
    const focus = answers.focus || "Skincare Coreano";
    let matched = products.filter(
      (p) =>
        p.category === focus ||
        (answers.preference === "kit" && p.category === "Kits e Combos")
    );

    if (matched.length === 0) {
      matched = products.slice(0, 4);
    }

    return matched.slice(0, 4);
  }, [products, answers]);

  const diagnosticSummary = useMemo(() => {
    const focus = answers.focus || "Skincare Coreano";
    if (focus === "Haircare") {
      return {
        badge: "Protocolo Capilar K-Hair & J-Beauty",
        headline: "Reconstrução Profunda & Brilho Espelhado",
        advice:
          "Selecionamos fórmulas concentradas com ativos coreanos e japoneses que restauram a fibra capilar desde a raiz até as pontas sem pesar.",
      };
    }
    if (focus === "Perfumes Árabes") {
      return {
        badge: "Consultoria Olfativa Oriental",
        headline: "Assinatura Sofisticada de Alta Fixação",
        advice:
          "Fragrâncias orientais de projeção elegante, disponíveis em frascos lacrados e decants para você descobrir sua assinatura pessoal.",
      };
    }
    return {
      badge: "Protocolo K-Beauty Personalizado",
      headline: "Firmeza Celular & Efeito Glass Skin",
      advice:
        "Combinação de peptídeos bioativos, colágeno e ativos iluminadores coreanos para devolver densidade, viço e uniformidade à pele.",
    };
  }, [answers.focus]);

  return (
    <SiteShell>
      <section className="min-h-[75vh] bg-gradient-to-b from-cream via-surface to-surface py-10 sm:py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Topo Institucional */}
          <div className="text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 bg-rose-soft text-graphite text-xs font-bold uppercase tracking-[0.18em] px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-clay" /> Consultoria Digital Amei Beauty
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite">
              Monte sua Rotina Ideal
            </h1>
          </div>

          {/* Barra de Progresso */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-graphite-muted">
              <span>
                {completed ? "Diagnóstico concluído" : currentQuestion.step}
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

          {/* Etapas das Perguntas */}
          {!completed ? (
            <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
                  {currentQuestion.title}
                </h2>
                <p className="text-sm text-graphite-muted">
                  {currentQuestion.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {currentQuestion.options.map((opt) => {
                  const isSelected =
                    answers[currentQuestion.id as keyof QuizAnswers] ===
                    opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 group ${
                        isSelected
                          ? "border-sage bg-rose-soft/30"
                          : "border-taupe-light hover:border-sage bg-surface/50 hover:bg-white"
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
                    <ArrowLeft className="w-4 h-4" /> Voltar para pergunta anterior
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Resultado & Prescrição Personalizada */
            <div className="space-y-8">
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-10 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 bg-sage/10 text-sage text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                    <CheckCircle2 className="w-4 h-4" /> {diagnosticSummary.badge}
                  </span>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-clay transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Refazer teste
                  </button>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
                  {diagnosticSummary.headline}
                </h2>
                <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
                  {diagnosticSummary.advice}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs text-graphite-muted">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
                  <span>
                    Todos os itens abaixo possuem autenticidade garantida e
                    envio imediato.
                  </span>
                </div>
              </div>

              {/* Produtos Recomendados */}
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-graphite">
                  Sua seleção recomendada
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {recommendedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="bg-white border border-taupe-light rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition"
                    >
                      <div>
                        <Link
                          href={`/produto/${product.slug}`}
                          className="block aspect-[4/5] w-full bg-white overflow-hidden"
                        >
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover hover:scale-105 transition duration-500"
                          />
                        </Link>
                        <div className="p-5 pb-2 space-y-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-clay">
                            {product.brand}
                          </p>
                          <Link href={`/produto/${product.slug}`}>
                            <h4 className="font-serif text-lg font-semibold text-graphite hover:text-sage transition line-clamp-2">
                              {product.name}
                            </h4>
                          </Link>
                        </div>
                      </div>

                      <div className="p-5 pt-3 space-y-3">
                        <p className="text-xl font-bold text-sage">
                          R$ {product.pricePix.toFixed(2).replace(".", ",")}{" "}
                          <span className="text-xs font-normal text-graphite-muted">
                            no Pix
                          </span>
                        </p>

                        <button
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
                          className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3 rounded-full text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                        >
                          <ShoppingBag className="w-4 h-4" /> Adicionar à sacola
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
