"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, ShoppingBag, Heart, ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

export default function HomePage() {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [products, setProducts] = useState(DEMO_PRODUCTS);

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

  return (
    <SiteShell>
      {/* Banner Principal Oficial da Amei Beauty */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <Link href="/categoria/todos" className="block overflow-hidden rounded-3xl border border-taupe-light shadow-sm">
          <img
            src="/images/banner-principal.jpg"
            alt="Amei Beauty - Cuidado, inovação e beleza em um só lugar"
            className="w-full max-h-[540px] object-cover"
          />
        </Link>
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