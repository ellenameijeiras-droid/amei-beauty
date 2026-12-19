"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  Wallet,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
  Info,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";

const MIN_WITHDRAWAL = 150;

interface ReferralSale {
  id: string;
  date: string;
  customer: string;
  type: "1ª Compra (10%)" | "Recompra (5%)";
  orderValue: number;
  commission: number;
  status: "Disponível" | "Em liberação";
}

const DEMO_SALES: ReferralSale[] = [
  {
    id: "#AB-1048",
    date: "09/12/2026",
    customer: "Camila M.",
    type: "1ª Compra (10%)",
    orderValue: 320.0,
    commission: 32.0,
    status: "Disponível",
  },
  {
    id: "#AB-1042",
    date: "06/12/2026",
    customer: "Fernanda R.",
    type: "1ª Compra (10%)",
    orderValue: 160.0,
    commission: 16.0,
    status: "Disponível",
  },
  {
    id: "#AB-1035",
    date: "02/12/2026",
    customer: "Juliana S.",
    type: "Recompra (5%)",
    orderValue: 280.0,
    commission: 14.0,
    status: "Em liberação",
  },
];

export default function AffiliatePanelPage() {
  const [affiliateCode, setAffiliateCode] = useState("AMEI-VIP");
  const [pixKey, setPixKey] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);
  const [withdrawError, setWithdrawError] = useState("");

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://ameibeauty.com.br";

  const storeLink = `${baseUrl}/?ref=${affiliateCode}`;

  const availableBalance = DEMO_SALES.filter(
    (s) => s.status === "Disponível"
  ).reduce((acc, cur) => acc + cur.commission, 0);

  const pendingBalance = DEMO_SALES.filter(
    (s) => s.status === "Em liberação"
  ).reduce((acc, cur) => acc + cur.commission, 0);

  const canWithdraw = availableBalance >= MIN_WITHDRAWAL;
  const missingForWithdraw = Math.max(0, MIN_WITHDRAWAL - availableBalance);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleWithdrawRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setWithdrawError("");

    if (!canWithdraw) {
      setWithdrawError(
        `O saque mínimo é de R$ ${MIN_WITHDRAWAL.toFixed(2).replace(".", ",")}.`
      );
      return;
    }

    if (!pixKey.trim()) return;
    setWithdrawSuccess(true);
    setTimeout(() => setWithdrawSuccess(false), 4000);
  };

  return (
    <SiteShell>
      {/* Cabeçalho Editorial do Programa */}
      <section className="w-full bg-gradient-to-b from-cream via-surface to-surface border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-10 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">
              <Award className="w-3.5 h-3.5 text-sage" /> Programa Oficial de Parcerias
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-graphite leading-tight">
              Painel da Afiliada Amei
            </h1>
            <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
              Compartilhe sua curadoria favorita e receba{" "}
              <strong className="text-graphite">10% na 1ª compra</strong> de cada
              cliente indicada e{" "}
              <strong className="text-graphite">5% nas recompras</strong> feitas
              dentro da janela de cookie de 30 dias.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-rose-soft text-graphite text-xs font-semibold px-4 py-2 rounded-full border border-taupe-light">
              <Clock className="w-3.5 h-3.5 text-sage" /> Cookie ativo: 30 dias
            </span>
            <span className="inline-flex items-center gap-2 bg-white text-graphite text-xs font-semibold px-4 py-2 rounded-full border border-taupe-light">
              <ShieldCheck className="w-3.5 h-3.5 text-clay" /> 1ª compra: 10% • Recompra: 5%
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Cards de Indicadores Financeiros */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-taupe-light rounded-2xl p-6 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-graphite-muted">
              <span className="text-xs font-bold uppercase tracking-wider">
                Disponível para Pix
              </span>
              <Wallet className="w-4 h-4 text-sage" />
            </div>
            <p className="text-3xl font-bold text-sage">
              R$ {availableBalance.toFixed(2).replace(".", ",")}
            </p>
            <p className="text-xs text-graphite-muted">
              Saque mínimo: R$ {MIN_WITHDRAWAL.toFixed(2).replace(".", ",")}
            </p>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-6 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-graphite-muted">
              <span className="text-xs font-bold uppercase tracking-wider">
                Em Liberação
              </span>
              <Clock className="w-4 h-4 text-clay" />
            </div>
            <p className="text-3xl font-bold text-graphite">
              R$ {pendingBalance.toFixed(2).replace(".", ",")}
            </p>
            <p className="text-xs text-graphite-muted">
              Liberado 7 dias após a entrega (CDC)
            </p>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-6 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-graphite-muted">
              <span className="text-xs font-bold uppercase tracking-wider">
                Clientes Indicados
              </span>
              <Users className="w-4 h-4 text-sage" />
            </div>
            <p className="text-3xl font-bold text-graphite">14</p>
            <p className="text-xs text-graphite-muted">
              Ativos na janela de 30 dias
            </p>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-6 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-graphite-muted">
              <span className="text-xs font-bold uppercase tracking-wider">
                Conversão do Link
              </span>
              <TrendingUp className="w-4 h-4 text-clay" />
            </div>
            <p className="text-3xl font-bold text-graphite">6,8%</p>
            <p className="text-xs text-graphite-muted">128 cliques nos últimos 30d</p>
          </div>
        </div>

        {/* Gerador de Link & Saque Pix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Link de Divulgação */}
          <div className="lg:col-span-7 bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-clay">
                  Ferramenta de Divulgação
                </span>
                <h2 className="font-serif text-2xl font-semibold text-graphite">
                  Seu Link Exclusivo de Indicação
                </h2>
              </div>

              {/* Personalizar Código */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                  Seu código de afiliada:
                </label>
                <input
                  type="text"
                  value={affiliateCode}
                  onChange={(e) =>
                    setAffiliateCode(
                      e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, "")
                    )
                  }
                  placeholder="EX: SEUNOME10"
                  className="w-full sm:w-64 bg-cream border border-taupe-light rounded-xl px-4 py-2.5 text-sm font-bold text-graphite focus:outline-none focus:border-sage"
                />
              </div>

              {/* Link da Loja */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-graphite">
                  Link para clientes (vitrine completa com cookie de 30 dias):
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    readOnly
                    value={storeLink}
                    className="flex-1 bg-surface border border-taupe-light rounded-xl px-4 py-3 text-xs sm:text-sm text-graphite-muted"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(storeLink)}
                    className="inline-flex items-center justify-center gap-2 bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition shrink-0"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4" /> Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" /> Copiar link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-cream border border-taupe-light/80 rounded-2xl p-4 text-xs text-graphite-muted flex items-start gap-2.5">
              <Info className="w-4 h-4 text-clay shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                A comissão é calculada sobre o{" "}
                <strong className="text-graphite">valor líquido dos produtos</strong>{" "}
                (sem frete e já descontados cupons promocionais ou cashback).
              </p>
            </div>
          </div>

          {/* Solicitação de Saque via Pix */}
          <div className="lg:col-span-5 bg-rose-soft/50 border border-taupe-light rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sage">
                Resgate via Pix
              </span>
              <h2 className="font-serif text-2xl font-semibold text-graphite">
                Solicitar Saque via Pix
              </h2>
              <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed">
                Saque mínimo de{" "}
                <strong className="text-graphite">
                  R$ {MIN_WITHDRAWAL.toFixed(2).replace(".", ",")}
                </strong>
                . Transferência enviada em até 24 horas úteis após a solicitação.
              </p>
            </div>

            <form onSubmit={handleWithdrawRequest} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                  Sua Chave Pix (CPF, E-mail ou Celular)
                </label>
                <input
                  type="text"
                  required
                  value={pixKey}
                  onChange={(e) => setPixKey(e.target.value)}
                  placeholder="Digite sua chave Pix"
                  className="w-full bg-white border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                />
              </div>

              <button
                type="submit"
                disabled={!canWithdraw}
                className={`w-full font-semibold py-3.5 rounded-full text-sm flex items-center justify-center gap-2 shadow-sm transition ${
                  canWithdraw
                    ? "bg-sage hover:bg-sage-hover text-white cursor-pointer"
                    : "bg-taupe-light/80 text-graphite-muted cursor-not-allowed"
                }`}
              >
                {canWithdraw ? (
                  <>
                    Solicitar R$ {availableBalance.toFixed(2).replace(".", ",")} no Pix{" "}
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Faltam R$ {missingForWithdraw.toFixed(2).replace(".", ",")} para o saque mínimo
                  </>
                )}
              </button>

              {withdrawError && (
                <p className="text-xs font-semibold text-red-600 text-center">
                  {withdrawError}
                </p>
              )}

              {withdrawSuccess && (
                <div className="flex items-center gap-2 text-xs font-semibold text-sage bg-white border border-sage/30 p-3 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Solicitação registrada! Seu Pix será processado em até 24h úteis.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Extrato de Comissões */}
        <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-graphite">
                Extrato de Indicações
              </h2>
              <p className="text-xs text-graphite-muted">
                Acompanhe suas vendas diretas (10% na 1ª compra e 5% nas recompras).
              </p>
            </div>
            <Link
              href="/categoria/todos"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" /> Ver produtos para divulgar
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-taupe-light text-[11px] font-bold uppercase tracking-wider text-graphite-muted">
                  <th className="py-3 pr-4">Pedido</th>
                  <th className="py-3 px-4">Data</th>
                  <th className="py-3 px-4">Cliente</th>
                  <th className="py-3 px-4">Tipo</th>
                  <th className="py-3 px-4">Valor Pedido</th>
                  <th className="py-3 px-4">Comissão</th>
                  <th className="py-3 pl-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-taupe-light/60 text-xs sm:text-sm">
                {DEMO_SALES.map((sale) => (
                  <tr key={sale.id} className="hover:bg-cream/50 transition">
                    <td className="py-3.5 pr-4 font-bold text-graphite">
                      {sale.id}
                    </td>
                    <td className="py-3.5 px-4 text-graphite-muted">
                      {sale.date}
                    </td>
                    <td className="py-3.5 px-4 text-graphite">{sale.customer}</td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-medium text-clay">
                        {sale.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-graphite">
                      R$ {sale.orderValue.toFixed(2).replace(".", ",")}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-sage">
                      + R$ {sale.commission.toFixed(2).replace(".", ",")}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold ${
                          sale.status === "Disponível"
                            ? "bg-sage/15 text-sage"
                            : "bg-rose-soft text-clay"
                        }`}
                      >
                        {sale.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regras do Programa */}
        <div className="bg-cream/70 border border-taupe-light/70 rounded-2xl p-5 sm:p-6 text-xs text-graphite-muted space-y-2">
          <p className="font-bold text-graphite uppercase tracking-wider text-[11px]">
            Regras de Comissionamento e Liberação
          </p>
          <p>
            • <strong className="text-graphite">Comissões:</strong> 10% na 1ª compra da
            cliente indicada e 5% em recompras realizadas dentro da janela de cookie.
          </p>
          <p>
            • <strong className="text-graphite">Cookie de 30 dias:</strong> atribuído
            pelo seu link exclusivo, não renovável automaticamente após o prazo.
          </p>
          <p>
            • <strong className="text-graphite">Base de cálculo:</strong> aplicada
            sobre o valor líquido dos produtos (desconsiderando frete, cupons
            promocionais e resgate de cashback).
          </p>
          <p>
            • <strong className="text-graphite">Prazo de liberação (CDC):</strong> as
            comissões ficam disponíveis exatamente{" "}
            <strong className="text-graphite">7 dias corridos após a entrega confirmada</strong>{" "}
            do pedido, em conformidade com o direito legal de arrependimento previsto no
            Art. 49 do Código de Defesa do Consumidor.
          </p>
          <p>
            • <strong className="text-graphite">Saque mínimo:</strong> R$ 150,00 via
            Pix, processado em até 24 horas úteis.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
