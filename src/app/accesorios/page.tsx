"use client";

import { useMemo, useState } from "react";
import { AccessoriesSectionClient } from "@/components/AccessoriesSectionClient";
import { ACCESSORIES } from "@/data/accessories";
import type { AccessoryCategory } from "@/types/instrument";

type AccessoryFilter = "todas" | AccessoryCategory;

const ACCESSORY_FILTERS: { value: AccessoryFilter; label: string }[] = [
  { value: "todas", label: "Todos" },
  { value: "microfonos", label: "Micrófonos" },
  { value: "cables", label: "Cables" },
  { value: "repuestos", label: "Repuestos" },
];

export default function AccessoriesRoomPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<AccessoryFilter>("todas");
  const accessories = useMemo(
    () =>
      selectedCategory === "todas"
        ? ACCESSORIES
        : ACCESSORIES.filter(
            (accessory) => accessory.category === selectedCategory
          ),
    [selectedCategory]
  );

  return (
    <div id="accesorios" className="relative scroll-mt-24 pt-24">
      <h1 className="sr-only">Sala de Micrófonos, Cables y Repuestos</h1>
      <nav
        aria-label="Filtrar accesorios por categoría"
        className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6 lg:px-14"
      >
        {ACCESSORY_FILTERS.map((filter) => {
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
      <AccessoriesSectionClient
        accessories={accessories}
        sectionId="accesorios-sala"
      />
    </div>
  );
}
