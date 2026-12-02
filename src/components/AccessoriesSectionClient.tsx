"use client";

import { useMemo, useState } from "react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ACCESSORY_LABELS } from "@/data/accessories";
import { formatPrice } from "@/data/instruments";
import { AccessoryItem } from "@/types/accessory";
import { AccessoryCategory } from "@/types/instrument";

interface AccessoriesSectionClientProps {
  accessories: AccessoryItem[];
}

type AccessoryFilter = "todos" | AccessoryCategory;

const FILTER_OPTIONS: { value: AccessoryFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "microfonos", label: ACCESSORY_LABELS.microfonos },
  { value: "cables", label: ACCESSORY_LABELS.cables },
  { value: "repuestos", label: ACCESSORY_LABELS.repuestos },
];

function AccessoryGlyph({ category }: { category: AccessoryCategory }) {
  if (category === "microfonos") {
    return (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.7}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-6 8a6 6 0 0 0 12 0m-6 6v4m-3 0h6"
        />
      </svg>
    );
  }
  if (category === "cables") {
    return (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.7}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 7h3v4H7V7Zm7 6h3v4h-3v-4ZM10 9h4a3 3 0 0 1 3 3v1m-10-4H4m16 6h-3"
        />
      </svg>
    );
  }
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.7}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a4.5 4.5 0 0 0-6.36 6.36l-4.24 4.24a1.5 1.5 0 1 0 2.12 2.12l4.24-4.24a4.5 4.5 0 0 0 6.36-6.36l-2.12 2.12-2.12-2.12 2.12-2.12Z"
      />
    </svg>
  );
}

export function AccessoriesSectionClient({
  accessories,
}: AccessoriesSectionClientProps) {
  const [selected, setSelected] = useState<AccessoryFilter>("todos");

  const filtered = useMemo(() => {
    if (selected === "todos") return accessories;
    return accessories.filter((item) => item.category === selected);
  }, [accessories, selected]);

  return (
    <section
      id="accesorios"
      aria-labelledby="accessories-heading"
      className="mx-auto max-w-7xl scroll-mt-20 border-t border-white/10 px-4 py-16 sm:px-6 lg:px-14"
    >
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-emerald-300 uppercase">
            Estudio & Escenario · Esenciales
          </p>
          <h2
            id="accessories-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Micrófonos, Cables y Repuestos
          </h2>
        </div>

        {/* Filtros discretos en vidrio oscuro sutil */}
        <div
          role="tablist"
          aria-label="Filtrar accesorios"
          className="inline-flex flex-wrap gap-1 rounded-full border border-white/10 bg-slate-950/50 p-1 backdrop-blur-xl"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = selected === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(opt.value)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-white/15 text-amber-200"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Grilla compacta y ligera */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-5 shadow-lg shadow-black/35 backdrop-blur-xl transition hover:border-white/25"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  style={{ color: item.accentColor }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
                >
                  <AccessoryGlyph category={item.category} />
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                  {ACCESSORY_LABELS[item.category]}
                </span>
              </div>

              <p className="mt-4 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                {item.brand}
              </p>
              <h3 className="mt-0.5 text-base font-bold text-white">
                {item.name}
              </h3>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                {item.shortDescription}
              </p>

              <p className="mt-3 rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-slate-300">
                {item.specHighlight}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
              <div>
                <span className="block text-lg font-extrabold text-amber-300">
                  {formatPrice(item.price)}
                </span>
                <span className="text-[11px] text-slate-400">
                  Stock: {item.stock} uds.
                </span>
              </div>
              <AddToCartButton
                instrument={item}
                className="px-3.5 py-2 text-xs"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
