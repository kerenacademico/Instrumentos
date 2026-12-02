"use client";

import { useMemo } from "react";
import { ScrollytellingShowcaseClient } from "@/components/ScrollytellingShowcaseClient";
import { useStoreFilter } from "@/context/StoreFilterContext";
import { INSTRUMENTS } from "@/data/instruments";
import type { StageCategoryFilter } from "@/context/StoreFilterContext";

const CATEGORY_FILTERS: { value: StageCategoryFilter; label: string }[] = [
  { value: "todas", label: "Todos" },
  { value: "guitarras", label: "Guitarras" },
  { value: "bajos", label: "Bajos" },
  { value: "teclados", label: "Teclados" },
  { value: "percusion", label: "Percusión" },
  { value: "vientos", label: "Trompetas" },
  { value: "cuerdas", label: "Violines" },
];

export default function InstrumentRoomPage() {
  const { selectedCategory, setSelectedCategory } = useStoreFilter();
  const instruments = useMemo(
    () =>
      selectedCategory === "todas"
        ? INSTRUMENTS
        : INSTRUMENTS.filter(
            (instrument) => instrument.category === selectedCategory
          ),
    [selectedCategory]
  );

  return (
    <div id="instrumentos" className="relative scroll-mt-24 pt-24">
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-14">
        <p className="text-[10px] font-semibold tracking-[0.28em] text-cyan-300 uppercase">
          Sala completa · Sonora Studio
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Instrumentos
        </h1>
        <nav
          aria-label="Filtrar instrumentos por categoría"
          className="mt-5 flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isSelected = selectedCategory === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(filter.value)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  isSelected
                    ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-100"
                    : "border-white/10 bg-slate-950/55 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </nav>
      </header>

      <ScrollytellingShowcaseClient
        instruments={instruments}
        sectionId="instrumentos-sala"
      />
    </div>
  );
}
