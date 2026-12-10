"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem("amei_lgpd_cookies");
      if (!accepted) setVisible(true);
    } catch {}
  }, []);

  function acceptCookies() {
    try {
      localStorage.setItem("amei_lgpd_cookies", new Date().toISOString());
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-surface border border-taupe shadow-xl rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center gap-2 font-bold text-graphite">
        <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
        <span>Privacidade e Proteção de Dados (LGPD)</span>
      </div>
      <p className="text-graphite-muted leading-relaxed">
        Utilizamos cookies essenciais de sessão segura e atribuição de afiliados (180 dias). Nunca armazenamos dados de cartão de crédito. Leia nossa{" "}
        <Link href="/institucional/privacidade" className="text-clay underline">
          Política de Privacidade
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <button
          onClick={acceptCookies}
          className="bg-sage hover:bg-sage-hover text-white font-semibold px-4 py-2 rounded-full transition"
        >
          Concordar e continuar
        </button>
      </div>
    </div>
  );
}
