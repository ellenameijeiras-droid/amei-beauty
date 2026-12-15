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
  Truck,
  Award,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import CouponBanner from "@/components/CouponBanner";
import ProductPromoBanners from "@/components/ProductPromoBanners";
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

  const featuredProducts = products.slice(0, 4);
  const totalSlides = 1 + featuredProducts.length;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % totalSlides);

  return (
    <SiteShell>
      {/* 1. BANNER INTERATIVO DE CUPONS NO TOPO (LOGO ABAIXO DO MENU) */}
      <CouponBanner />

      {/* 2. FAIXA INSTITUCIONAL DE AUTORIDADE & SEGURANÇA */}
      <section className="w-full bg-surface border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-sage" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">100% Originais</p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Lotes importados com procedência
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-clay" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">Curadoria Global</p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Coreia, Japão & Alta Perfumaria Árabe
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-sage" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">Envio Seguro & Rastreado</p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Embalagem protegida para todo o Brasil
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-clay" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">Consultoria Especializada</p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Protocolos sob medida para você
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BANNERS INTERATIVOS DOS PRODUTOS */}
      <ProductPromoBanners products={products} />

      {/* 4. HERO BANNER INSTITUCIONAL & CARROSSEL DE DESTAQUES */}
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-2">
        <div className="w-full relative overflow-hidden rounded-3xl bg-cream border border-taupe-light shadow-sm">
          {currentSlide === 0 ? (
            <div className="relative w-full">
              <Link href="/categoria/todos" className="block w-full">
                <img
                  src="/images/banner-principal.jpg"
                  alt="Amei Beauty - Curadoria Internacional de Beleza"
                  className="w-full max-h-[480px] object-cover block"
                />
              </Link>
            </div>
          ) : (
            (() => {
              const item = featuredProducts[currentSlide - 1];
              if (!item) return null;
              return (
                <div className="w-full bg-gradient-to-r from-cream via-surface to-rose-soft/50">
                  <div className="px-6 sm:px-12 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-2 items-center gap-8 min-h-[380px]">
                    <div className="space-y-4 text-left">
                      <div className="inline-flex items-center gap-2 bg-white/90 border border-taupe-light text-graphite text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-xs">
                        <ShieldCheck className="w-4 h-4 text-sage" />
                        <span>Procedência Garantida • {item.originCountry}</span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay">
                          {item.brand} — {item.categoryLabel}
                        </p>
                        <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-graphite leading-[1.12]">
                          {item.name}
                        </h2>
                      </div>

                      <p className="text-sm text-graphite-muted max-w-lg leading-relaxed">
                        {item.subtitle}
                      </p>

                      <div className="flex items-baseline gap-3 pt-1">
                        <span className="text-2xl sm:text-3xl font-bold text-sage">
                          R$ {item.pricePix.toFixed(2).replace(".", ",")}
                        </span>
                        <span className="text-xs sm:text-sm text-graphite-muted">
                          à vista no Pix ou R$ {item.priceCard.toFixed(2).replace(".", ",")} no cartão
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                          href={`/produto/${item.slug}`}
                          className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm transition"
                        >
                          Conhecer produto <ArrowRight className="w-4 h-4" />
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
                          className="inline-flex items-center gap-2 bg-white hover:bg-rose-soft/60 border border-taupe text-graphite font-semibold text-sm px-5 py-3 rounded-full transition"
                        >
                          <ShoppingBag className="w-4 h-4 text-clay" /> Adicionar à sacola
                        </button>
                      </div>
                    </div>

                    <Link
                      href={`/produto/${item.slug}`}
                      className="flex items-center justify-center"
                    >
                      <div className="w-full max-w-xs aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-md border border-taupe-light/60">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })()
          )}

          {/* Controles do Carrossel */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide anterior"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 rounded-full border border-taupe-light shadow-md transition z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próximo slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-graphite p-2.5 rounded-full border border-taupe-light shadow-md transition z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-white/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-taupe-light shadow-xs z-10">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  currentSlide === idx ? "w-7 bg-sage" : "w-1.5 bg-taupe"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. UNIVERSOS DA AMEI BEAUTY */}
      <section className="max-w-7xl mx-auto px-4 pt-10 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { tag: "K-BEAUTY", title: "Skincare Coreano", sub: "Fórmulas virais & alta tecnologia", href: "/categoria/skincare-coreano" },
            { tag: "J-BEAUTY & K-HAIR", title: "Haircare", sub: "Tratamentos capilares intensivos", href: "/categoria/haircare" },
            { tag: "ORIENTE MÉDIO", title: "Perfumes Árabes", sub: "Frascos originais & Decants 5/10ml", href: "/categoria/perfumes-arabes" },
            { tag: "DIAGNÓSTICO", title: "Monte sua Rotina", sub: "Quiz personalizado em 1 minuto", href: "/quiz" },
          ].map((box) => (
            <Link
              key={box.title}
              href={box.href}
              className="group bg-surface hover:bg-rose-soft/40 border border-taupe-light hover:border-clay/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                  {box.tag}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-graphite group-hover:text-sage transition">
                  {box.title}
                </h2>
                <p className="text-xs text-graphite-muted">{box.sub}</p>
              </div>
              <div className="pt-4 flex items-center gap-1.5 text-xs font-semibold text-sage">
                <span>Explorar</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. VITRINE EDITORIAL MINIMALISTA */}
      <section className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-taupe-light pb-5">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] text-clay font-bold">
              Seleção Oficial
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite">
              Mais desejados da Amei Beauty
            </h2>
          </div>
          <Link
            href="/categoria/todos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage hover:text-sage-hover transition"
          >
            Ver catálogo completo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => {
            const liked = wishlist.includes(product.slug);
            const secondImage =
              product.images && product.images.length > 1 ? product.images[1] : null;
            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-surface rounded-2xl border border-taupe-light/80 overflow-hidden hover:shadow-xl hover:border-taupe transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[4/5] w-full bg-white overflow-hidden">
                    <Link href={`/produto/${product.slug}`} className="block w-full h-full">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-all duration-700 ${
                          secondImage ? "group-hover:opacity-0" : "group-hover:scale-105"
                        }`}
                      />
                      {secondImage && (
                        <img
                          src={secondImage}
                          alt={`${product.name} - textura`}
                          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                      )}
                    </Link>

                    <button
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label="Favoritar"
                      className="absolute top-3 right-3 p-2.5 bg-white/90 backdrop-blur-md hover:bg-white rounded-full shadow-xs transition z-10"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          liked ? "fill-clay text-clay" : "text-graphite"
                        }`}
                      />
                    </button>

                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-graphite/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 pb-3 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-clay">
                      {product.brand}
                    </p>
                    <Link href={`/produto/${product.slug}`}>
                      <h3 className="font-serif font-semibold text-lg text-graphite group-hover:text-sage transition line-clamp-2 leading-snug">
                        {product.name}
                      </h3>
                    </Link>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 space-y-3.5">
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
                    className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3 rounded-full text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                  >
                    <ShoppingBag className="w-4 h-4" /> Adicionar à sacola
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. MANIFESTO DE CONFIANÇA & EXPERIÊNCIA */}
      <section className="w-full bg-surface border-y border-taupe-light my-8">
        <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-clay">
              Padrão Amei Beauty
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite leading-tight">
              Beleza internacional com rigor de procedência e curadoria clínica.
            </h2>
            <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
              Cada fórmula disponível na Amei Beauty passa por seleção criteriosa junto a
              fornecedores oficiais da Coreia do Sul, Japão e Oriente Médio. Garantimos
              autenticidade integral, armazenamento controlado e envio imediato para sua
              rotina de autocuidado.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Produtos lacrados e rastreáveis",
                "Ativos de alta performance comprovada",
                "Decants fracionados com higiene rigorosa",
                "Suporte pós-compra especializado",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-graphite">
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="bg-rose-soft/70 border border-taupe-light rounded-3xl p-7 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-clay">
                Consultoria Gratuita
              </span>
              <h3 className="font-serif text-2xl font-semibold text-graphite">
                Monte sua rotina em 1 minuto
              </h3>
              <p className="text-xs sm:text-sm text-graphite-muted">
                Descubra os ativos ideais para sua pele, cabelo ou assinatura olfativa.
              </p>
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition"
              >
                <Sparkles className="w-4 h-4" /> Iniciar Diagnóstico
              </Link>
            </div>

            <div className="bg-cream border border-taupe-light rounded-3xl p-7 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sage">
                Parceria Oficial
              </span>
              <h3 className="font-serif text-2xl font-semibold text-graphite">
                Programa de Afiliados Amei
              </h3>
              <p className="text-xs sm:text-sm text-graphite-muted">
                Comissões recorrentes por 180 dias, bônus em 2 níveis e saque instantâneo via Pix.
              </p>
              <Link
                href="/painel"
                className="inline-flex items-center gap-2 bg-clay text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition"
              >
                Acessar Painel de Afiliada <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
