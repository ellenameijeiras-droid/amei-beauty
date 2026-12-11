"use client";

import { useEffect } from "react";

const STORAGE_KEY = "amei_affiliate_ref";
const EXPIRY_KEY = "amei_affiliate_ref_exp";
const DAYS_180_MS = 180 * 24 * 60 * 60 * 1000;

export function getSavedAffiliateRef(): string {
  if (typeof window === "undefined") return "";
  try {
    const exp = Number(localStorage.getItem(EXPIRY_KEY) || "0");
    if (exp && Date.now() > exp) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(EXPIRY_KEY);
      return "";
    }
    return localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function AffiliateTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const refParam = params.get("ref") || params.get("convite");
      if (refParam && refParam.trim()) {
        const cleanRef = refParam.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
        if (cleanRef) {
          localStorage.setItem(STORAGE_KEY, cleanRef);
          localStorage.setItem(EXPIRY_KEY, String(Date.now() + DAYS_180_MS));
          document.cookie = `${STORAGE_KEY}=${cleanRef}; path=/; max-age=${
            180 * 24 * 60 * 60
          }; SameSite=Lax`;
        }
      }
    } catch {
      // Ignora restrições de storage privado
    }
  }, []);

  return null;
}
