"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  Check,
} from "lucide-react";
import { Product } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

interface ProductPromoBannersProps {
  products: Product[];
}

export default function ProductPromoBanners({ products }: ProductPromoBannersProps) {
  const { addToCart } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const items = products.slice(0, 6);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [items.length, isPaused]);

  if (items.length === 0) return null;

  const current = items[activeIndex] || items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const discountPercent =
    current.originalPrice && current.originalPrice > current.pricePix
      ? Math.round(((current.originalPrice - current.pricePix) / current.originalPrice) * 100)
      : null;

  return (
    <section
      className="max-w-7xl mx-auto px-4 pt-10 pb-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Cabeçalho e Seletor Rápido por Produto */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">
            <Sparkles className="w-3.5 h-3.5" /> Destaques em Campanha
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
            Banners Interativos • Fórmulas Selecionadas
          </h2>
        </div>

        {/* Pílulas clicáveis para alternar o banner */}
        <div className="flex flex-wrap items-center gap-2">
          {items.map((prod, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  active
                    ? "bg-sage text-white border-sage shadow-xs"
                    : "bg-surface text-graphite-muted border-taupe-light hover:border-clay/50 hover:text-graphite"
                }`}
              >
                {prod.brand} • {prod.name.split(" - ")[0].slice(0, 22)}
                {prod.name.split(" - ")[0].length > 22 ? "..." : ""}
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner Principal Interativo do Produto */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FBF7F4] via-[#F5EAE4] to-[#E9EFE6] border border-taupe-light shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[360px] sm:min-h-[400px]">
          {/* Lado Esquerdo: Informações, Benefícios e Preço */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-5 order-2 lg:order-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-graphite text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {current.brand}
              </span>
              <span className="bg-white/90 text-clay border border-clay/30 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {current.originCountry}
              </span>
              {discountPercent && (
                <span className="bg-sage text-white text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                  -{discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Link href={`/produto/${current.slug}`}>
                <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-graphite hover:text-sage transition leading-tight">
                  {current.name}
                </h3>
              </Link>
              {current.subtitle && (
                <p className="text-sm sm:text-base font-medium text-clay">
                  {current.subtitle}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed max-w-xl">
              {current.shortDescription}
            </p>

            {/* Lista curta de benefícios */}
            {current.benefits && current.benefits.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {current.benefits.slice(0, 2).map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2 text-xs font-medium text-graphite"
                  >
                    <span className="w-4 h-4 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="line-clamp-1">{benefit}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Preço e Botões de Ação */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div>
                {current.originalPrice && (
                  <p className="text-xs text-graphite-muted line-through">
                    De R$ {current.originalPrice.toFixed(2).replace(".", ",")}
                  </p>
                )}
                <p className="text-2xl sm:text-3xl font-extrabold text-sage">
                  R$ {current.pricePix.toFixed(2).replace(".", ",")}{" "}
                  <span className="text-xs font-normal text-graphite-muted">no Pix</span>
                </p>
                <p className="text-[11px] text-graphite-muted">
                  ou 6x de R$ {(current.priceCard / 6).toFixed(2).replace(".", ",")} sem juros
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/produto/${current.slug}`}
                  className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-sm transition"
                >
                  Ver Detalhes <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      variantId: current.variants[0].id,
                      productSlug: current.slug,
                      productName: current.name,
                      variantName: current.variants[0].name,
                      pricePix: current.variants[0].pricePix,
                      priceCard: current.variants[0].priceCard,
                      imageUrl: current.imageUrl,
                    })
                  }
                  className="inline-flex items-center gap-2 bg-white hover:bg-rose-soft/60 border border-taupe text-graphite font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-full transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-clay" /> Comprar
                </button>
              </div>
            </div>
          </div>

          {/* Lado Direito: Vitrine Visual com Galeria Clicável */}
          <div className="lg:col-span-5 relative flex items-center justify-center p-6 sm:p-8 order-1 lg:order-2">
            <Link
              href={`/produto/${current.slug}`}
              className="group relative w-full max-w-[320px] aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-lg border border-white"
            >
              <img
                src={current.imageUrl}
                alt={current.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {current.badge && (
                <span className="absolute top-3 left-3 bg-graphite/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {current.badge}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Setas laterais de navegação */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Banner anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 rounded-full border border-taupe-light shadow-sm transition z-10 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo banner"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 rounded-full border border-taupe-light shadow-sm transition z-10 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
