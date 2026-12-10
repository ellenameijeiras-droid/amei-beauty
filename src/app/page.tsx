"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Heart,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

export default function HomePage() {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [currentSlide, setCurrentSlide] = useState(0);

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

  // Total de slides: 1 (Banner Principal) + produtos em destaque (até 5)
  const featuredProducts = products.slice(0, 5);
  const totalSlides = 1 + featuredProducts.length;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % totalSlides);

  return (
    <SiteShell>
      {/* Banner Rotativo Oficial (Banner Principal sem cortes + Produtos) */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <div className="relative overflow-hidden rounded-3xl border border-taupe-light shadow-sm bg-surface">
          {currentSlide === 0 ? (
            <Link href="/categoria/todos" className="block">
              <img
                src="/images/banner-principal.jpg"
                alt="Amei Beauty - Cuidado, inovação e beleza em um só lugar"
                className="w-full h-auto block"
              />
            </Link>
          ) : (
            (() => {
              const item = featuredProducts[currentSlide - 1];
              if (!item) return null;
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-gradient-to-r from-cream via-surface to-rose-soft/60 px-6 sm:px-14 py-10 sm:py-14 min-h-[340px] sm:min-h-[440px] gap-8">
                  <div className="space-y-4 text-left">
                    <span className="inline-flex items-center gap-1.5 bg-rose-soft text-graphite text-xs font-semibold px-3 py-1 rounded-full">
                      <ShieldCheck className="w-4 h-4 text-sage" /> Destaque •{" "}
                      {item.originCountry}
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-clay">
                      {item.brand} • {item.categoryLabel}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-graphite leading-tight">
                      {item.name}
                    </h2>
                    <p className="text-sm text-graphite-muted max-w-md line-clamp-2">
                      {item.subtitle}
                    </p>
                    <div className="pt-1">
                      <span className="text-2xl sm:text-3xl font-bold text-sage">
                        R$ {item.pricePix.toFixed(2).replace(".", ",")}
                      </span>{" "}
                      <span className="text-xs text-graphite-muted">no Pix</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/produto/${item.slug}`}
                        className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-sm px-6 py-3 rounded-full transition"
                      >
                        Ver produto <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() =>
                          addToCart({
                            variantId: item.variants[0].id,
                            productSlug: item.slug,
                            productName: item.name,
                            variantName: item.variants[0].name,
                            pricePix: item.variants[0].pricePix,
                            priceCard: item.variants[0].priceCard,
                            imageUrl: item.imageUrl,
                          })
                        }
                        className="inline-flex items-center gap-2 bg-surface hover:bg-rose-soft border border-taupe text-graphite font-semibold text-sm px-5 py-3 rounded-full transition"
                      >
                        <ShoppingBag className="w-4 h-4 text-clay" /> Comprar agora
                      </button>
                    </div>
                  </div>

                  <Link
                    href={`/produto/${item.slug}`}
                    className="flex items-center justify-center h-60 sm:h-80"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                </div>
              );
            })()
          )}

          {/* Setas de Navegação */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Banner anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface/85 hover:bg-surface text-graphite p-2 rounded-full border border-taupe-light shadow transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próximo banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface/85 hover:bg-surface text-graphite p-2 rounded-full border border-taupe-light shadow transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicadores (Bolinhas) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-surface/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-taupe-light">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === idx ? "w-6 bg-sage" : "w-2 bg-taupe"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Atalhos Rápidos dos 3 Nichos + Quiz */}
      <section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Skincare Coreano", sub: "K-Beauty original", href: "/categoria/skincare-coreano" },
          { title: "Haircare", sub: "Coreia & Japão (J-Beauty)", href: "/categoria/haircare" },
          { title: "Perfumes Árabes", sub: "Frascos & Decants 5/10ml", href: "/categoria/perfumes-arabes" },
          { title: "Monte sua Rotina", sub: "Quiz personalizado", href: "/quiz" },
        ].map((box) => (
          <Link
            key={box.title}
            href={box.href}
            className="bg-surface hover:bg-rose-soft/60 border border-taupe-light rounded-2xl p-5 flex items-center justify-between transition"
          >
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-semibold">{box.title}</h2>
              <p className="text-xs text-graphite-muted mt-0.5">{box.sub}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-clay shrink-0" />
          </Link>
        ))}
      </section>

      {/* Vitrine de Destaques */}
      <section className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-clay font-semibold">
              Curadoria & Procedência
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Mais desejados da Amei Beauty
            </h2>
          </div>
          <Link href="/categoria/todos" className="text-sm font-semibold text-sage hover:underline">
            Ver todos →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const liked = wishlist.includes(product.slug);
            return (
              <div
                key={product.id}
                className="bg-surface border border-taupe-light rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="relative bg-cream h-64 p-4 flex items-center justify-center">
                    <Link href={`/produto/${product.slug}`} className="w-full h-full flex items-center justify-center">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain rounded-xl"
                      />
                    </Link>
                    <button
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label="Favoritar"
                      className="absolute top-3 right-3 p-2 bg-surface/90 rounded-full border border-taupe-light"
                    >
                      <Heart className={`w-4 h-4 ${liked ? "fill-clay text-clay" : "text-graphite"}`} />
                    </button>
                    <span className="absolute top-3 left-3 bg-rose-soft text-graphite text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-sage" /> Original • {product.originCountry}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-clay">
                      {product.brand} • {product.categoryLabel}
                    </span>
                    <Link href={`/produto/${product.slug}`}>
                      <h3 className="font-semibold text-base hover:text-sage transition line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-graphite-muted line-clamp-2">{product.subtitle}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-taupe-light space-y-3">
                  <div>
                    <p className="text-xl font-bold text-sage">
                      R$ {product.pricePix.toFixed(2).replace(".", ",")}{" "}
                      <span className="text-xs font-normal text-graphite-muted">no Pix</span>
                    </p>
                    <p className="text-xs text-graphite-muted">
                      ou R$ {product.priceCard.toFixed(2).replace(".", ",")} no cartão
                    </p>
                  </div>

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
                    className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-2.5 rounded-full text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                  >
                    <ShoppingBag className="w-4 h-4" /> Adicionar à sacola
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Banner Quiz & Afiliados */}
      <section className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-rose-soft border border-taupe-light rounded-3xl p-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-clay">Consultoria Gratuita</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
            Não sabe por onde começar? Monte sua rotina em 1 minuto.
          </h3>
          <p className="text-sm text-graphite-muted">
            Responda 5 perguntas rápidas sobre sua pele, cabelo ou estilo de perfume e receba sua seleção personalizada.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-sage text-white font-semibold text-sm px-6 py-3 rounded-full"
          >
            <Sparkles className="w-4 h-4" /> Começar Quiz Agora
          </Link>
        </div>

        <div className="bg-surface border border-taupe-light rounded-3xl p-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-sage">Programa de Afiliados</span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
            Indique seus favoritos e ganhe comissão em cada venda.
          </h3>
          <p className="text-sm text-graphite-muted">
            Janela de atribuição de 180 dias renovável a cada compra, saque via Pix e bônus de rede em 2 níveis.
          </p>
          <Link
            href="/painel"
            className="inline-flex items-center gap-2 bg-clay text-white font-semibold text-sm px-6 py-3 rounded-full"
          >
            Acessar Meu Painel de Afiliada →
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
