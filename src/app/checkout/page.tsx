"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Lock,
  ArrowLeft,
  QrCode,
  CreditCard,
  CheckCircle2,
  Copy,
  Check,
  ShoppingBag,
  ExternalLink,
  Sparkles,
  PlusCircle,
  Plus,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { useStore } from "@/context/StoreContext";
import { getSavedAffiliateRef } from "@/components/AffiliateTracker";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { DEMO_PRODUCTS } from "@/lib/catalog-data";

type CouponConfig = {
  label: string;
  discountPercent?: number;
  discountFixed?: number;
  minOrder?: number;
  maxDiscount?: number; // Teto máximo de desconto em R$
  onlyFullPrice?: boolean; // Bloqueia se houver item em promoção
};

const VALID_COUPONS: Record<string, CouponConfig> = {
  BEMVINDO: {
    discountPercent: 10,
    minOrder: 199,
    maxDiscount: 60,
    onlyFullPrice: true,
    label: "10% OFF — Primeira Compra (mín. R$ 199)",
  },
  ROTINA10: {
    discountPercent: 10,
    minOrder: 199,
    maxDiscount: 60,
    onlyFullPrice: true,
    label: "10% OFF — Diagnóstico de Rotina (mín. R$ 199)",
  },
  AMEI10: {
    discountPercent: 10,
    minOrder: 199,
    maxDiscount: 60,
    onlyFullPrice: true,
    label: "10% OFF — Primeira Compra (mín. R$ 199)",
  },
  VIP15: {
    discountPercent: 15,
    minOrder: 399,
    maxDiscount: 90,
    onlyFullPrice: true,
    label: "15% OFF — Cliente VIP (mín. R$ 399)",
  },
  AMEI30: {
    discountFixed: 30,
    minOrder: 299,
    label: "R$ 30,00 OFF — Cupom Progressivo",
  },
  AMEI50: {
    discountFixed: 50,
    minOrder: 499,
    label: "R$ 50,00 OFF — Cupom Progressivo",
  },
  AMEI100: {
    discountFixed: 100,
    minOrder: 999,
    label: "R$ 100,00 OFF — Cupom Progressivo",
  },
};

export default function CheckoutPage() {
  const { cart, addToCart, updateQty, removeFromCart, clearCart } = useStore();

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

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [affiliateRef, setAffiliateRef] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [installments, setInstallments] = useState(3);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [pixQrBase64, setPixQrBase64] = useState<string | null>(null);
  const [pixCopyPasteCode, setPixCopyPasteCode] = useState("");
  const [cardRedirectUrl, setCardRedirectUrl] = useState<string | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);

  useEffect(() => {
    const savedRef = getSavedAffiliateRef();
    if (savedRef) setAffiliateRef(savedRef);
  }, []);

  const subtotalPix = useMemo(
    () => cart.reduce((sum, item) => sum + item.pricePix * item.quantity, 0),
    [cart]
  );
  const subtotalCard = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceCard * item.quantity, 0),
    [cart]
  );

  // Sugestões leves: até 3 produtos que ainda NÃO estão no carrinho
  const suggestedProducts = useMemo(() => {
    const cartSlugs = new Set(cart.map((item) => item.productSlug));
    return DEMO_PRODUCTS.filter((p) => !cartSlugs.has(p.slug)).slice(0, 3);
  }, [cart]);

  const baseSubtotal = paymentMethod === "pix" ? subtotalPix : subtotalCard;
  const freeShippingThreshold = 299;

  const missingForFreeShipping = Math.max(0, freeShippingThreshold - baseSubtotal);
  const missingForAmei50 = Math.max(0, 499 - baseSubtotal);

  const shippingCost = useMemo(() => {
    if (baseSubtotal === 0 || baseSubtotal >= freeShippingThreshold) return 0;
    return cep.replace(/\D/g, "").length === 8 ? 18.9 : 22.9;
  }, [baseSubtotal, cep]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || !VALID_COUPONS[appliedCoupon]) return 0;
    const config = VALID_COUPONS[appliedCoupon];
    if (config.minOrder && baseSubtotal < config.minOrder) return 0;

    let rawDiscount = 0;
    if (config.discountFixed) {
      rawDiscount = config.discountFixed;
    } else if (config.discountPercent) {
      rawDiscount = (baseSubtotal * config.discountPercent) / 100;
    }

    if (config.maxDiscount) {
      return Math.min(rawDiscount, config.maxDiscount);
    }
    return rawDiscount;
  }, [appliedCoupon, baseSubtotal]);

  const finalTotal = Math.max(0, baseSubtotal - discountAmount + shippingCost);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const config = VALID_COUPONS[code];

    if (!config) {
      setAppliedCoupon(null);
      setCouponError("Cupom inválido ou expirado. Tente BEMVINDO ou ROTINA10.");
      return;
    }

    if (config.minOrder && baseSubtotal < config.minOrder) {
      setAppliedCoupon(null);
      setCouponError(
        `O cupom ${code} é válido para compras acima de R$ ${config.minOrder
          .toFixed(2)
          .replace(".", ",")}.`
      );
      return;
    }

    setAppliedCoupon(code);
    setCouponError("");
  };

  const handleFinishOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { fullName, email, cpf, phone },
          shipping: {
            cep,
            street,
            number,
            complement,
            neighborhood,
            cityState,
            cost: shippingCost,
          },
          items: cart,
          paymentMethod,
          coupon: appliedCoupon,
          affiliateRef,
          totalAmount: finalTotal,
          installments,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setSubmitError(data.error || "Não foi possível processar o pagamento.");
        setSubmitting(false);
        return;
      }

      setOrderCode(data.orderCode);
      if (data.pix) {
        setPixQrBase64(data.pix.qrCodeBase64 || null);
        setPixCopyPasteCode(data.pix.copyPaste || "");
      }
      if (data.checkoutUrl) setCardRedirectUrl(data.checkoutUrl);

      setOrderSubmitted(true);
      clearCart();
    } catch {
      setSubmitError("Erro de conexão ao finalizar pedido.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyPix = () => {
    if (!pixCopyPasteCode) return;
    navigator.clipboard.writeText(pixCopyPasteCode);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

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
                Pedido {orderCode} Registrado
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-graphite">
                Obrigada pela sua confiança, {fullName.split(" ")[0] || "Cliente"}!
              </h1>
              <p className="text-sm text-graphite-muted max-w-lg mx-auto leading-relaxed">
                Enviamos os detalhes da sua compra para{" "}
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

                {pixQrBase64 && (
                  <div className="bg-white p-4 rounded-2xl border border-taupe-light inline-block mx-auto">
                    <img
                      src={`data:image/png;base64,${pixQrBase64}`}
                      alt="QR Code Pix Amei Beauty"
                      className="w-48 h-48 mx-auto"
                    />
                  </div>
                )}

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

            {paymentMethod === "card" && cardRedirectUrl && (
              <div className="bg-cream border border-taupe-light rounded-2xl p-6 max-w-md mx-auto space-y-4">
                <a
                  href={cardRedirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-sage hover:bg-sage-hover text-white font-semibold py-3.5 px-5 rounded-xl text-sm inline-flex items-center justify-center gap-2 transition"
                >
                  Concluir pagamento no Cartão <ExternalLink className="w-4 h-4" />
                </a>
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
      {/* Topo limpo com selo de segurança */}
      <section className="w-full bg-cream border-b border-taupe-light">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-graphite hover:text-sage transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar para a loja
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold text-graphite">
            <Lock className="w-4 h-4 text-sage shrink-0" />
            <span>Ambiente 100% Criptografado • Compra Segura Amei Beauty</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
        {cart.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white border border-taupe-light rounded-3xl p-12 text-center space-y-5">
            <ShoppingBag className="w-10 h-10 text-clay mx-auto" />
            <h1 className="font-serif text-3xl font-semibold text-graphite">
              Sua sacola está vazia
            </h1>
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
            <div className="lg:col-span-7 space-y-6">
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
                      CPF (obrigatório para Pix e Nota Fiscal) *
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
                        QR Code na hora + desconto à vista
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
                  <div className="bg-cream border border-taupe-light rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-graphite">
                      Parcelamento desejado:
                    </span>
                    <select
                      value={installments}
                      onChange={(e) => setInstallments(Number(e.target.value))}
                      className="bg-white border border-taupe-light rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-graphite focus:outline-none focus:border-sage"
                    >
                      <option value={1}>
                        1x de R$ {finalTotal.toFixed(2).replace(".", ",")} sem juros
                      </option>
                      <option value={2}>
                        2x de R$ {(finalTotal / 2).toFixed(2).replace(".", ",")}{" "}
                        sem juros
                      </option>
                      <option value={3}>
                        3x de R$ {(finalTotal / 3).toFixed(2).replace(".", ",")}{" "}
                        sem juros
                      </option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* COLUNA DIREITA: RESUMO DO PEDIDO PRIMEIRO + SUGESTÕES E CONTINUAR COMPRANDO LOGO ABAIXO */}
            <div className="lg:col-span-5 space-y-4">
              <CheckoutSummary
                cart={cart}
                paymentMethod={paymentMethod}
                installments={installments}
                baseSubtotal={baseSubtotal}
                freeShippingThreshold={freeShippingThreshold}
                shippingCost={shippingCost}
                discountAmount={discountAmount}
                finalTotal={finalTotal}
                couponInput={couponInput}
                setCouponInput={setCouponInput}
                onApplyCoupon={handleApplyCoupon}
                appliedCoupon={appliedCoupon}
                couponLabel={
                  appliedCoupon ? VALID_COUPONS[appliedCoupon]?.label : undefined
                }
                couponError={couponError}
                affiliateRef={affiliateRef}
                setAffiliateRef={setAffiliateRef}
                updateQty={updateQty}
                removeFromCart={removeFromCart}
                submitting={submitting}
                submitError={submitError}
              />

              <div className="bg-gradient-to-br from-[#FBF0EC] to-white border-2 border-clay/30 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-clay/15 text-clay flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-graphite">
                      {missingForFreeShipping > 0
                        ? `Faltam R$ ${missingForFreeShipping
                            .toFixed(2)
                            .replace(".", ",")} para Frete Grátis!`
                        : missingForAmei50 > 0
                        ? `Faltam R$ ${missingForAmei50
                            .toFixed(2)
                            .replace(".", ",")} para R$ 50 OFF (AMEI50)`
                        : "Aproveite para completar sua rotina"}
                    </p>
                    <p className="text-xs text-graphite-muted leading-snug">
                      {missingForFreeShipping > 0
                        ? "Adicione mais um item e libere entrega grátis + cupom AMEI30."
                        : "Descubra mais skincare, haircare ou decants árabes antes de finalizar."}
                    </p>
                  </div>
                </div>

                {/* Sugestão leve de produtos complementares */}
                {suggestedProducts.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-taupe-light/70">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-clay">
                      Combine com o seu pedido
                    </p>
                    <div className="space-y-2">
                      {suggestedProducts.map((product) => (
                        <div
                          key={product.slug}
                          className="flex items-center justify-between gap-2.5 bg-white/90 border border-taupe-light/80 rounded-2xl p-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-11 h-11 rounded-xl object-cover shrink-0 border border-taupe-light/50"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-graphite truncate">
                                {product.name}
                              </p>
                              <p className="text-[11px] font-bold text-sage">
                                R$ {product.pricePix.toFixed(2).replace(".", ",")} no Pix
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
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
                            className="shrink-0 inline-flex items-center gap-1 bg-rose-soft hover:bg-sage text-graphite hover:text-white text-[11px] font-bold px-2.5 py-1.5 rounded-full transition cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Adicionar</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href="/categoria/todos"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-sage text-sage hover:text-white border-2 border-sage font-bold text-xs sm:text-sm py-3 px-4 rounded-full shadow-xs transition-all duration-200"
                >
                  <PlusCircle className="w-4 h-4 shrink-0" />
                  <span>Continuar comprando • Ver mais produtos</span>
                </Link>
              </div>
            </div>
          </form>
        )}
      </section>
    </SiteShell>
  );
}
