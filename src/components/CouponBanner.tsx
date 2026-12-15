"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

interface CouponItem {
  code: string;
  minPurchase: string;
  discount: string;
}

const COUPONS: CouponItem[] = [
  {
    code: "AMEI30",
    minPurchase: "R$ 299",
    discount: "R$ 30,00",
  },
  {
    code: "AMEI50",
    minPurchase: "R$ 599",
    discount: "R$ 50,00",
  },
  {
    code: "AMEI100",
    minPurchase: "R$ 999",
    discount: "R$ 100,00",
  },
];

export default function CouponBanner() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#2A2625] py-5 sm:py-7 px-4 sm:px-6 select-none">
      {/* Textura de fundo repetida igual à referência */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden opacity-[0.06] leading-none font-black tracking-widest text-white text-2xl sm:text-4xl whitespace-nowrap"
      >
        {Array.from({ length: 7 }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            className={rowIdx % 2 === 0 ? "-ml-6" : "-ml-20"}
          >
            PROMOÇÃO • CUPONS • PROMOÇÃO • CUPONS • PROMOÇÃO • CUPONS • PROMOÇÃO • CUPONS
          </div>
        ))}
      </div>

      {/* Cartão Principal em Degradê Amei Beauty */}
      <div className="relative mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-[#C87D70] via-[#D89588] to-[#8C9A84] p-6 sm:p-8 lg:px-10 lg:py-8 shadow-xl border border-white/25">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* Coluna Esquerda: Título & Regras */}
          <div className="lg:col-span-4 text-center lg:text-left text-white space-y-2 lg:border-r lg:border-white/30 lg:pr-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-xs px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Benefício Exclusivo</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[0.95] tracking-tight drop-shadow-xs">
              Cupons
              <span className="block italic font-normal text-3xl sm:text-4xl mt-0.5">
                Exclusivos
              </span>
            </h2>

            <div className="pt-1 space-y-0.5 text-xs sm:text-sm text-white/95">
              <p className="font-medium">Válido para TODO o site!</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                1 cupom por pedido • Clique para copiar
              </p>
            </div>
          </div>

          {/* Coluna Central: Destaque R$ 100 */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center text-white lg:border-r lg:border-white/30 lg:px-4">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-xl sm:text-2xl font-black tracking-wide uppercase">
                GANHE
              </span>
              <span className="text-sm sm:text-base font-medium text-white/95">
                desconto de até
              </span>
            </div>

            <div className="w-full max-w-[270px] rounded-2xl bg-white/20 backdrop-blur-xs border border-white/30 px-5 py-3 shadow-inner">
              <span className="font-sans text-5xl sm:text-6xl font-black tracking-tight text-white drop-shadow-sm">
                R$100
              </span>
            </div>
          </div>

          {/* Coluna Direita: Os 3 Cupons Clicáveis */}
          <div className="lg:col-span-4 flex flex-col items-center text-center text-white lg:pl-4">
            <p className="text-sm sm:text-base font-extrabold uppercase tracking-wide leading-tight">
              USE OS CUPONS
            </p>
            <p className="text-xs text-white/90 mb-3">Em compras acima de:</p>

            <div className="w-full max-w-[290px] space-y-2.5">
              {COUPONS.map((coupon) => {
                const isCopied = copiedCode === coupon.code;
                return (
                  <div key={coupon.code} className="flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => handleCopy(coupon.code)}
                      title={`Clique para copiar o cupom ${coupon.code}`}
                      className="group relative flex items-center justify-center gap-2 w-48 rounded-full bg-white px-5 py-1.5 text-[#3A3532] font-black text-base sm:text-lg tracking-wider shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <span>{isCopied ? "COPIADO!" : coupon.code}</span>
                      {isCopied ? (
                        <Check className="w-4 h-4 text-[#6B8E68]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#B86F63] opacity-75 group-hover:opacity-100" />
                      )}
                    </button>
                    <p className="mt-1 text-[11px] sm:text-xs text-white/95">
                      <strong className="font-extrabold text-[#2A2625] bg-white/75 px-1.5 py-0.5 rounded-sm mr-1">
                        {coupon.minPurchase}
                      </strong>
                      para ganhar <strong>{coupon.discount}</strong>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
