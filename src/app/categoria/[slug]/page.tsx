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

  // Filtra produtos pela categoria atual (aceitando slug, nome legível e regra especial para kits) e pela busca
  const categoryProducts = useMemo(() => {
    const byCategory = meta.filterCategory
      ? products.filter((p) => {
          const prodCat = normalizeText(p.category || "");
          const prodLabel = normalizeText(p.categoryLabel || "");
          const prodName = normalizeText(p.name || "");
          const targetLabel = normalizeText(meta.filterCategory || "");
          const targetSlug = normalizeText(slug);

          // Regra especial para Kits e Combos: pega também produtos com "kit" ou "combo"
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
