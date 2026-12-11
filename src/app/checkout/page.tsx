"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  ArrowLeft,
  Trash2,
  Plus,
  Minus,
  Tag,
  Truck,
  QrCode,
  CreditCard,
  CheckCircle2,
  Copy,
  Check,
  Award,
  ShoppingBag,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { useStore } from "@/context/StoreContext";

const VALID_COUPONS: Record<string, { discountPercent: number; label: string }> = {
  ROTINA10: { discountPercent: 10, label: "10% OFF — Diagnóstico de Rotina" },
  AMEI10: { discountPercent: 10, label: "10% OFF — Primeira Compra" },
  VIP15: { discountPercent: 15, label: "15% OFF — Cliente VIP" },
};

export default function CheckoutPage() {
  const { cart, updateQty, removeFromCart, clearCart } = useStore();

  // Dados do cliente e entrega
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [phone, setPhone] = useState("");
  const [cep, setCep] = useState("");
  const [street, setStreet] = useState("");
  const [number, setNumber] = useState("");
  const [complement, setComplement] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [cityState, setCityState] = useState("");

  // Cupom, Afiliada e Pagamento
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [affiliateRef, setAffiliateRef] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");

  // Dados do cartão (simulação visual segura)
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [installments, setInstallments] = useState(3);

  // Estado de finalização
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [copiedPix, setCopiedPix] = useState(false);

  // Cálculos de subtotal, frete e descontos
  const subtotalPix = useMemo(
    () => cart.reduce((sum, item) => sum + item.pricePix * item.quantity, 0),
    [cart]
  );
  const subtotalCard = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceCard * item.quantity, 0),
    [cart]
  );

  const baseSubtotal = paymentMethod === "pix" ? subtotalPix : subtotalCard;

  const freeShippingThreshold = 299;
  const shippingCost = useMemo(() => {
    if (baseSubtotal === 0 || baseSubtotal >= freeShippingThreshold) return 0;
    return cep.replace(/\D/g, "").length === 8 ? 18.9 : 22.9;
  }, [baseSubtotal, cep]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || !VALID_COUPONS[appliedCoupon]) return 0;
    return (baseSubtotal * VALID_COUPONS[appliedCoupon].discountPercent) / 100;
  }, [appliedCoupon, baseSubtotal]);

  const finalTotal = Math.max(0, baseSubtotal - discountAmount + shippingCost);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (VALID_COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError("");
    } else {
      setCouponError("Cupom inválido ou expirado. Tente ROTINA10.");
    }
  };

  const handleFinishOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const generated = `#AB-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderCode(generated);
    setOrderSubmitted(true);
    clearCart();
  };

  const pixCopyPasteCode =
    "00020126580014BR.GOV.BCB.PIX0136ameibeauty-pagamentos@ameibeauty.com.br5204000053039865802BR5913AMEI BEAUTY6014BELO HORIZONTE62070503***6304A1B2";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixCopyPasteCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  // Tela de Pedido Confirmado
  if (orderSubmitted) {
    return (
      <SiteShell>
        <section className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
          <div className="bg-white border border-taupe-light rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-sage/15 text-sage flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-clay">
                Pedido {orderCode} Confirmado
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite">
                Obrigada pela sua confiança, {fullName.split(" ")[0] || "Cliente"}!
              </h1>
              <p className="text-sm text-graphite-muted max-w-lg mx-auto leading-relaxed">
                Enviamos os detalhes da sua compra e o código de rastreamento para{" "}
                <strong className="text-graphite">{email || "seu e-mail"}</strong>.
              </p>
            </div>

            {paymentMethod === "pix" && (
              <div className="bg-cream border border-taupe-light rounded-2xl p-6 max-w-md mx-auto space-y-4">
                <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-sage">
                  <QrCode className="w-4 h-4" /> Pagamento Instantâneo via Pix
                </div>
                <p className="text-2xl font-bold text-graphite">
                  R$ {finalTotal.toFixed(2).replace(".", ",")}
                </p>
                <p className="text-xs text-graphite-muted">
                  Copie o código Pix abaixo e pague no aplicativo do seu banco para
                  liberar o envio imediato:
                </p>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                >
                  {copiedPix ? (
                    <>
                      <Check className="w-4 h-4" /> Código Pix copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copiar código Pix Copia e Cola
                    </>
                  )}
                </button>
              </div>
            )}

            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-graphite text-white font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-full hover:opacity-90 transition"
              >
                Continuar explorando a Amei Beauty
              </Link>
            </div>
          </div>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      {/* Topo de Segurança */}
      <section className="w-full bg-cream border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-muted hover:text-sage transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar e continuar comprando
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold text-graphite">
            <Lock className="w-4 h-4 text-sage" />
            <span>Ambiente 100% Criptografado • Compra Segura Amei Beauty</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        {cart.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white border border-taupe-light rounded-3xl p-12 text-center space-y-5">
            <ShoppingBag className="w-10 h-10 text-clay mx-auto" />
            <h1 className="font-serif text-3xl font-semibold text-graphite">
              Sua sacola está vazia
            </h1>
            <p className="text-sm text-graphite-muted">
              Explore nossa curadoria internacional de skincare, haircare e
              perfumaria árabe para montar sua rotina.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/categoria/todos"
                className="bg-sage text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
              >
                Explorar catálogo
              </Link>
              <Link
                href="/quiz"
                className="bg-rose-soft text-graphite font-semibold text-xs sm:text-sm px-6 py-3 rounded-full"
              >
                Fazer diagnóstico de rotina
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleFinishOrder}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* COLUNA ESQUERDA: DADOS PESSOAIS, ENTREGA E PAGAMENTO */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Dados Pessoais */}
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-sage text-white text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-graphite">
                    Dados Pessoais
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Como está no seu documento"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      E-mail para rastreamento *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@exemplo.com"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(11) 99999-9999"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      CPF (para emissão de Nota Fiscal) *
                    </label>
                    <input
                      type="text"
                      required
                      value={cpf}
                      onChange={(e) => setCpf(e.target.value)}
                      placeholder="000.000.000-00"
                      className="w-full sm:w-64 bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Endereço de Entrega */}
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-sage text-white text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-graphite">
                    Endereço de Entrega
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      CEP *
                    </label>
                    <input
                      type="text"
                      required
                      value={cep}
                      onChange={(e) => setCep(e.target.value)}
                      placeholder="00000-000"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Rua / Avenida *
                    </label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Nome da rua"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Número *
                    </label>
                    <input
                      type="text"
                      required
                      value={number}
                      onChange={(e) => setNumber(e.target.value)}
                      placeholder="123"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Complemento
                    </label>
                    <input
                      type="text"
                      value={complement}
                      onChange={(e) => setComplement(e.target.value)}
                      placeholder="Apto, bloco, casa..."
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Bairro *
                    </label>
                    <input
                      type="text"
                      required
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Seu bairro"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>

                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                      Cidade / UF *
                    </label>
                    <input
                      type="text"
                      required
                      value={cityState}
                      onChange={(e) => setCityState(e.target.value)}
                      placeholder="Belo Horizonte / MG"
                      className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Forma de Pagamento */}
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-sage text-white text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-graphite">
                    Pagamento
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("pix")}
                    className={`p-4 rounded-2xl border-2 text-left transition flex items-center gap-3.5 ${
                      paymentMethod === "pix"
                        ? "border-sage bg-rose-soft/30"
                        : "border-taupe-light hover:border-sage"
                    }`}
                  >
                    <QrCode className="w-6 h-6 text-sage shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-graphite">
                        Pix Instantâneo
                      </p>
                      <p className="text-xs text-sage font-semibold">
                        Desconto especial à vista + envio prioritário
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 rounded-2xl border-2 text-left transition flex items-center gap-3.5 ${
                      paymentMethod === "card"
                        ? "border-sage bg-rose-soft/30"
                        : "border-taupe-light hover:border-sage"
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-clay shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-graphite">
                        Cartão de Crédito
                      </p>
                      <p className="text-xs text-graphite-muted">
                        Em até 3x sem juros
                      </p>
                    </div>
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 pt-2 border-t border-taupe-light">
                    <div className="sm:col-span-6 space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                        Número do Cartão *
                      </label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                      />
                    </div>

                    <div className="sm:col-span-6 space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                        Nome impresso no cartão *
                      </label>
                      <input
                        type="text"
                        required
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                        placeholder="NOME COMPLETO"
                        className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                        Validade *
                      </label>
                      <input
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/AA"
                        className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                        CVV *
                      </label>
                      <input
                        type="text"
                        required
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="123"
                        className="w-full bg-cream border border-taupe-light rounded-xl px-4 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-graphite">
                        Parcelas
                      </label>
                      <select
                        value={installments}
                        onChange={(e) => setInstallments(Number(e.target.value))}
                        className="w-full bg-cream border border-taupe-light rounded-xl px-3 py-3 text-sm text-graphite focus:outline-none focus:border-sage"
                      >
                        <option value={1}>
                          1x de R$ {finalTotal.toFixed(2).replace(".", ",")}
                        </option>
                        <option value={2}>
                          2x de R$ {(finalTotal / 2).toFixed(2).replace(".", ",")}
                        </option>
                        <option value={3}>
                          3x de R$ {(finalTotal / 3).toFixed(2).replace(".", ",")}
                        </option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* COLUNA DIREITA: RESUMO DA SACOLA, CUPOM & AFILIADA */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-6">
              <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
                <h2 className="font-serif text-2xl font-semibold text-graphite">
                  Resumo do Pedido ({cart.length})
                </h2>

                {/* Barra de Frete Grátis */}
                <div className="bg-rose-soft/50 border border-taupe-light rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-graphite">
                    <Truck className="w-4 h-4 text-sage shrink-0" />
                    {baseSubtotal >= freeShippingThreshold ? (
                      <span className="text-sage">
                        Parabéns! Você ganhou <strong>Frete Grátis</strong>.
                      </span>
                    ) : (
                      <span>
                        Faltam{" "}
                        <strong>
                          R${" "}
                          {(freeShippingThreshold - baseSubtotal)
                            .toFixed(2)
                            .replace(".", ",")}
                        </strong>{" "}
                        para <strong>Frete Grátis</strong>
                      </span>
                    )}
                  </div>
                  <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sage transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          (baseSubtotal / freeShippingThreshold) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Lista de Itens */}
                <div className="divide-y divide-taupe-light/60 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => {
                    const unitPrice =
                      paymentMethod === "pix" ? item.pricePix : item.priceCard;
                    return (
                      <div
                        key={item.variantId}
                        className="py-3.5 flex items-center gap-3.5"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="w-16 h-20 object-cover rounded-xl border border-taupe-light bg-white shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <p className="font-serif font-semibold text-sm text-graphite line-clamp-1">
                            {item.productName}
                          </p>
                          <p className="text-xs text-graphite-muted">
                            {item.variantName}
                          </p>
                          <p className="text-sm font-bold text-sage">
                            R${" "}
                            {(unitPrice * item.quantity)
                              .toFixed(2)
                              .replace(".", ",")}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.variantId)}
                            aria-label="Remover item"
                            className="text-graphite-muted hover:text-clay transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="flex items-center border border-taupe-light rounded-full bg-cream">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.variantId, item.quantity - 1)
                              }
                              className="p-1.5 text-graphite hover:text-sage"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-graphite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.variantId, item.quantity + 1)
                              }
                              className="p-1.5 text-graphite hover:text-sage"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Cupom de Desconto */}
                <div className="space-y-2 pt-2 border-t border-taupe-light">
                  <label className="text-xs font-bold uppercase tracking-wider text-graphite flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-clay" /> Cupom de Desconto
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Ex: ROTINA10"
                      className="flex-1 bg-cream border border-taupe-light rounded-xl px-3.5 py-2.5 text-xs sm:text-sm uppercase text-graphite focus:outline-none focus:border-sage"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-graphite text-white font-semibold text-xs px-4 py-2.5 rounded-xl hover:opacity-90 transition"
                    >
                      Aplicar
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-xs text-clay font-medium">{couponError}</p>
                  )}
                  {appliedCoupon && VALID_COUPONS[appliedCoupon] && (
                    <p className="text-xs text-sage font-semibold">
                      ✓ {VALID_COUPONS[appliedCoupon].label} aplicado!
                    </p>
                  )}
                </div>

                {/* Código da Consultora / Afiliada */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-graphite-muted flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-sage" /> Código da Consultora
                    (opcional)
                  </label>
                  <input
                    type="text"
                    value={affiliateRef}
                    onChange={(e) =>
                      setAffiliateRef(e.target.value.toUpperCase())
                    }
                    placeholder="Ex: AMEI-VIP"
                    className="w-full bg-cream border border-taupe-light rounded-xl px-3.5 py-2 text-xs uppercase text-graphite focus:outline-none focus:border-sage"
                  />
                </div>

                {/* Totais */}
                <div className="space-y-2 border-t border-taupe-light pt-4 text-xs sm:text-sm">
                  <div className="flex justify-between text-graphite-muted">
                    <span>Subtotal</span>
                    <span>
                      R$ {baseSubtotal.toFixed(2).replace(".", ",")}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-sage font-semibold">
                      <span>Desconto ({appliedCoupon})</span>
                      <span>
                        - R$ {discountAmount.toFixed(2).replace(".", ",")}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-graphite-muted">
                    <span>Frete</span>
                    <span>
                      {shippingCost === 0 ? (
                        <strong className="text-sage">Grátis</strong>
                      ) : (
                        `R$ ${shippingCost.toFixed(2).replace(".", ",")}`
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline pt-3 border-t border-taupe-light">
                    <span className="font-bold text-graphite text-base">
                      Total
                    </span>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-sage">
                        R$ {finalTotal.toFixed(2).replace(".", ",")}
                      </p>
                      <p className="text-[11px] text-graphite-muted">
                        {paymentMethod === "pix"
                          ? "Pagamento instantâneo no Pix"
                          : `ou em até ${installments}x sem juros`}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-4 rounded-full text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition"
                >
                  <ShieldCheck className="w-5 h-5" /> Finalizar Compra Segura
                </button>
              </div>
            </div>
          </form>
        )}
      </section>
    </SiteShell>
  );
}
