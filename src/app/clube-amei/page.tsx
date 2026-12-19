"use client";

import Link from "next/link";
import {
  Crown,
  Sparkles,
  Truck,
  Gift,
  Percent,
  Check,
  ArrowRight,
  MessageCircle,
  Star,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";

const GOLD_BENEFITS = [
  "Acesso antecipado a lançamentos de skincare coreano e perfumes árabes",
  "5% de cashback em compras (validade de 6 meses, resgate limitado por pedido)",
  "Cupom mensal de 10% OFF em compras acima de R$ 299 (itens selecionados)",
  "Atendimento prioritário para dúvidas de rotina via WhatsApp",
];

const BLACK_BENEFITS = [
  "Tudo do nível Gold incluso",
  "10% de cashback em compras (validade de 6 meses, resgate limitado por pedido)",
  "Frete grátis em pedidos acima de R$ 199",
  "Consultoria personalizada de skincare e haircare 1:1",
  "Amostras exclusivas em cada pedido",
  "Convite para pré-vendas fechadas e edições limitadas",
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Compre na Amei Beauty",
    description:
      "Cada compra na loja acumula pontos automaticamente no seu CPF ou e-mail cadastrado.",
  },
  {
    step: "2",
    title: "Suba de nível",
    description:
      "Ao atingir R$ 1.500 acumulados você entra no Gold. A partir de R$ 3.000 você vira membro Black.",
  },
  {
    step: "3",
    title: "Aproveite seus benefícios",
    description:
      "Use seu cashback (válido por 6 meses) e vantagens diretamente nos próximos pedidos.",
  },
];

export default function ClubeAmeiPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="w-full bg-gradient-to-b from-[#FBF0EC] to-cream border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-14 sm:py-20 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white border border-clay/30 text-clay text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
            <Crown className="w-3.5 h-3.5" /> Programa de Fidelidade
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-graphite max-w-2xl mx-auto leading-tight">
            Clube Amei Gold &amp; Black
          </h1>

          <p className="text-sm sm:text-base text-graphite-muted max-w-xl mx-auto leading-relaxed">
            Quanto mais você cuida da sua rotina de beleza, mais vantagens exclusivas
            você desbloqueia — de cashback e frete grátis até consultoria personalizada
            e amostras exclusivas.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/categoria/todos"
              className="inline-flex items-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full transition"
            >
              Começar a acumular pontos <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 bg-white hover:bg-rose-soft text-graphite border border-taupe-light font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full transition"
            >
              <Sparkles className="w-4 h-4 text-clay" /> Montar minha rotina
            </Link>
          </div>
        </div>
      </section>

      {/* Destaques rápidos */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-taupe-light rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-graphite">Cashback real</h2>
              <p className="text-xs text-graphite-muted mt-0.5">
                5% no Gold e 10% no Black, com validade de 6 meses para usar nas próximas compras.
              </p>
            </div>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-clay/15 text-clay flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-graphite">Frete grátis</h2>
              <p className="text-xs text-graphite-muted mt-0.5">
                Para membros Black em pedidos acima de R$ 199.
              </p>
            </div>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-rose-soft text-clay flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-graphite">Amostras exclusivas</h2>
              <p className="text-xs text-graphite-muted mt-0.5">
                Amostras selecionadas para você conhecer novos produtos nos seus pedidos.
              </p>
            </div>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-sm text-graphite">Acesso antecipado</h2>
              <p className="text-xs text-graphite-muted mt-0.5">
                Compre lançamentos e reposições antes de todo mundo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparativo Gold vs Black */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Gold */}
          <div className="bg-white border-2 border-clay/40 rounded-3xl p-7 sm:p-9 space-y-6 shadow-xs">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-clay">
                  Nível Gold
                </span>
                <h2 className="font-serif text-3xl font-semibold text-graphite mt-1">
                  Amei Gold
                </h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#FBF0EC] text-clay flex items-center justify-center shrink-0">
                <Crown className="w-6 h-6" />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-graphite-muted border-y border-taupe-light/70 py-3">
              Desbloqueado a partir de <strong className="text-graphite">R$ 1.500</strong> em compras acumuladas.
            </p>

            <ul className="space-y-3">
              {GOLD_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-graphite">
                  <Check className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/categoria/todos"
              className="w-full inline-flex items-center justify-center gap-2 bg-rose-soft hover:bg-clay text-graphite hover:text-white font-semibold text-sm py-3.5 rounded-full transition"
            >
              Explorar produtos
            </Link>
          </div>

          {/* Card Black */}
          <div className="bg-graphite text-white border-2 border-graphite rounded-3xl p-7 sm:p-9 space-y-6 shadow-md">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5B89B]">
                  Nível Máximo
                </span>
                <h2 className="font-serif text-3xl font-semibold text-white mt-1">
                  Amei Black
                </h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#E5B89B] flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/80 border-y border-white/15 py-3">
              Desbloqueado a partir de <strong className="text-white">R$ 3.000</strong> em compras acumuladas.
            </p>

            <ul className="space-y-3">
              {BLACK_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-white/95">
                  <Check className="w-4 h-4 text-[#E5B89B] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/categoria/todos"
              className="w-full inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-sm py-3.5 rounded-full transition"
            >
              Quero ser Amei Black <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Como funciona + Regras de uso */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="bg-white border border-taupe-light rounded-3xl p-7 sm:p-10 space-y-8">
          <div className="text-center space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-clay">
              Simples e automático
            </span>
            <h2 className="font-serif text-3xl font-semibold text-graphite">
              Como funciona o Clube
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="bg-cream border border-taupe-light/70 rounded-2xl p-5 space-y-2.5">
                <span className="w-8 h-8 rounded-full bg-sage text-white text-xs font-bold flex items-center justify-center">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl font-semibold text-graphite">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-cream/70 border border-taupe-light/70 rounded-2xl p-5 text-xs text-graphite-muted space-y-1.5">
            <p className="font-bold text-graphite uppercase tracking-wider text-[11px]">
              Regras de uso dos benefícios
            </p>
            <p>
              • Os benefícios do Clube não são cumulativos entre si: o cupom mensal de 10% OFF não se soma a outros cupons promocionais nem ao resgate de cashback no mesmo pedido.
            </p>
            <p>
              • O cashback (5% Gold e 10% Black) tem validade de 6 meses após a confirmação do pedido, com resgate limitado a parte do valor de cada nova compra.
            </p>
            <p>
              • O frete grátis do nível Black é válido para pedidos a partir de R$ 199.
            </p>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs sm:text-sm text-graphite-muted mb-3">
              Dúvidas sobre seus pontos ou quer saber seu nível atual?
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sage hover:underline"
            >
              <MessageCircle className="w-4 h-4" /> Falar com o atendimento Amei Beauty
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
