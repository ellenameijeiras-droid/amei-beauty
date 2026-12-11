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
  Share2,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";

interface ReferralSale {
  id: string;
  date: string;
  customer: string;
  level: "Nível 1 (Direto)" | "Nível 2 (Rede)";
  orderValue: number;
  commission: number;
  status: "Disponível" | "Em liberação";
}

const DEMO_SALES: ReferralSale[] = [
  {
    id: "#AB-1048",
    date: "09/12/2026",
    customer: "Camila M.",
    level: "Nível 1 (Direto)",
    orderValue: 320.0,
    commission: 48.0,
    status: "Disponível",
  },
  {
    id: "#AB-1042",
    date: "06/12/2026",
    customer: "Fernanda R.",
    level: "Nível 1 (Direto)",
    orderValue: 160.0,
    commission: 24.0,
    status: "Disponível",
  },
  {
    id: "#AB-1035",
    date: "02/12/2026",
    customer: "Juliana S. (via indicada)",
    level: "Nível 2 (Rede)",
    orderValue: 280.0,
    commission: 14.0,
    status: "Em liberação",
  },
];

export default function AffiliatePanelPage() {
  const [affiliateCode, setAffiliateCode] = useState("AMEI-VIP");
  const [pixKey, setPixKey] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://ameibeauty.com.br";

  const storeLink = `${baseUrl}/?ref=${affiliateCode}`;
  const networkInviteLink = `${baseUrl}/painel?convite=${affiliateCode}`;

  const availableBalance = DEMO_SALES.filter((s) => s.status === "Disponível").reduce(
    (acc, cur) => acc + cur.commission,
    0
  );
  const pendingBalance = DEMO_SALES.filter((s) => s.status === "Em liberação").reduce(
    (acc, cur) => acc + cur.commission,
    0
  );

  const handleCopy = (text: string, type: "store" | "invite") => {
    navigator.clipboard.writeText(text);
    if (type === "store") {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } else {
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2500);
    }
  };

  const handleWithdrawRequest = (e: React.FormEvent) => {
    e.preventDefault();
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
              Compartilhe sua curadoria favorita e receba comissões em todas as
              compras dos seus clientes durante{" "}
              <strong className="text-graphite">180 dias renováveis</strong>, além de
              bônus sobre a rede em 2 níveis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-rose-soft text-graphite text-xs font-semibold px-4 py-2 rounded-full border border-taupe-light">
              <Clock className="w-3.5 h-3.5 text-sage" /> Cookie ativo: 180 dias
            </span>
            <span className="inline-flex items-center gap-2 bg-white text-graphite text-xs font-semibold px-4 py-2 rounded-full border border-taupe-light">
              <ShieldCheck className="w-3.5 h-3.5 text-clay" /> Nível 1: 15% • Nível 2: 5%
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
            <p className="text-xs text-graphite-muted">Saque imediato sem taxa</p>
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
              Pedidos recentes em entrega
            </p>
          </div>

          <div className="bg-white border border-taupe-light rounded-2xl p-6 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-graphite-muted">
              <span className="text-xs font-bold uppercase tracking-wider">
                Clientes Fidelizados
              </span>
              <Users className="w-4 h-4 text-sage" />
            </div>
            <p className="text-3xl font-bold text-graphite">14</p>
            <p className="text-xs text-graphite-muted">
              Ativos na janela de 180 dias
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

        {/* Gerador de Links & Saque Pix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Links de Divulgação */}
          <div className="lg:col-span-7 bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-clay">
                Ferramentas de Divulgação
              </span>
              <h2 className="font-serif text-2xl font-semibold text-graphite">
                Seus Links Exclusivos de Indicação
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
                1. Link para clientes (Vitrine completa com atribuição de 180 dias):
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
                  onClick={() => handleCopy(storeLink, "store")}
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

            {/* Link de Convite Rede Nível 2 */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-graphite">
                2. Link para convidar novas afiliadas (Ganhe 5% sobre as vendas da
                sua equipe):
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  readOnly
                  value={networkInviteLink}
                  className="flex-1 bg-surface border border-taupe-light rounded-xl px-4 py-3 text-xs sm:text-sm text-graphite-muted"
                />
                <button
                  type="button"
                  onClick={() => handleCopy(networkInviteLink, "invite")}
                  className="inline-flex items-center justify-center gap-2 bg-clay text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition shrink-0"
                >
                  {copiedInvite ? (
                    <>
                      <Check className="w-4 h-4" /> Copiado!
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" /> Convidar afiliada
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Solicitação de Saque via Pix */}
          <div className="lg:col-span-5 bg-rose-soft/50 border border-taupe-light rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-sage">
                Resgate Rápido
              </span>
              <h2 className="font-serif text-2xl font-semibold text-graphite">
                Solicitar Saque via Pix
              </h2>
              <p className="text-xs sm:text-sm text-graphite-muted leading-relaxed">
                Transferência enviada diretamente para a sua chave Pix cadastrada
                em até 24 horas úteis.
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
                className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3.5 rounded-full text-sm flex items-center justify-center gap-2 shadow-sm transition"
              >
                Solicitar R$ {availableBalance.toFixed(2).replace(".", ",")} no Pix{" "}
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {withdrawSuccess && (
                <div className="flex items-center gap-2 text-xs font-semibold text-sage bg-white border border-sage/30 p-3 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Solicitação registrada! Seu Pix será processado em breve.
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
                Extrato de Indicações & Rede
              </h2>
              <p className="text-xs text-graphite-muted">
                Acompanhe suas vendas diretas (Nível 1) e de afiliadas indicadas
                (Nível 2).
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
                  <th className="py-3 px-4">Origem</th>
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
                        {sale.level}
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
      </section>
    </SiteShell>
  );
}
