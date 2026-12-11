"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  RefreshCw,
  Truck,
  Lock,
  ArrowLeft,
  Search,
  CheckCircle2,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";

interface InstitutionalContent {
  tag: string;
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

const PAGES: Record<string, InstitutionalContent> = {
  procedencia: {
    tag: "AUTENTICIDADE GARANTIDA",
    title: "Procedência & Curadoria Internacional",
    subtitle:
      "Cada fórmula comercializada pela Amei Beauty passa por rigorosa verificação de origem, lote e armazenamento climatizado.",
    sections: [
      {
        heading: "100% Original e Lacrado de Fábrica",
        body: "Trabalhamos exclusivamente com distribuidores autorizados e importação oficial de marcas consagradas da Coreia do Sul (K-Beauty), Japão (J-Beauty) e Alta Perfumaria Árabe. Todos os itens seguem em suas embalagens originais, com número de lote e validade íntegros.",
      },
      {
        heading: "Decants Fracionados com Padrão Laboratorial",
        body: "Nossos decants de perfumes árabes (5ml e 10ml) são fracionados diretamente dos frascos originais lacrados no momento do pedido, em frascos de vidro âmbar/cristal com borrifador de alta precisão para preservar integralmente as notas olfativas.",
      },
      {
        heading: "Armazenamento e Envio Protegido",
        body: "Ativos sensíveis como PDRN, peptídeos, vitamina C e essências orientais são mantidos longe de calor e luz direta, e despachados com proteção térmica e acolchoamento reforçado.",
      },
    ],
  },
  trocas: {
    tag: "COMPRA TRANQUILA",
    title: "Política de Trocas e Devoluções",
    subtitle:
      "Transparência total e respeito integral ao Código de Defesa do Consumidor.",
    sections: [
      {
        heading: "Direito de Arrependimento (7 dias corridos)",
        body: "Você tem até 7 (sete) dias corridos após o recebimento do pedido para solicitar a devolução por arrependimento. Por normas sanitárias e de segurança dermatológica, o produto deve estar sem uso, com o lacre original inviolado e na embalagem intacta.",
      },
      {
        heading: "Avaria no Transporte ou Defeito de Fabricação",
        body: "Caso seu pedido chegue com qualquer avaria na embalagem ou divergência, entre em contato com nosso atendimento em até 48 horas enviando fotos do pacote. Realizamos a substituição imediata sem nenhum custo adicional de frete.",
      },
      {
        heading: "Reembolso Ágil",
        body: "Assim que o item devolvido passa pela conferência em nosso centro de distribuição, o estorno é processado via Pix em até 24 horas úteis ou estornado diretamente na fatura do cartão.",
      },
    ],
  },
  rastreio: {
    tag: "LOGÍSTICA & ENTREGA",
    title: "Rastreamento de Pedido",
    subtitle:
      "Acompanhe cada etapa da entrega do seu ritual de beleza até a sua porta.",
    sections: [
      {
        heading: "Despacho Prioritário",
        body: "Pedidos aprovados via Pix têm liberação imediata e são despachados em até 1 dia útil. Assim que a etiqueta é gerada, você recebe o código de rastreamento no seu e-mail e WhatsApp.",
      },
      {
        heading: "Frete Grátis nas Compras Acima de R$ 299",
        body: "Para pedidos a partir de R$ 299,00, o frete é por conta da Amei Beauty para todo o Brasil.",
      },
    ],
  },
  privacidade: {
    tag: "SEGURANÇA & LGPD",
    title: "Política de Privacidade",
    subtitle:
      "Seus dados pessoais são protegidos com criptografia de ponta e utilizados exclusivamente para processar seus pedidos.",
    sections: [
      {
        heading: "Proteção de Dados e Pagamentos",
        body: "Operamos em ambiente 100% criptografado (SSL). Não armazenamos números de cartão de crédito em nossos servidores; todas as transações são processadas por instituições financeiras certificadas.",
      },
      {
        heading: "Respeito à sua Caixa de Entrada",
        body: "Você só recebe comunicações, novidades e cupons exclusivos da Amei Beauty se optar por se inscrever, podendo cancelar a assinatura a qualquer momento com um clique.",
      },
    ],
  },
};

export default function InstitutionalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [trackingCode, setTrackingCode] = useState("");
  const [trackingResult, setTrackingResult] = useState<string | null>(null);

  const page = PAGES[slug] || PAGES.procedencia;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) return;
    setTrackingResult(
      `Código ${trackingCode.toUpperCase()}: Pedido localizado em preparação no Centro de Distribuição Amei Beauty. Atualizações detalhadas enviadas por e-mail.`
    );
  };

  return (
    <SiteShell>
      {/* Cabeçalho Institucional */}
      <section className="w-full bg-gradient-to-b from-cream via-surface to-surface border-b border-taupe-light">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-sage transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar para o início
          </Link>

          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-clay pt-2">
            {page.tag}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-graphite leading-tight">
            {page.title}
          </h1>
          <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
            {page.subtitle}
          </p>

          {/* Navegação entre páginas institucionais */}
          <div className="flex flex-wrap gap-2 pt-3">
            {[
              { key: "procedencia", label: "Procedência & Originalidade", icon: ShieldCheck },
              { key: "trocas", label: "Trocas e Devoluções", icon: RefreshCw },
              { key: "rastreio", label: "Rastrear Pedido", icon: Truck },
              { key: "privacidade", label: "Privacidade & LGPD", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              const active = slug === item.key;
              return (
                <Link
                  key={item.key}
                  href={`/institucional/${item.key}`}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition ${
                    active
                      ? "bg-sage text-white"
                      : "bg-white border border-taupe-light text-graphite hover:border-sage"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conteúdo */}
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {/* Ferramenta interativa de rastreio se estiver na aba rastreio */}
        {slug === "rastreio" && (
          <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-graphite">
              Consulte seu código de rastreamento
            </h2>
            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Ex: AB123456789BR ou #AB-1048"
                className="flex-1 bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm uppercase text-graphite focus:outline-none focus:border-sage"
              />
              <button
                type="submit"
                className="bg-sage hover:bg-sage-hover text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition"
              >
                <Search className="w-4 h-4" /> Rastrear agora
              </button>
            </form>

            {trackingResult && (
              <div className="flex items-start gap-2.5 bg-rose-soft/50 border border-taupe-light p-4 rounded-2xl text-xs sm:text-sm text-graphite">
                <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                <span>{trackingResult}</span>
              </div>
            )}
          </div>
        )}

        <div className="space-y-6">
          {page.sections.map((sec, idx) => (
            <div
              key={idx}
              className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-2.5"
            >
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-graphite flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-clay shrink-0" />
                <span>{sec.heading}</span>
              </h2>
              <p className="text-sm sm:text-base text-graphite-muted leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-cream border border-taupe-light rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-clay">
              Atendimento Consultivo
            </p>
            <p className="font-serif text-xl font-semibold text-graphite">
              Ficou com alguma dúvida sobre seu pedido ou rotina?
            </p>
          </div>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center gap-2 bg-sage text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full shrink-0"
          >
            <Sparkles className="w-4 h-4" /> Fazer diagnóstico de rotina
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
