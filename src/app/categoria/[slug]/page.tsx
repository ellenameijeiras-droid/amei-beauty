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
import { FilterSidebar, FilterOption } from "@/components/FilterSidebar";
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
    (product as unknown as { description?: string }).description || "",
    (product as unknown as { subtitle?: string }).subtitle || "",
  ].join(" ");

  const haystack = normalizeText(extraText);

  if (haystack.includes(normalizedQuery)) return true;

  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const productWords = haystack.split(/[^a-z0-9]+/).filter(Boolean);

  return queryTokens.every((token) => {
    if (haystack.includes(token)) return true;
    if (token.length <= 3) return false;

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

  const [products] = useState<Product[]>(DEMO_PRODUCTS);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<string>("");
  const [priceMax, setPriceMax] = useState<string>("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  useEffect(() => {
    setSelectedBrands([]);
    setSelectedOrigins([]);
    setPriceMin("");
    setPriceMax("");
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

  const categoryProducts = useMemo(() => {
    const byCategory = meta.filterCategory
      ? products.filter((p) => {
          const prodCat = normalizeText(p.category || "");
          const prodLabel = normalizeText(p.categoryLabel || "");
          const prodName = normalizeText(p.name || "");
          const targetLabel = normalizeText(meta.filterCategory || "");
          const targetSlug = normalizeText(slug);

          if (targetSlug === "kits-e-combos") {
            return (
              prodCat.includes("kit") ||
              prodCat.includes("combo") ||
              prodLabel.includes("kit") ||
              prodLabel.includes("combo") ||
              prodName.includes("kit") ||
              prodName.includes("combo")
            );
          }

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

  const brandOptions: FilterOption[] = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    categoryProducts.forEach((p) => {
      const key = p.brand.toUpperCase();
      const current = counts.get(key);
      if (current) current.count += 1;
      else counts.set(key, { label: p.brand, count: 1 });
    });
    return Array.from(counts.entries())
      .map(([value, info]) => ({ value, label: info.label, count: info.count }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [categoryProducts]);

  const originOptions: FilterOption[] = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    categoryProducts.forEach((p) => {
      const raw = p.origin || p.originCountry || "";
      if (!raw) return;
      const key = normalizeText(raw);
      const current = counts.get(key);
      if (current) current.count += 1;
      else counts.set(key, { label: raw, count: 1 });
    });
    return Array.from(counts.entries()).map(([value, info]) => ({
      value,
      label: info.label,
      count: info.count,
    }));
  }, [categoryProducts]);

  const { minAvailablePrice, maxAvailablePrice } = useMemo(() => {
    if (categoryProducts.length === 0) {
      return { minAvailablePrice: 0, maxAvailablePrice: 500 };
    }
    const prices = categoryProducts.map((p) => p.pricePix);
    return {
      minAvailablePrice: Math.min(...prices),
      maxAvailablePrice: Math.max(...prices),
    };
  }, [categoryProducts]);

  const hasActiveFilters =
    selectedBrands.length > 0 ||
    selectedOrigins.length > 0 ||
    priceMin !== "" ||
    priceMax !== "";

  function toggleBrand(brand: string) {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  }

  function toggleOrigin(origin: string) {
    setSelectedOrigins((prev) =>
      prev.includes(origin)
        ? prev.filter((o) => o !== origin)
        : [...prev, origin]
    );
  }

  function clearAllFilters() {
    setSelectedBrands([]);
    setSelectedOrigins([]);
    setPriceMin("");
    setPriceMax("");
  }

  const displayedProducts = useMemo(() => {
    let list = [...categoryProducts];
    if (selectedBrands.length > 0) {
      list = list.filter((p) =>
        selectedBrands.includes(p.brand.toUpperCase())
      );
    }
    if (selectedOrigins.length > 0) {
      list = list.filter((p) =>
        selectedOrigins.includes(
          normalizeText(p.origin || p.originCountry || "")
        )
      );
    }
    const minVal = priceMin !== "" ? Number(priceMin) : null;
    const maxVal = priceMax !== "" ? Number(priceMax) : null;
    if (minVal !== null && !Number.isNaN(minVal)) {
      list = list.filter((p) => p.pricePix >= minVal);
    }
    if (maxVal !== null && !Number.isNaN(maxVal)) {
      list = list.filter((p) => p.pricePix <= maxVal);
    }
    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePix - b.pricePix);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePix - a.pricePix);
    }
    return list;
  }, [
    categoryProducts,
    selectedBrands,
    selectedOrigins,
    priceMin,
    priceMax,
    sortBy,
  ]);

  return (
    <SiteShell>
      {/* Cabeçalho Editorial da Categoria */}
      <section className="w-full bg-gradient-to-b from-cream via-surface to-surface border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 space-y-5">
          {/* Caminho (breadcrumb) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-graphite-muted">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-semibold hover:text-sage transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Início
            </Link>
            <span>&gt;</span>
            <span className="font-semibold text-graphite">
              {searchQuery ? "Busca" : meta.title}
            </span>
          </div>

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

      {/* Conteúdo Principal com Filtro Lateral */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Barra Lateral de Filtros */}
          <FilterSidebar
            brands={brandOptions}
            selectedBrands={selectedBrands}
            onToggleBrand={toggleBrand}
            origins={originOptions}
            selectedOrigins={selectedOrigins}
            onToggleOrigin={toggleOrigin}
            minAvailablePrice={minAvailablePrice}
            maxAvailablePrice={maxAvailablePrice}
            priceMin={priceMin}
            priceMax={priceMax}
            onApplyPrice={(min, max) => {
              setPriceMin(min);
              setPriceMax(max);
            }}
            onClearAll={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
            isMobileOpen={isMobileFilterOpen}
            onCloseMobile={() => setIsMobileFilterOpen(false)}
          />

          {/* Coluna Direita: Topo + Etiquetas + Grade */}
          <div className="flex-1 w-full space-y-6">
            {/* Barra superior: botão filtrar (mobile), contador e ordenar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-surface border border-taupe-light rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 bg-cream hover:bg-rose-soft border border-taupe-light px-3.5 py-2 rounded-full text-xs font-semibold text-graphite transition"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-sage" />
                  Filtrar
                </button>

                <span className="text-xs text-graphite-muted">
                  <strong className="text-graphite">
                    {displayedProducts.length}
                  </strong>{" "}
                  {displayedProducts.length === 1 ? "produto" : "produtos"}
                </span>
              </div>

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

            {/* Etiquetas dos filtros ativos */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                {selectedBrands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className="inline-flex items-center gap-1.5 bg-rose-soft/70 text-graphite px-3 py-1 rounded-full text-xs font-medium hover:bg-rose-soft transition"
                  >
                    {brand} <X className="w-3 h-3 text-clay" />
                  </button>
                ))}
                {selectedOrigins.map((origin) => (
                  <button
                    key={origin}
                    type="button"
                    onClick={() => toggleOrigin(origin)}
                    className="inline-flex items-center gap-1.5 bg-rose-soft/70 text-graphite px-3 py-1 rounded-full text-xs font-medium hover:bg-rose-soft transition capitalize"
                  >
                    {origin} <X className="w-3 h-3 text-clay" />
                  </button>
                ))}
                {(priceMin !== "" || priceMax !== "") && (
                  <button
                    type="button"
                    onClick={() => {
                      setPriceMin("");
                      setPriceMax("");
                    }}
                    className="inline-flex items-center gap-1.5 bg-rose-soft/70 text-graphite px-3 py-1 rounded-full text-xs font-medium hover:bg-rose-soft transition"
                  >
                    {priceMin && priceMax
                      ? `R$ ${priceMin} – R$ ${priceMax}`
                      : priceMin
                      ? `A partir de R$ ${priceMin}`
                      : `Até R$ ${priceMax}`}
                    <X className="w-3 h-3 text-clay" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-semibold text-clay hover:text-graphite px-2 py-1 transition"
                >
                  Limpar todos
                </button>
              </div>
            )}

            {/* Grade de Produtos */}
            {displayedProducts.length === 0 ? (
              <div className="bg-surface border border-taupe-light rounded-3xl p-12 text-center space-y-4">
                <Sparkles className="w-8 h-8 text-clay mx-auto" />
                <h2 className="font-serif text-2xl font-semibold text-graphite">
                  {hasActiveFilters
                    ? "Nenhum produto combina com esses filtros"
                    : searchQuery
                    ? `Não encontramos nada parecido com "${searchQuery}"`
                    : "Novos itens chegando em breve nesta curadoria"}
                </h2>
                <p className="text-sm text-graphite-muted max-w-md mx-auto">
                  {hasActiveFilters
                    ? "Tente remover algum filtro de marca, origem ou preço para ver mais opções."
                    : searchQuery
                    ? "Tente buscar por uma palavra mais curta, pela marca ou explore o catálogo completo."
                    : "Ainda não há produtos cadastrados com este filtro específico. Explore todo o catálogo ou faça o diagnóstico de rotina."}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {hasActiveFilters ? (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="bg-sage text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
                    >
                      Limpar filtros
                    </button>
                  ) : (
                    <Link
                      href="/categoria/todos"
                      className="bg-sage text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
                    >
                      Ver todos os produtos
                    </Link>
                  )}
                  <Link
                    href="/quiz"
                    className="bg-rose-soft text-graphite font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
                  >
                    Montar minha rotina
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-10">
                {displayedProducts.map((product, index) => {
                  const liked = wishlist.includes(product.slug);
                  const secondImage =
                    product.images && product.images.length > 1
                      ? product.images[1]
                      : null;
                  return (
                    <div
                      key={`${product.slug}-${index}`}
                      className="group flex flex-col justify-between bg-transparent sm:bg-surface rounded-xl sm:rounded-2xl border-0 sm:border sm:border-taupe-light/80 overflow-hidden sm:hover:shadow-xl sm:hover:border-taupe transition-all duration-300"
                    >
                      <div>
                        <div className="relative aspect-square sm:aspect-[4/5] w-full bg-white overflow-hidden rounded-xl sm:rounded-none">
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
                          className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-2 sm:py-3 rounded-full text-[11px] sm:text-sm uppercase sm:normal-case tracking-wide sm:tracking-normal flex items-center justify-center gap-1.5 sm:gap-2 transition"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                          <span className="sm:hidden">Comprar</span>
                          <span className="hidden sm:inline">Adicionar à sacola</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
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
