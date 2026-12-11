"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ShoppingBag,
  Heart,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Truck,
  PackageCheck,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { DEMO_PRODUCTS, Product } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);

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

  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageUrl);
      setSelectedVariantIdx(0);
    }
  }, [product]);

  if (!product) {
    return (
      <SiteShell>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
          <h1 className="font-serif text-3xl font-semibold text-graphite">
            Produto não encontrado
          </h1>
          <p className="text-sm text-graphite-muted">
            O item que procura pode ter sido atualizado no catálogo.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-sage text-white font-semibold text-sm px-6 py-3 rounded-full"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar para a vitrine
          </Link>
        </div>
      </SiteShell>
    );
  }

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.imageUrl];
  const activeImage = selectedImage || product.imageUrl;
  const currentVariant =
    product.variants[selectedVariantIdx] || product.variants[0];
  const liked = wishlist.includes(product.slug);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <SiteShell>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 space-y-14">
        {/* Navegação / Breadcrumb */}
        <div className="flex items-center justify-between text-xs text-graphite-muted">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-graphite hover:text-sage transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar à loja
          </Link>
          <span>
            {product.categoryLabel} / <strong className="text-graphite">{product.brand}</strong>
          </span>
        </div>

        {/* Bloco Principal: Galeria + Compra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Coluna Esquerda: Galeria Editorial 4:5 */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-white border border-taupe-light shadow-sm">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-graphite/85 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.slug)}
                aria-label="Favoritar"
                className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md hover:bg-white rounded-full shadow-sm transition"
              >
                <Heart
                  className={`w-5 h-5 ${
                    liked ? "fill-clay text-clay" : "text-graphite"
                  }`}
                />
              </button>
            </div>

            {/* Miniaturas da Galeria */}
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-[4/5] rounded-2xl overflow-hidden border-2 bg-white transition ${
                      activeImage === img
                        ? "border-sage shadow-sm"
                        : "border-taupe-light opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Coluna Direita: Informações & Compra */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 bg-rose-soft text-graphite text-xs font-semibold px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                <span>{product.origin}</span>
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay pt-1">
                {product.brand} • {product.categoryLabel}
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite leading-tight">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
                {product.subtitle}
              </p>
            </div>

            {/* Preço Destacado */}
            <div className="bg-surface border border-taupe-light rounded-2xl p-6 space-y-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-bold text-sage">
                  R$ {currentVariant.pricePix.toFixed(2).replace(".", ",")}
                </span>
                <span className="text-sm font-medium text-graphite-muted">
                  no Pix (5% OFF)
                </span>
              </div>
              <p className="text-xs sm:text-sm text-graphite-muted">
                ou{" "}
                <strong className="text-graphite">
                  R$ {currentVariant.priceCard.toFixed(2).replace(".", ",")}
                </strong>{" "}
                em até 3x sem juros no cartão
              </p>
            </div>

            {/* Seletor de Variantes / Opções */}
            {product.variants.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-graphite">
                  Selecione a opção:
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                        selectedVariantIdx === idx
                          ? "bg-sage text-white border-sage shadow-xs"
                          : "bg-surface text-graphite border-taupe hover:border-sage"
                      }`}
                    >
                      {variant.label || variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Botão Principal de Compra */}
            <div className="pt-1 space-y-3">
              <button
                onClick={() =>
                  addToCart({
                    variantId: currentVariant.id,
                    productSlug: product.slug,
                    productName: product.name,
                    variantName: currentVariant.name,
                    pricePix: currentVariant.pricePix,
                    priceCard: currentVariant.priceCard,
                    imageUrl: product.imageUrl,
                  })
                }
                className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-4 rounded-full text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-md transition"
              >
                <ShoppingBag className="w-5 h-5" /> Adicionar à sacola
              </button>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-graphite-muted">
                <div className="flex items-center gap-2 bg-cream/70 p-3 rounded-xl border border-taupe-light/60">
                  <PackageCheck className="w-4 h-4 text-sage shrink-0" />
                  <span>Produto 100% original e lacrado</span>
                </div>
                <div className="flex items-center gap-2 bg-cream/70 p-3 rounded-xl border border-taupe-light/60">
                  <Truck className="w-4 h-4 text-clay shrink-0" />
                  <span>Envio rápido com rastreamento</span>
                </div>
              </div>
            </div>

            {/* Descrição, Benefícios e Modo de Uso */}
            <div className="border-t border-taupe-light pt-6 space-y-5">
              <div className="space-y-2">
                <h2 className="font-serif text-xl font-semibold text-graphite">
                  Sobre o produto
                </h2>
                <p className="text-sm text-graphite-muted leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.benefits && product.benefits.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-clay">
                    Principais Benefícios
                  </h3>
                  <ul className="space-y-1.5">
                    {product.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-graphite"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.howToUse && (
                <div className="bg-rose-soft/50 border border-taupe-light rounded-2xl p-4 space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-graphite flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-clay" /> Modo de Uso
                  </h3>
                  <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed">
                    {product.howToUse}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Produtos Relacionados */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-taupe-light pt-12 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-graphite">
              Complete a sua rotina
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/produto/${rel.slug}`}
                  className="group bg-surface border border-taupe-light rounded-2xl overflow-hidden hover:shadow-lg transition"
                >
                  <div className="aspect-[4/5] w-full bg-white overflow-hidden">
                    <img
                      src={rel.imageUrl}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-clay">
                      {rel.brand}
                    </p>
                    <h3 className="font-serif font-semibold text-base text-graphite line-clamp-1">
                      {rel.name}
                    </h3>
                    <p className="text-sm font-bold text-sage pt-1">
                      R$ {rel.pricePix.toFixed(2).replace(".", ",")} no Pix
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </SiteShell>
  );
}
