"use client";

import { useState, useEffect, use, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ShoppingBag,
  Heart,
  ArrowLeft,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

const CATEGORY_META: Record<
  string,
  {
    title: string;
    tag: string;
    description: string;
    filterCategory?: Product["category"];
  }
> = {
  todos: {
    title: "Catálogo Completo",
    tag: "CURADORIA INTERNACIONAL",
    description:
      "Explore toda a seleção oficial da Amei Beauty com procedência garantida da Coreia do Sul, Japão e Oriente Médio.",
  },
  "skincare-coreano": {
    title: "Skincare Coreano",
    tag: "K-BEAUTY OFICIAL",
    description:
      "Fórmulas de alta tecnologia dermatológica, PDRN, peptídeos e ativos virais para o verdadeiro efeito glass skin.",
    filterCategory: "Skincare Coreano",
  },
  haircare: {
    title: "Haircare",
    tag: "K-HAIR & J-BEAUTY",
    description:
      "Tratamentos capilares intensivos da Coreia e do Japão para reconstrução profunda, brilho espelhado e saúde do couro cabeludo.",
    filterCategory: "Haircare",
  },
  "perfumes-arabes": {
    title: "Perfumes Árabes",
    tag: "ALTA PERFUMARIA ORIENTAL",
    description:
      "Fragrâncias intensas e sofisticadas em frascos originais lacrados e decants fracionados de 5ml e 10ml.",
    filterCategory: "Perfumes Árabes",
  },
  "kits-e-combos": {
    title: "Kits e Combos",
    tag: "ROTINAS COMPLETAS",
    description:
      "Protocolos combinados com condições especiais para potencializar seus resultados de cuidado diário.",
    filterCategory: "Kits e Combos",
  },
  ofertas: {
    title: "Ofertas da Semana",
    tag: "SELEÇÃO ESPECIAL",
    description:
      "Os favoritos da Amei Beauty com condições exclusivas por tempo limitado.",
  },
};

// Remove acentos e deixa tudo minúsculo para comparar melhor
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// Mede a diferença entre duas palavras (aceita pequenos erros de digitação)
function editDistance(a: string, b: string): number {
  const matrix: number[][] = Array.from({ length: b.length + 1 }, (_, i) => [
    i,
  ]);
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = b[i - 1] === a[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[b.length][a.length];
}

// Verifica se um produto combina com o texto digitado (mesmo parcial ou com erro)
function matchesSearch(product: Product, rawQuery: string): boolean {
  const normalizedQuery = normalizeText(rawQuery);
  if (!normalizedQuery) return true;

  const extraText = [
    product.name,
    product.brand,
    product.category,
    product.categoryLabel || "",
    product.shortDescription || "",
    product.badge || "",
    // Campos opcionais caso existam no seu catalog-data.ts
    (product as unknown as { description?: string }).description || "",
    (product as unknown as { subtitle?: string }).subtitle || "",
  ].join(" ");

  const haystack = normalizeText(extraText);

  // 1. Se a frase inteira estiver dentro do texto do produto
  if (haystack.includes(normalizedQuery)) return true;

  // 2. Separa o que a pessoa digitou em palavras
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const productWords = haystack.split(/[^a-z0-9]+/).filter(Boolean);

  // Cada palavra digitada precisa bater (exata, parcial ou parecida)
  return queryTokens.every((token) => {
    if (haystack.includes(token)) return true;

    // Para palavras muito curtas (até 3 letras), exige correspondência parcial
    if (token.length <= 3) return false;

    // Tolera até 1 erro em palavras de 4–5 letras e até 2 erros em palavras maiores
    const maxDistance = token.length <= 5 ? 1 : 2;
    return productWords.some((word) => {
      if (Math.abs(word.length - token.length) > maxDistance) return false;
      return editDistance(word, token) <= maxDistance;
    });
  });
}

function CategoryPageContent({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchQuery = (searchParams.get("q") || "").trim();

  const { addToCart, toggleWishlist, wishlist } = useStore();

  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [selectedBrand, setSelectedBrand] = useState<string>("TODAS");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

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

  // Reseta o filtro de marca ao trocar de categoria ou de busca
  useEffect(() => {
    setSelectedBrand("TODAS");
  }, [slug, searchQuery]);

  const meta = CATEGORY_META[slug] || {
    title: slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" "),
    tag: "COLEÇÃO AMEI BEAUTY",
    description:
      "Curadoria internacional de beleza com autenticidade integral e envio rápido para todo o Brasil.",
  };

  // Filtra produtos pela categoria atual (aceitando slug ou nome legível) e pela busca
  const categoryProducts = useMemo(() => {
    const byCategory = meta.filterCategory
      ? products.filter((p) => {
          const prodCat = normalizeText(p.category || "");
          const prodLabel = normalizeText(p.categoryLabel || "");
          const targetLabel = normalizeText(meta.filterCategory || "");
          const targetSlug = normalizeText(slug);
          return (
            prodCat === targetSlug ||
            prodCat === targetLabel ||
            prodLabel === targetLabel
          );
        })
      : products;

    if (!searchQuery) return byCategory;
    return byCategory.filter((p) => matchesSearch(p, searchQuery));
  }, [products, meta.filterCategory, slug, searchQuery]);

  // Lista única de marcas disponíveis
  const availableBrands = useMemo(() => {
    const brands = Array.from(
      new Set(categoryProducts.map((p) => p.brand.toUpperCase()))
    );
    return ["TODAS", ...brands];
  }, [categoryProducts]);

  // Aplica filtro de marca e ordenação
  const displayedProducts = useMemo(() => {
    let list = [...categoryProducts];
    if (selectedBrand !== "TODAS") {
      list = list.filter((p) => p.brand.toUpperCase() === selectedBrand);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePix - b.pricePix);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePix - a.pricePix);
    }
    return list;
  }, [categoryProducts, selectedBrand, sortBy]);

  return (
    <SiteShell>
      {/* Cabeçalho Editorial da Categoria */}
      <section className="w-full bg-gradient-to-b from-cream via-surface to-surface border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 space-y-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-sage transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Voltar para o início
          </Link>

          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">
              <ShieldCheck className="w-3.5 h-3.5 text-sage" />{" "}
              {searchQuery ? "RESULTADOS DA BUSCA" : meta.tag}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-graphite leading-tight">
              {searchQuery ? `Busca por "${searchQuery}"` : meta.title}
            </h1>
            <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
              {searchQuery
                ? "Mostrando produtos semelhantes por nome, marca ou categoria."
                : meta.description}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => router.push("/categoria/todos")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-clay hover:text-graphite bg-rose-soft/70 px-3.5 py-1.5 rounded-full transition"
              >
                <X className="w-3.5 h-3.5" /> Limpar busca
              </button>
            )}
          </div>

          {/* Navegação Rápida entre Categorias */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {[
              { label: "Todos", href: "/categoria/todos", key: "todos" },
              {
                label: "Skincare Coreano",
                href: "/categoria/skincare-coreano",
                key: "skincare-coreano",
              },
              { label: "Haircare", href: "/categoria/haircare", key: "haircare" },
              {
                label: "Perfumes Árabes",
                href: "/categoria/perfumes-arabes",
                key: "perfumes-arabes",
              },
              {
                label: "Kits e Combos",
                href: "/categoria/kits-e-combos",
                key: "kits-e-combos",
              },
            ].map((tab) => {
              const active = slug === tab.key && !searchQuery;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                    active
                      ? "bg-sage text-white shadow-xs"
                      : "bg-white border border-taupe-light text-graphite hover:border-sage"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Barra de Filtros, Marcas e Ordenação */}
      <section className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface border border-taupe-light rounded-2xl p-4">
          {/* Filtro por Marca */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-graphite-muted mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-clay" /> Marca:
            </span>
            {availableBrands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  selectedBrand === brand
                    ? "bg-graphite text-white"
                    : "bg-cream text-graphite hover:bg-rose-soft"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Contador + Ordenação */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-graphite-muted">
              <strong className="text-graphite">
                {displayedProducts.length}
              </strong>{" "}
              {displayedProducts.length === 1 ? "produto" : "produtos"}
            </span>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "featured" | "price-asc" | "price-desc"
                )
              }
              aria-label="Ordenar produtos"
              className="bg-white border border-taupe-light rounded-full px-4 py-2 text-xs font-semibold text-graphite focus:outline-none focus:border-sage"
            >
              <option value="featured">Ordenar: Relevância</option>
              <option value="price-asc">Menor preço (Pix)</option>
              <option value="price-desc">Maior preço (Pix)</option>
            </select>
          </div>
        </div>

        {/* Grade de Produtos */}
        {displayedProducts.length === 0 ? (
          <div className="bg-surface border border-taupe-light rounded-3xl p-12 text-center space-y-4">
            <Sparkles className="w-8 h-8 text-clay mx-auto" />
            <h2 className="font-serif text-2xl font-semibold text-graphite">
              {searchQuery
                ? `Não encontramos nada parecido com "${searchQuery}"`
                : "Novos itens chegando em breve nesta curadoria"}
            </h2>
            <p className="text-sm text-graphite-muted max-w-md mx-auto">
              {searchQuery
                ? "Tente buscar por uma palavra mais curta, pela marca ou explore o catálogo completo."
                : "Ainda não há produtos cadastrados com este filtro específico. Explore todo o catálogo ou faça o diagnóstico de rotina."}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/categoria/todos"
                className="bg-sage text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
              >
                Ver todos os produtos
              </Link>
              <Link
                href="/quiz"
                className="bg-rose-soft text-graphite font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
              >
                Montar minha rotina
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {displayedProducts.map((product) => {
              const liked = wishlist.includes(product.slug);
              const secondImage =
                product.images && product.images.length > 1
                  ? product.images[1]
                  : null;
              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between bg-surface rounded-2xl border border-taupe-light/80 overflow-hidden hover:shadow-xl hover:border-taupe transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full bg-white overflow-hidden">
                      <Link
                        href={`/produto/${product.slug}`}
                        className="block w-full h-full"
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className={`w-full h-full object-cover transition-all duration-700 ${
                            secondImage
                              ? "group-hover:opacity-0"
                              : "group-hover:scale-105"
                          }`}
                        />
                        {secondImage && (
                          <img
                            src={secondImage}
                            alt={`${product.name} - detalhe`}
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
                        <span className="text-xs font-normal text-graphite-muted">
                          no Pix
                        </span>
                      </p>
                      <p className="text-xs text-graphite-muted">
                        ou R$ {product.priceCard.toFixed(2).replace(".", ",")} no
                        cartão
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
        )}
      </section>
    </SiteShell>
  );
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  return (
    <Suspense
      fallback={
        <SiteShell>
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-graphite-muted">
            Carregando produtos...
          </div>
        </SiteShell>
      }
    >
      <CategoryPageContent slug={slug} />
    </Suspense>
  );
}
