"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Heart,
  ArrowRight,
  Truck,
  Award,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import HeroCampaignCarousel from "@/components/HeroCampaignCarousel";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

export default function HomePage() {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const demoSlugs = new Set(DEMO_PRODUCTS.map((p) => p.slug));
          const extraFromDb = data.filter(
            (p: Product) => p?.slug && !demoSlugs.has(p.slug)
          );
          setProducts([...DEMO_PRODUCTS, ...extraFromDb]);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <SiteShell>
      {/* 1. CARROSSEL FULL-WIDTH DE 4 BANNERS (ESTILO KS COSMÉTICOS) */}
      <HeroCampaignCarousel />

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

      {/* 3. UNIVERSOS DA AMEI BEAUTY */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-6">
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

      {/* 4. VITRINE DE NOVIDADES & MAIS DESEJADOS */}
      <section className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-taupe-light pb-5">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.2em] text-clay font-bold">
              Seleção Oficial
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite">
              Novidades & Mais Desejados
            </h2>
          </div>
          <Link
            href="/categoria/todos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage hover:text-sage-hover transition"
          >
            Ver todos <ArrowRight className="w-4 h-4" />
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
                      ou 6x de R$ {(product.priceCard / 6).toFixed(2).replace(".", ",")} sem juros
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
                    <ShoppingBag className="w-4 h-4" /> Comprar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. MANIFESTO DE CONFIANÇA & EXPERIÊNCIA */}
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
