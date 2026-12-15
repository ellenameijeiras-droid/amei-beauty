"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Check, Copy } from "lucide-react";

const COUPONS = [
  { code: "AMEI30", min: "R$ 299", off: "R$ 30" },
  { code: "AMEI50", min: "R$ 599", off: "R$ 50" },
  { code: "AMEI100", min: "R$ 999", off: "R$ 100" },
];

// Tempo individual por slide (em milissegundos):
// Slide 0 (Principal): 3.5s | Slide 1 (Cupons): 8.5s | Slide 2 (K-Beauty): 3.5s | Slide 3 (Quiz): 3.5s
const SLIDE_DURATIONS = [3500, 8500, 3500, 3500];

export default function HeroCampaignCarousel() {
  const [current, setCurrent] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const totalSlides = SLIDE_DURATIONS.length;

  useEffect(() => {
    const duration = SLIDE_DURATIONS[current] ?? 3500;
    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, duration);

    return () => clearTimeout(timer);
  }, [current, copied, totalSlides]);

  const prev = () => setCurrent((c) => (c - 1 + totalSlides) % totalSlides);
  const next = () => setCurrent((c) => (c + 1) % totalSlides);

  const copyCode = (code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopied(code);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section className="relative w-full overflow-hidden bg-cream border-b border-taupe-light select-none">
      {/* Trilho deslizante suave */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {/* SLIDE 1: BANNER PRINCIPAL INSTITUCIONAL (3,5s) */}
        <div className="w-full shrink-0">
          <Link href="/categoria/todos" className="block w-full">
            <img
              src="/images/banner-principal.jpg"
              alt="Amei Beauty - Curadoria Internacional"
              className="w-full max-h-[500px] object-cover block"
            />
          </Link>
        </div>

        {/* SLIDE 2: CUPONS PROGRESSIVOS ATÉ R$ 100 OFF (8,5s) */}
        <div className="w-full shrink-0 bg-gradient-to-r from-[#C87D70] via-[#D89588] to-[#8C9A84] text-white flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-10 sm:py-14 min-h-[340px] sm:min-h-[420px] grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-5 text-center lg:text-left space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" /> Benefício Exclusivo
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-none">
                Cupons Exclusivos
              </h2>
              <p className="text-sm text-white/95 pt-1">
                Válido para todo o site • Clique no código para copiar e aplicar no carrinho
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col items-center justify-center text-center">
              <span className="text-sm font-bold uppercase tracking-wider">Ganhe até</span>
              <div className="mt-1 rounded-2xl bg-white/20 border border-white/30 px-6 py-3">
                <span className="text-4xl sm:text-5xl font-black">R$100</span>
              </div>
              <span className="text-xs mt-1 text-white/90">de desconto direto</span>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center gap-2.5">
              {COUPONS.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => copyCode(c.code)}
                  className="w-full max-w-[290px] flex items-center justify-between rounded-full bg-white px-4 py-2 text-[#2A2625] shadow-md hover:scale-[1.02] transition cursor-pointer"
                >
                  <span className="font-black text-sm tracking-wider text-[#B86F63]">
                    {copied === c.code ? "COPIADO!" : c.code}
                  </span>
                  <span className="text-xs font-semibold">
                    Acima de {c.min} → <strong>{c.off} OFF</strong>
                  </span>
                  {copied === c.code ? (
                    <Check className="w-4 h-4 text-sage shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-graphite-muted shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SLIDE 3: SKINCARE COREANO (K-BEAUTY) (3,5s) */}
        <div className="w-full shrink-0 bg-gradient-to-r from-[#F9F3EF] via-[#F2E4DC] to-[#E6ECE3] flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-10 sm:py-14 min-h-[340px] sm:min-h-[420px] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <span className="inline-block bg-clay text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
                K-Beauty Oficial • Coreia do Sul
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-graphite leading-tight">
                Pele Glass Skin com os virais da Coreia
              </h2>
              <p className="text-sm sm:text-base text-graphite-muted">
                CELIMAX, Dr. Althea e ativos de alta performance em até 6x sem juros ou desconto extra no Pix.
              </p>
              <div className="pt-1">
                <Link
                  href="/categoria/skincare-coreano"
                  className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-sm transition"
                >
                  Explorar Skincare Coreano <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-3 max-w-xs">
              <div className="bg-white/90 p-5 rounded-2xl border border-taupe-light text-center shadow-xs">
                <p className="font-serif text-2xl font-bold text-sage">6x</p>
                <p className="text-xs text-graphite-muted mt-1">Sem juros no cartão</p>
              </div>
              <div className="bg-white/90 p-5 rounded-2xl border border-taupe-light text-center shadow-xs">
                <p className="font-serif text-2xl font-bold text-clay">100%</p>
                <p className="text-xs text-graphite-muted mt-1">Lotes originais importados</p>
              </div>
              <div className="col-span-2 bg-white/90 p-4 rounded-2xl border border-taupe-light text-center shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-graphite">
                  Frete Grátis acima de R$ 299
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 4: DIAGNÓSTICO DE ROTINA & PERFUMARIA ÁRABE (3,5s) */}
        <div className="w-full shrink-0 bg-gradient-to-r from-[#2E2A28] via-[#3D3633] to-[#594A44] text-white flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-14 py-10 sm:py-14 min-h-[340px] sm:min-h-[420px] flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <span className="inline-block bg-white/15 text-rose-soft text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
                Consultoria Personalizada
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
                Não sabe qual ativo escolher para sua pele?
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                Responda 4 perguntas rápidas e descubra o protocolo ideal de skincare e fragrâncias para você.
              </p>
              <div className="pt-1 flex flex-wrap justify-center md:justify-start gap-3">
                <Link
                  href="/quiz"
                  className="inline-flex items-center gap-2 bg-clay hover:opacity-95 text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-sm transition"
                >
                  Fazer Quiz Gratuito <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/categoria/perfumes-arabes"
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition"
                >
                  Perfumes Árabes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SETAS LATERAIS */}
      <button
        type="button"
        onClick={prev}
        aria-label="Banner anterior"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 sm:p-3 rounded-full border border-taupe-light shadow-md transition z-10 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Próximo banner"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 sm:p-3 rounded-full border border-taupe-light shadow-md transition z-10 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* INDICADORES INFERIORES */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/85 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-taupe-light shadow-xs z-10">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Ir para banner ${i + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              current === i ? "w-7 bg-sage" : "w-2 bg-taupe"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
