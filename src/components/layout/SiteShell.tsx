"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Sparkles,
  Crown,
  Gift,
  Users,
  Grid,
  MessageCircle,
  Download,
  LogOut,
  Lock,
  Menu,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CookieConsentBanner } from "./CookieConsentBanner";
import { AffiliateTracker } from "@/components/AffiliateTracker";

const TOP_ANNOUNCEMENTS = [
  '10% OFF NA PRIMEIRA COMPRA! USE CUPOM "BEMVINDO"',
  "FRETE GRÁTIS A PARTIR DE R$ 299,00!",
  'CUPONS PROGRESSIVOS: "AMEI30", "AMEI50" E "AMEI100"',
  "PRODUTOS 100% ORIGINAIS • COREIA, JAPÃO & PERFUMARIA ÁRABE",
];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function SiteShell({
  children,
  whatsappProduct,
}: {
  children: React.ReactNode;
  whatsappProduct?: string;
}) {
  const { cartCount, cartTotalPix, wishlist, user, logout } = useStore();
  const [query, setQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const router = useRouter();

  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5511999999999";
  const waText = whatsappProduct
    ? `Olá! Estava vendo o produto *${whatsappProduct}* na Amei Beauty e gostaria de ajuda.`
    : "Olá! Preciso de ajuda para escolher meus produtos na Amei Beauty.";

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setIsMobileSearchOpen(false);
    router.push(`/categoria/todos?q=${encodeURIComponent(query)}`);
  }

  async function handleLogout() {
    await logout();
    setIsMobileMenuOpen(false);
    router.push("/");
  }

  async function handleInstallApp() {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      return;
    }
    alert(
      "Para instalar no celular:\n• No iPhone (Safari): toque em Compartilhar (quadrado com seta) e escolha 'Adicionar à Tela de Início'.\n• No Android (Chrome): toque no menu (⋮) e escolha 'Instalar aplicativo' ou 'Adicionar à tela inicial'."
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream text-graphite">
      <AffiliateTracker />

      {/* FAIXA DE ANÚNCIOS ROTATIVA NO TOPO ABSOLUTO */}
      <div className="w-full bg-[#F8D7DA] text-[#2A2625] border-b border-[#EBC2C6] overflow-hidden py-1.5 sm:py-2 select-none">
        <div className="animate-amei-marquee">
          {[...TOP_ANNOUNCEMENTS, ...TOP_ANNOUNCEMENTS].map((msg, idx) => (
            <span
              key={idx}
              className="mx-6 sm:mx-14 text-[10px] sm:text-xs font-medium tracking-[0.12em] sm:tracking-[0.14em] uppercase whitespace-nowrap"
            >
              {msg}
            </span>
          ))}
        </div>
      </div>

      {/* Header Principal */}
      <header className="sticky top-0 z-40 bg-surface border-b border-taupe-light shadow-sm">
        {/* === HEADER CELULAR (uma linha só, estilo Jini Cosméticos) === */}
        <div className="md:hidden">
          <div className="h-14 px-3 flex items-center justify-between gap-2">
            {/* Menu (≡) à esquerda */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menu"
              className="p-2 -ml-1 text-graphite hover:text-sage transition"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo centralizado */}
            <Link href="/" className="flex items-center justify-center shrink-0">
              <div className="h-10 w-36 rounded-lg overflow-hidden border border-taupe-light bg-cream">
                <img
                  src="/images/banner-principal.jpg"
                  alt="Amei Beauty"
                  className="w-full h-full object-cover object-[28%_22%]"
                />
              </div>
            </Link>

            {/* Lupa + Sacola à direita */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen((prev) => !prev)}
                aria-label="Buscar produtos"
                className="p-2 text-graphite hover:text-sage transition"
              >
                {isMobileSearchOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </button>

              <Link
                href="/checkout"
                aria-label="Abrir carrinho"
                className="p-2 -mr-1 text-graphite hover:text-clay transition relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0 bg-clay text-white text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Barra de busca expansível no celular */}
          {isMobileSearchOpen && (
            <form
              onSubmit={handleSearch}
              className="px-3 pb-3 pt-1 flex bg-surface border-t border-taupe-light/60"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produtos, marcas..."
                autoFocus
                className="w-full bg-cream border border-taupe rounded-l-full py-2 px-4 text-sm text-graphite placeholder:text-graphite-muted focus:outline-none focus:border-sage"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="bg-sage hover:bg-sage-hover text-white px-4 rounded-r-full flex items-center justify-center transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* === HEADER COMPUTADOR (100% mantido como estava) === */}
        <div className="hidden md:block">
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3 sm:gap-5">
            {/* Somente o Banner da Modelo no lugar do logo antigo */}
            <Link href="/" className="flex items-center shrink-0 group">
              <div className="h-14 sm:h-16 w-44 sm:w-56 rounded-xl overflow-hidden border border-taupe-light shadow-xs bg-cream">
                <img
                  src="/images/banner-principal.jpg"
                  alt="Amei Beauty"
                  className="w-full h-full object-cover object-[28%_22%] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>

            <span className="hidden xl:inline-flex bg-clay text-white font-bold px-3 py-1 rounded-md text-xs tracking-wider uppercase shrink-0">
              NATAL
            </span>

            <form onSubmit={handleSearch} className="flex-1 max-w-2xl flex">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produtos, marcas ou categorias..."
                className="w-full bg-cream border border-taupe rounded-l-lg py-2.5 px-4 text-sm text-graphite placeholder:text-graphite-muted focus:outline-none focus:border-sage"
              />
              <button
                type="submit"
                aria-label="Buscar"
                className="bg-sage hover:bg-sage-hover text-white px-4 rounded-r-lg flex items-center justify-center transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Conta / Login Real */}
            <div className="flex items-center gap-3 sm:gap-5 shrink-0 text-xs sm:text-sm">
              {user ? (
                <Link
                  href="/painel"
                  className="flex items-center gap-2 hover:text-sage transition"
                >
                  <User className="w-5 h-5 text-sage" />
                  <div className="hidden sm:block leading-tight">
                    <span className="font-semibold block">{user.name.split(" ")[0]}</span>
                    <span className="text-[11px] text-graphite-muted">Meu painel</span>
                  </div>
                </Link>
              ) : (
                <Link
                  href="/entrar"
                  className="flex items-center gap-1.5 bg-cream hover:bg-rose-soft border border-taupe px-3 py-2 rounded-xl font-semibold text-xs transition"
                >
                  <User className="w-4 h-4 text-sage" /> Entrar / Cadastrar
                </Link>
              )}

              <Link
                href="/conta"
                className="flex flex-col items-center hover:text-clay transition relative"
              >
                <Heart className="w-5 h-5" />
                <span className="text-[11px] hidden sm:inline">Favoritos</span>
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-clay text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                href="/checkout"
                className="flex items-center gap-2 bg-rose-soft hover:bg-taupe-light border border-taupe px-3 py-2 rounded-xl transition"
              >
                <ShoppingBag className="w-5 h-5 text-clay" />
                <div className="leading-tight">
                  <span className="text-[11px] text-graphite-muted block">
                    Carrinho ({cartCount})
                  </span>
                  <span className="font-bold text-graphite">
                    R$ {cartTotalPix.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </Link>

              {user && (
                <button
                  onClick={handleLogout}
                  title="Sair da conta"
                  className="hidden md:flex items-center gap-1 text-xs text-graphite-muted hover:text-clay"
                >
                  <LogOut className="w-4 h-4" /> Sair
                </button>
              )}
            </div>
          </div>

          {/* Submenu Completo (Desktop) */}
          <nav className="bg-rose-soft/70 border-t border-taupe-light overflow-x-auto">
            <ul className="max-w-7xl mx-auto px-4 h-11 flex items-center gap-5 sm:gap-7 text-xs sm:text-sm font-medium text-graphite whitespace-nowrap">
              <li>
                <Link href="/categoria/todos" className="flex items-center gap-1.5 hover:text-sage">
                  <Grid className="w-3.5 h-3.5 text-sage" /> Todas as categorias
                </Link>
              </li>
              <li>
                <Link href="/categoria/skincare-coreano" className="hover:text-sage">
                  Skincare Coreano
                </Link>
              </li>
              <li>
                <Link href="/categoria/haircare" className="hover:text-sage">
                  Haircare
                </Link>
              </li>
              <li>
                <Link href="/categoria/perfumes-arabes" className="hover:text-sage">
                  Perfumes Árabes
                </Link>
              </li>
              <li>
                <Link href="/categoria/kits-e-combos" className="flex items-center gap-1 hover:text-sage">
                  <Gift className="w-3.5 h-3.5 text-clay" /> Kits e Combos
                </Link>
              </li>
              <li>
                <Link href="/categoria/ofertas" className="flex items-center gap-1 text-clay font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Ofertas do Dia
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="hover:text-sage font-semibold">
                  Monte sua Rotina
                </Link>
              </li>
              <li>
                <Link href="/clube-amei" className="flex items-center gap-1 hover:text-sage">
                  <Crown className="w-3.5 h-3.5 text-clay" /> Clube Amei Gold & Black
                </Link>
              </li>
              <li>
                <Link href="/painel" className="flex items-center gap-1 text-sage font-bold">
                  <Users className="w-3.5 h-3.5" /> Afiliados
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-graphite-muted hover:text-graphite text-xs">
                  Admin
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* === MENU LATERAL DESLIZANTE (APENAS CELULAR) === */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-graphite/40 backdrop-blur-[1px]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-[82%] max-w-xs bg-surface h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-taupe-light bg-cream">
              <span className="font-serif text-lg font-semibold text-graphite">
                Amei Beauty
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="p-1.5 rounded-full hover:bg-rose-soft transition"
              >
                <X className="w-5 h-5 text-graphite" />
              </button>
            </div>

            <div className="p-4 border-b border-taupe-light flex items-center justify-between gap-2 bg-rose-soft/30">
              {user ? (
                <Link
                  href="/painel"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-semibold text-graphite"
                >
                  <User className="w-5 h-5 text-sage" />
                  <span>Olá, {user.name.split(" ")[0]}</span>
                </Link>
              ) : (
                <Link
                  href="/entrar"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-sm font-semibold text-sage"
                >
                  <User className="w-5 h-5" />
                  <span>Entrar / Cadastrar</span>
                </Link>
              )}

              <Link
                href="/conta"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-medium text-graphite hover:text-clay"
              >
                <Heart className="w-4 h-4 text-clay" />
                <span>Favoritos ({wishlist.length})</span>
              </Link>
            </div>

            <nav className="flex-1 p-3">
              <ul className="space-y-1 text-sm font-medium text-graphite">
                <li>
                  <Link
                    href="/categoria/todos"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    <Grid className="w-4 h-4 text-sage" /> Todas as categorias
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/skincare-coreano"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    Skincare Coreano
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/haircare"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    Haircare
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/perfumes-arabes"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    Perfumes Árabes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/kits-e-combos"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    <Gift className="w-4 h-4 text-clay" /> Kits e Combos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categoria/ofertas"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-clay font-semibold hover:bg-cream transition"
                  >
                    <Sparkles className="w-4 h-4" /> Ofertas do Dia
                  </Link>
                </li>
                <li>
                  <Link
                    href="/quiz"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl font-semibold hover:bg-cream transition"
                  >
                    Monte sua Rotina
                  </Link>
                </li>
                <li>
                  <Link
                    href="/clube-amei"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-cream transition"
                  >
                    <Crown className="w-4 h-4 text-clay" /> Clube Amei Gold & Black
                  </Link>
                </li>
                <li>
                  <Link
                    href="/painel"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sage font-bold hover:bg-cream transition"
                  >
                    <Users className="w-4 h-4" /> Afiliados
                  </Link>
                </li>
                <li>
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl text-xs text-graphite-muted hover:bg-cream transition"
                  >
                    Admin
                  </Link>
                </li>
              </ul>
            </nav>

            {user && (
              <div className="p-4 border-t border-taupe-light">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-graphite-muted hover:text-clay py-2.5 rounded-xl border border-taupe-light transition"
                >
                  <LogOut className="w-4 h-4" /> Sair da conta
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      <main className="flex-1">{children}</main>

      {/* Rodapé com Selo LGPD e Segurança */}
      <footer className="bg-surface border-t border-taupe-light mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <img
              src="/images/logo-amei.svg"
              alt="Amei Beauty"
              className="h-16 w-auto object-contain rounded-lg"
            />
            <p className="text-xs text-graphite-muted leading-relaxed">
              Curadoria original de skincare coreano, haircare japonês e perfumes árabes com lote e validade rastreados.
            </p>
            <div className="inline-flex items-center gap-1.5 bg-sage-light text-sage px-3 py-1.5 rounded-lg text-[11px] font-semibold">
              <Lock className="w-3.5 h-3.5" /> Ambiente Seguro SSL • Conformidade LGPD
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Categorias</h4>
            <ul className="space-y-2 text-xs text-graphite-muted">
              <li><Link href="/categoria/skincare-coreano">Skincare Coreano (K-Beauty)</Link></li>
              <li><Link href="/categoria/haircare">Haircare (Coreia & Japão)</Link></li>
              <li><Link href="/categoria/perfumes-arabes">Perfumes Árabes & Decants</Link></li>
              <li><Link href="/kits">Kits e Combos Promocionais</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Institucional & LGPD</h4>
            <ul className="space-y-2 text-xs text-graphite-muted">
              <li><Link href="/institucional/procedencia">Procedência & Originalidade</Link></li>
              <li><Link href="/institucional/rastreio">Entrega e Rastreio</Link></li>
              <li><Link href="/institucional/trocas">Trocas e Devoluções</Link></li>
              <li><Link href="/institucional/privacidade">Política de Privacidade (LGPD)</Link></li>
              <li><Link href="/painel">Programa de Afiliados</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold">App Amei Beauty</h4>
            <p className="text-xs text-graphite-muted">
              Instale no seu celular para acompanhar pedidos e receber avisos de comissão.
            </p>
            <button
              type="button"
              onClick={handleInstallApp}
              className="inline-flex items-center gap-2 bg-sage text-white text-xs font-semibold px-4 py-2.5 rounded-full"
            >
              <Download className="w-3.5 h-3.5" /> Instalar Aplicativo
            </button>
          </div>
        </div>
      </footer>

      <CookieConsentBanner />

      <a
        href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(waText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-sage hover:bg-sage-hover text-white px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-sm font-medium hidden sm:inline">Ajuda para escolher</span>
      </a>
    </div>
  );
}
