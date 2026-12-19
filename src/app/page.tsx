"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const router = useRouter();
  const liked = wishlist.includes(product.slug);
  const secondImage =
    product.images && product.images.length > 1 ? product.images[1] : null;

  return (
    <div className="group flex flex-col justify-between bg-transparent sm:bg-surface rounded-xl sm:rounded-2xl border-0 sm:border sm:border-taupe-light/80 overflow-hidden sm:hover:shadow-xl sm:hover:border-taupe transition-all duration-300">
      <div>
        <div className="relative aspect-square sm:aspect-[4/5] w-full bg-white overflow-hidden rounded-xl sm:rounded-none">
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
            className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2.5 bg-white/90 backdrop-blur-md hover:bg-white rounded-full shadow-xs transition z-10"
          >
            <Heart
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                liked ? "fill-clay text-clay" : "text-graphite"
              }`}
            />
          </button>

          {product.badge && (
            <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-graphite/85 backdrop-blur-md text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 sm:px-3 sm:py-1 rounded-full z-10 max-w-[70%] truncate">
              {product.badge}
            </span>
          )}
        </div>

        <div className="px-1 pt-2.5 pb-1 sm:p-5 sm:pb-3 space-y-1 sm:space-y-1.5 text-center sm:text-left">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-clay truncate">
            {product.brand}
          </p>
          <Link href={`/produto/${product.slug}`}>
            <h3 className="font-serif font-semibold text-xs sm:text-lg text-graphite group-hover:text-sage transition line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>
      </div>

      <div className="px-1 pb-1 pt-1 sm:px-5 sm:pb-5 sm:pt-2 space-y-2 sm:space-y-3.5 text-center sm:text-left">
        <div>
          <p className="text-sm sm:text-xl font-bold text-sage leading-tight">
            R$ {product.pricePix.toFixed(2).replace(".", ",")}{" "}
            <span className="text-[10px] sm:text-xs font-normal text-graphite-muted">
              no Pix
            </span>
          </p>
          <p className="text-[10px] sm:text-xs text-graphite-muted">
            ou 3x de R$ {(product.priceCard / 3).toFixed(2).replace(".", ",")} sem juros
          </p>
        </div>

        <button
          onClick={() => {
            addToCart({
              variantId: product.variants[0].id,
              productSlug: product.slug,
              productName: product.name,
              variantName: product.variants[0].name,
              pricePix: product.variants[0].pricePix,
              priceCard: product.variants[0].priceCard,
              imageUrl: product.imageUrl,
            });
            router.push("/checkout");
          }}
          className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-2 sm:py-3 rounded-full text-[11px] sm:text-sm uppercase sm:normal-case tracking-wide sm:tracking-normal flex items-center justify-center gap-1.5 sm:gap-2 transition"
        >
          <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> Comprar
        </button>
      </div>
    </div>
  );
}

function ProductSection({
  tag,
  title,
  href,
  items,
}: {
  tag: string;
  title: string;
  href: string;
  items: Product[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 sm:py-10 space-y-5 sm:space-y-8">
      <div className="flex items-end justify-between gap-3 border-b border-taupe-light pb-3 sm:pb-5">
        <div className="space-y-0.5 sm:space-y-1">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-clay font-bold">
            {tag}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-graphite leading-tight">
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sage hover:text-sage-hover transition whitespace-nowrap shrink-0"
        >
          Ver todos <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </Link>
      </div>

      {/* 2 colunas compactas no celular (igual ao Ver Todos); 4 colunas no computador */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-10">
        {items.map((product, index) => (
          <ProductCard key={`${product.slug}-${index}`} product={product} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const {
    featuredProducts,
    skincareProducts,
    haircareProducts,
    perfumesProducts,
    kitsProducts,
  } = useMemo(() => {
    const bySlugOrLabel = (p: Product, target: string) => {
      const cat = normalizeText(p.category || "");
      const label = normalizeText(p.categoryLabel || "");
      return cat === target || label === target;
    };

    return {
      featuredProducts: DEMO_PRODUCTS.slice(0, 8),
      skincareProducts: DEMO_PRODUCTS.filter(
        (p) =>
          bySlugOrLabel(p, "skincare-coreano") ||
          bySlugOrLabel(p, "skincare coreano")
      ).slice(0, 8),
      haircareProducts: DEMO_PRODUCTS.filter((p) =>
        bySlugOrLabel(p, "haircare")
      ).slice(0, 8),
      perfumesProducts: DEMO_PRODUCTS.filter(
        (p) =>
          bySlugOrLabel(p, "perfumes-arabes") ||
          bySlugOrLabel(p, "perfumes arabes")
      ).slice(0, 8),
      kitsProducts: DEMO_PRODUCTS.filter((p) => {
        const cat = normalizeText(p.category || "");
        const label = normalizeText(p.categoryLabel || "");
        const name = normalizeText(p.name || "");
        return (
          cat.includes("kit") ||
          cat.includes("combo") ||
          label.includes("kit") ||
          label.includes("combo") ||
          name.includes("kit") ||
          name.includes("combo")
        );
      }).slice(0, 8),
    };
  }, []);

  return (
    <SiteShell>
      {/* 1. CARROSSEL FULL-WIDTH DE 4 BANNERS */}
      <HeroCampaignCarousel />

      {/* 2. FAIXA INSTITUCIONAL DE AUTORIDADE & SEGURANÇA */}
      <section className="w-full bg-surface border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-sage" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">
                100% Originais
              </p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Lotes importados com procedência
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-clay" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">
                Curadoria Global
              </p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Coreia, Japão & Alta Perfumaria Árabe
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-sage" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">
                Envio Seguro & Rastreado
              </p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Embalagem protegida para todo o Brasil
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rose-soft flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-clay" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-graphite">
                Consultoria Especializada
              </p>
              <p className="text-[11px] sm:text-xs text-graphite-muted">
                Protocolos sob medida para você
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. UNIVERSOS DA AMEI BEAUTY */}
      <section className="max-w-7xl mx-auto px-4 pt-8 sm:pt-12 pb-4 sm:pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {[
            {
              tag: "K-BEAUTY",
              title: "Skincare Coreano",
              sub: "Fórmulas virais & alta tecnologia",
              href: "/categoria/skincare-coreano",
            },
            {
              tag: "J-BEAUTY & K-HAIR",
              title: "Haircare",
              sub: "Tratamentos capilares intensivos",
              href: "/categoria/haircare",
            },
            {
              tag: "ORIENTE MÉDIO",
              title: "Perfumes Árabes",
              sub: "Frascos originais & Decants 5/10ml",
              href: "/categoria/perfumes-arabes",
            },
            {
              tag: "DIAGNÓSTICO",
              title: "Monte sua Rotina",
              sub: "Quiz personalizado em 1 minuto",
              href: "/quiz",
            },
          ].map((box) => (
            <Link
              key={box.title}
              href={box.href}
              className="group bg-surface hover:bg-rose-soft/40 border border-taupe-light hover:border-clay/40 rounded-2xl p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md"
            >
              <div className="space-y-1.5 sm:space-y-2">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-clay">
                  {box.tag}
                </span>
                <h2 className="font-serif text-lg sm:text-2xl font-semibold text-graphite group-hover:text-sage transition leading-snug">
                  {box.title}
                </h2>
                <p className="text-[11px] sm:text-xs text-graphite-muted">
                  {box.sub}
                </p>
              </div>
              <div className="pt-3 sm:pt-4 flex items-center gap-1.5 text-xs font-semibold text-sage">
                <span>Explorar</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. VITRINES DE PRODUTOS (2 COLUNAS NO CELULAR, 4 NO DESKTOP) */}
      <ProductSection
        tag="Seleção Oficial"
        title="Novidades & Mais Desejados"
        href="/categoria/todos"
        items={featuredProducts}
      />

      <ProductSection
        tag="K-Beauty Oficial"
        title="Skincare Coreano"
        href="/categoria/skincare-coreano"
        items={skincareProducts}
      />

      <ProductSection
        tag="K-Hair & J-Beauty"
        title="Haircare"
        href="/categoria/haircare"
        items={haircareProducts}
      />

      <ProductSection
        tag="Alta Perfumaria Oriental"
        title="Perfumes Árabes"
        href="/categoria/perfumes-arabes"
        items={perfumesProducts}
      />

      <ProductSection
        tag="Rotinas Completas"
        title="Kits e Combos"
        href="/categoria/kits-e-combos"
        items={kitsProducts}
      />

      {/* Botão final para ver o catálogo inteiro */}
      <div className="max-w-7xl mx-auto px-4 pt-2 pb-6 text-center">
        <Link
          href="/categoria/todos"
          className="inline-flex items-center gap-2 bg-rose-soft hover:bg-taupe-light border border-taupe text-graphite font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full transition"
        >
          Ver catálogo completo ({DEMO_PRODUCTS.length} produtos)
          <ArrowRight className="w-4 h-4 text-sage" />
        </Link>
      </div>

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
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-graphite"
                >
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
