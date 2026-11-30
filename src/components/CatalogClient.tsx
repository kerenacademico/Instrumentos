"use client";

import { useMemo, useState } from "react";
import { InstrumentCard } from "@/components/InstrumentCard";
import { CATEGORY_LABELS } from "@/data/instruments";
import { Instrument, InstrumentCategory } from "@/types/instrument";

interface CatalogClientProps {
  instruments: Instrument[];
}

type CategoryFilter = "todas" | InstrumentCategory;

const FILTER_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "guitarras", label: CATEGORY_LABELS.guitarras },
  { value: "bajos", label: CATEGORY_LABELS.bajos },
  { value: "teclados", label: CATEGORY_LABELS.teclados },
  { value: "percusion", label: CATEGORY_LABELS.percusion },
];

export function CatalogClient({ instruments }: CatalogClientProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("todas");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInstruments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return instruments.filter((item) => {
      const matchesCategory =
        selectedCategory === "todas" || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        CATEGORY_LABELS[item.category].toLowerCase().includes(q)
      );
    });
  }, [instruments, selectedCategory, searchQuery]);

  return (
    <section className="space-y-8">
      {/* Controles de filtro y búsqueda */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/45 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar por categoría"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedCategory === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedCategory(option.value)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md shadow-amber-500/25"
                    : "border border-white/15 bg-slate-900/45 text-slate-200 hover:border-white/30 hover:bg-white/15 hover:text-white"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar instrumento o marca..."
            aria-label="Buscar instrumento"
            className="w-full rounded-xl border border-white/15 bg-slate-950/60 py-2 pr-4 pl-10 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-md transition focus:border-cyan-400"
          />
          <svg
            className="pointer-events-none absolute top-2.5 left-3.5 h-4 w-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
            />
          </svg>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>
          Mostrando{" "}
          <strong className="text-white">{filteredInstruments.length}</strong>{" "}
          de {instruments.length} instrumentos
        </span>
        {(selectedCategory !== "todas" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("todas");
              setSearchQuery("");
            }}
            className="font-medium text-cyan-300 hover:text-cyan-200"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Grilla de tarjetas */}
      {filteredInstruments.length === 0 ? (
        <div className="rounded-2xl border border-white/15 bg-white/10 px-6 py-16 text-center shadow-xl shadow-black/25 backdrop-blur-xl">
          <p className="text-base font-medium text-white">
            No encontramos instrumentos con esos criterios
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Prueba con otra categoría o borra el texto de búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredInstruments.map((instrument) => (
            <InstrumentCard key={instrument.id} instrument={instrument} />
          ))}
        </div>
      )}
    </section>
  );
}
