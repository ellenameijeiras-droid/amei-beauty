"use client";

import { useState } from "react";
import { SlidersHorizontal, X, ChevronRight, Search } from "lucide-react";

export interface FilterOption {
  value: string;
  label: string;
  count: number;
}

interface FilterSidebarProps {
  brands: FilterOption[];
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  origins: FilterOption[];
  selectedOrigins: string[];
  onToggleOrigin: (origin: string) => void;
  minAvailablePrice: number;
  maxAvailablePrice: number;
  priceMin: string;
  priceMax: string;
  onApplyPrice: (min: string, max: string) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function FilterSidebar({
  brands,
  selectedBrands,
  onToggleBrand,
  origins,
  selectedOrigins,
  onToggleOrigin,
  minAvailablePrice,
  maxAvailablePrice,
  priceMin,
  priceMax,
  onApplyPrice,
  onClearAll,
  hasActiveFilters,
  isMobileOpen,
  onCloseMobile,
}: FilterSidebarProps) {
  const [brandSearch, setBrandSearch] = useState("");
  const [draftMin, setDraftMin] = useState(priceMin);
  const [draftMax, setDraftMax] = useState(priceMax);

  // Sincroniza quando o usuário limpa os filtros por fora
  const shownBrands = brandSearch.trim()
    ? brands.filter((b) =>
        b.label.toLowerCase().includes(brandSearch.toLowerCase().trim())
      )
    : brands;

  function handlePriceSubmit(e: React.FormEvent) {
    e.preventDefault();
    onApplyPrice(draftMin, draftMax);
  }

  function applyQuickPrice(min: string, max: string) {
    setDraftMin(min);
    setDraftMax(max);
    onApplyPrice(min, max);
  }

  const content = (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between pb-3 border-b border-taupe-light">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-sage" />
          <h2 className="font-serif text-lg font-semibold text-graphite">
            Filtrar por
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setDraftMin("");
                setDraftMax("");
                onClearAll();
              }}
              className="text-xs font-semibold text-clay hover:text-graphite transition"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Fechar filtros"
            className="lg:hidden p-1.5 rounded-full hover:bg-cream text-graphite"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Marcas */}
      {brands.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-graphite">
            Marca
          </h3>

          {brands.length > 6 && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-graphite-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="Buscar marca..."
                className="w-full bg-cream border border-taupe-light rounded-xl pl-8 pr-3 py-1.5 text-xs text-graphite placeholder:text-graphite-muted focus:outline-none focus:border-sage"
              />
            </div>
          )}

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {shownBrands.map((brand) => {
              const checked = selectedBrands.includes(brand.value);
              return (
                <label
                  key={brand.value}
                  className="flex items-center justify-between gap-2 cursor-pointer group py-0.5"
                >
                  <span className="flex items-center gap-2.5 text-sm text-graphite group-hover:text-sage transition">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBrand(brand.value)}
                      className="w-4 h-4 rounded border-taupe accent-[#6B7F6E] cursor-pointer"
                    />
                    <span className={checked ? "font-semibold" : ""}>
                      {brand.label}
                    </span>
                  </span>
                  <span className="text-xs text-graphite-muted">
                    ({brand.count})
                  </span>
                </label>
              );
            })}
            {shownBrands.length === 0 && (
              <p className="text-xs text-graphite-muted">
                Nenhuma marca encontrada.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Preço */}
      <div className="space-y-3 pt-4 border-t border-taupe-light">
        <h3 className="text-xs font-bold uppercase tracking-wider text-graphite">
          Preço (Pix)
        </h3>

        <form onSubmit={handlePriceSubmit} className="flex items-end gap-2">
          <div className="flex-1">
            <label className="block text-[11px] text-graphite-muted mb-1">
              De
            </label>
            <input
              type="number"
              min={0}
              value={draftMin}
              onChange={(e) => setDraftMin(e.target.value)}
              placeholder={String(Math.floor(minAvailablePrice))}
              className="w-full bg-cream border border-taupe-light rounded-xl px-3 py-2 text-xs text-graphite placeholder:text-graphite-muted focus:outline-none focus:border-sage"
            />
          </div>

          <div className="flex-1">
            <label className="block text-[11px] text-graphite-muted mb-1">
              Até
            </label>
            <input
              type="number"
              min={0}
              value={draftMax}
              onChange={(e) => setDraftMax(e.target.value)}
              placeholder={String(Math.ceil(maxAvailablePrice))}
              className="w-full bg-cream border border-taupe-light rounded-xl px-3 py-2 text-xs text-graphite placeholder:text-graphite-muted focus:outline-none focus:border-sage"
            />
          </div>

          <button
            type="submit"
            aria-label="Aplicar faixa de preço"
            className="w-9 h-9 shrink-0 rounded-full bg-sage hover:bg-sage-hover text-white flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>

        {/* Atalhos rápidos de preço */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {[
            { label: "Até R$ 150", min: "", max: "150" },
            { label: "R$ 150 – R$ 300", min: "150", max: "300" },
            { label: "Acima de R$ 300", min: "300", max: "" },
          ].map((preset) => {
            const active = priceMin === preset.min && priceMax === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyQuickPrice(preset.min, preset.max)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition ${
                  active
                    ? "bg-sage text-white"
                    : "bg-cream text-graphite hover:bg-rose-soft"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Origem */}
      {origins.length > 1 && (
        <div className="space-y-3 pt-4 border-t border-taupe-light">
          <h3 className="text-xs font-bold uppercase tracking-wider text-graphite">
            Origem
          </h3>
          <div className="space-y-2">
            {origins.map((origin) => {
              const checked = selectedOrigins.includes(origin.value);
              return (
                <label
                  key={origin.value}
                  className="flex items-center justify-between gap-2 cursor-pointer group py-0.5"
                >
                  <span className="flex items-center gap-2.5 text-sm text-graphite group-hover:text-sage transition">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleOrigin(origin.value)}
                      className="w-4 h-4 rounded border-taupe accent-[#6B7F6E] cursor-pointer"
                    />
                    <span className={checked ? "font-semibold" : ""}>
                      {origin.label}
                    </span>
                  </span>
                  <span className="text-xs text-graphite-muted">
                    ({origin.count})
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Versão Computador (lateral fixa) */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-28 bg-surface border border-taupe-light rounded-2xl p-5">
          {content}
        </div>
      </aside>

      {/* Versão Celular (gaveta lateral) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-graphite/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[85vw] bg-surface h-full overflow-y-auto p-5 shadow-2xl z-10">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
