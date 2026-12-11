"use client";

import {
  ShieldCheck,
  Trash2,
  Plus,
  Minus,
  Tag,
  Truck,
  Award,
  Loader2,
} from "lucide-react";

interface CartItem {
  variantId: string;
  productName: string;
  variantName: string;
  pricePix: number;
  priceCard: number;
  quantity: number;
  imageUrl: string;
}

interface CheckoutSummaryProps {
  cart: CartItem[];
  paymentMethod: "pix" | "card";
  installments: number;
  baseSubtotal: number;
  freeShippingThreshold: number;
  shippingCost: number;
  discountAmount: number;
  finalTotal: number;
  couponInput: string;
  setCouponInput: (v: string) => void;
  onApplyCoupon: () => void;
  appliedCoupon: string | null;
  couponLabel?: string;
  couponError: string;
  affiliateRef: string;
  setAffiliateRef: (v: string) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  submitting: boolean;
  submitError: string;
}

export function CheckoutSummary({
  cart,
  paymentMethod,
  installments,
  baseSubtotal,
  freeShippingThreshold,
  shippingCost,
  discountAmount,
  finalTotal,
  couponInput,
  setCouponInput,
  onApplyCoupon,
  appliedCoupon,
  couponLabel,
  couponError,
  affiliateRef,
  setAffiliateRef,
  updateQty,
  removeFromCart,
  submitting,
  submitError,
}: CheckoutSummaryProps) {
  return (
    <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-6">
      <div className="bg-white border border-taupe-light rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
        <h2 className="font-serif text-2xl font-semibold text-graphite">
          Resumo do Pedido ({cart.length})
        </h2>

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
                    {(unitPrice * item.quantity).toFixed(2).replace(".", ",")}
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
                      onClick={() => updateQty(item.variantId, item.quantity - 1)}
                      className="p-1.5 text-graphite hover:text-sage"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold text-graphite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.variantId, item.quantity + 1)}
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
              onClick={onApplyCoupon}
              className="bg-graphite text-white font-semibold text-xs px-4 py-2.5 rounded-xl hover:opacity-90 transition"
            >
              Aplicar
            </button>
          </div>
          {couponError && (
            <p className="text-xs text-clay font-medium">{couponError}</p>
          )}
          {appliedCoupon && couponLabel && (
            <p className="text-xs text-sage font-semibold">
              ✓ {couponLabel} aplicado!
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-graphite-muted flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-sage" /> Código da Consultora
            (opcional)
          </label>
          <input
            type="text"
            value={affiliateRef}
            onChange={(e) => setAffiliateRef(e.target.value.toUpperCase())}
            placeholder="Ex: AMEI-VIP"
            className="w-full bg-cream border border-taupe-light rounded-xl px-3.5 py-2 text-xs uppercase text-graphite focus:outline-none focus:border-sage"
          />
        </div>

        <div className="space-y-2 border-t border-taupe-light pt-4 text-xs sm:text-sm">
          <div className="flex justify-between text-graphite-muted">
            <span>Subtotal</span>
            <span>R$ {baseSubtotal.toFixed(2).replace(".", ",")}</span>
          </div>

          {discountAmount > 0 && (
            <div className="flex justify-between text-sage font-semibold">
              <span>Desconto ({appliedCoupon})</span>
              <span>- R$ {discountAmount.toFixed(2).replace(".", ",")}</span>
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
            <span className="font-bold text-graphite text-base">Total</span>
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

        {submitError && (
          <p className="text-xs text-clay font-semibold bg-rose-soft/60 p-3 rounded-xl">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-sage hover:bg-sage-hover disabled:opacity-60 text-white font-semibold py-4 rounded-full text-sm sm:text-base flex items-center justify-center gap-2 shadow-md transition"
        >
          {submitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Gerando pagamento...
            </>
          ) : (
            <>
              <ShieldCheck className="w-5 h-5" /> Finalizar Compra Segura
            </>
          )}
        </button>
      </div>
    </div>
  );
}
