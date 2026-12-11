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
      {/* Banner Rotativo */}
      <section className="max-w-5xl mx-auto px-4 pt-5">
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
                <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-gradient-to-r from-cream via-surface to-rose-soft/60 px-6 sm:px-12 py-8 sm:py-10 min-h-[300px] sm:min-h-[380px] gap-6">
                  <div className="space-y-3 text-left">
                    <span className="inline-flex items-center gap-1.5 bg-rose-soft text-graphite text-xs font-semibold px-3 py-1 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-sage" /> Destaque •{" "}
                      {item.originCountry}
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-clay">
                      {item.brand} • {item.categoryLabel}
                    </p>
                    <h2 className="font-serif text-xl sm:text-3xl font-semibold text-graphite leading-tight">
                      {item.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-graphite-muted max-w-md line-clamp-2">
                      {item.subtitle}
                    </p>
                    <div className="pt-0.5">
                      <span className="text-xl sm:text-2xl font-bold text-sage">
                        R$ {item.pricePix.toFixed(2).replace(".", ",")}
                      </span>{" "}
                      <span className="text-xs text-graphite-muted">no Pix</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <Link
                        href={`/produto/${item.slug}`}
                        className="inline-flex items-center gap-1.5 bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition"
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
                        className="inline-flex items-center gap-1.5 bg-surface hover:bg-rose-soft border border-taupe text-graphite font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full transition"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-clay" /> Comprar agora
                      </button>
                    </div>
                  </div>

                  <Link
                    href={`/produto/${item.slug}`}
                    className="flex items-center justify-center h-56 sm:h-72 overflow-hidden rounded-2xl bg-white"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                </div>
              );
            })()
          )}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Banner anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface/85 hover:bg-surface text-graphite p-2 rounded-full border border-taupe-light shadow transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próximo banner"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface/85 hover:bg-surface text-graphite p-2 rounded-full border border-taupe-light shadow transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-surface/80 backdrop-blur-sm px-3 py-1 rounded-full border border-taupe-light">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  currentSlide === idx ? "w-5 bg-sage" : "w-1.5 bg-taupe"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Atalhos Rápidos dos 3 Nichos + Quiz */}
      <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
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

      {/* Vitrine Editorial de Destaques */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {products.map((product) => {
            const liked = wishlist.includes(product.slug);
            const secondImage = product.images && product.images.length > 1 ? product.images[1] : null;
            return (
              <div
                key={product.id}
                className="group bg-surface border border-taupe-light rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-taupe transition-all duration-300"
              >
                <div>
                  {/* Imagem Grande Editorial 4:5 Full-Bleed */}
                  <div className="relative aspect-[4/5] w-full bg-white overflow-hidden">
                    <Link href={`/produto/${product.slug}`} className="block w-full h-full">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          secondImage ? "group-hover:opacity-0" : "group-hover:scale-105"
                        }`}
                      />
                      {secondImage && (
                        <img
                          src={secondImage}
                          alt={`${product.name} - detalhe`}
                          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                      )}
                    </Link>

                    <button
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label="Favoritar"
                      className="absolute top-3.5 right-3.5 p-2.5 bg-white/90 backdrop-blur-sm hover:bg-white rounded-full shadow-sm transition z-10"
                    >
                      <Heart className={`w-4 h-4 ${liked ? "fill-clay text-clay" : "text-graphite"}`} />
                    </button>

                    <span className="absolute top-3.5 left-3.5 bg-white/90 backdrop-blur-sm text-graphite text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm flex items-center gap-1 z-10">
                      <ShieldCheck className="w-3.5 h-3.5 text-sage" /> {product.originCountry}
                    </span>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-clay">
                      {product.brand} • {product.categoryLabel}
                    </span>
                    <Link href={`/produto/${product.slug}`}>
                      <h3 className="font-serif font-semibold text-lg text-graphite group-hover:text-sage transition line-clamp-2 leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-graphite-muted line-clamp-2">{product.subtitle}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-taupe-light/70 space-y-3">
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
                    className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3 rounded-full text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition"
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
