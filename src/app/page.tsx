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
      {/* Banner Rotativo Compacto (Proporção intacta + Produtos) */}
      <section className="max-w-4xl mx-auto px-4 pt-5">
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
                <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-gradient-to-r from-cream via-surface to-rose-soft/60 px-6 sm:px-12 py-8 sm:py-10 min-h-[280px] sm:min-h-[360px] gap-6">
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
                        href={`/produto/${item
