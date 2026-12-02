"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { useStoreFilter } from "@/context/StoreFilterContext";
import { ACCESSORY_LABELS } from "@/data/accessories";
import { CATEGORY_LABELS, formatPrice } from "@/data/instruments";
import { AccessoryItem } from "@/types/accessory";
import { Instrument, ProductCategory } from "@/types/instrument";
import { SoundSystem } from "@/types/soundSystem";

interface CollectionQuickIndexProps {
  instruments: Instrument[];
  soundSystems: SoundSystem[];
  accessories: AccessoryItem[];
}

type IndexFilter = "todas" | ProductCategory;

const INDEX_FILTERS: { value: IndexFilter; label: string }[] = [
  { value: "todas", label: "Todos" },
  { value: "guitarras", label: "Guitarras" },
  { value: "bajos", label: "Bajos" },
  { value: "teclados", label: "Teclados" },
  { value: "percusion", label: "Percusión" },
  { value: "vientos", label: "Trompetas" },
  { value: "cuerdas", label: "Violines" },
  { value: "bafles", label: "Bafles" },
  { value: "microfonos", label: "Micrófonos" },
  { value: "cables", label: "Cables" },
  { value: "repuestos", label: "Repuestos" },
];

export function CollectionQuickIndex({
  instruments,
  soundSystems,
  accessories,
}: CollectionQuickIndexProps) {
  const { jumpToInstrumentStage, jumpToBafles } = useStoreFilter();
  const [filter, setFilter] = useState<IndexFilter>("todas");
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();

    const instItems = instruments.map((item) => ({
      kind: "instrument" as const,
      product: item,
      categoryLabel: CATEGORY_LABELS[item.category],
      thumbnailUrl: item.imageUrl,
      hasImage: item.hasPhotoAsset !== false,
      accentColor: item.accentColor,
      badgeCode: item.category.slice(0, 3).toUpperCase(),
    }));

    const bafleItems = soundSystems.map((sys, idx) => ({
      kind: "bafle" as const,
      channelIndex: idx,
      product: sys,
      categoryLabel: sys.channelLabel,
      thumbnailUrl: sys.imageUrl,
      hasImage: Boolean(sys.hasPhotoAsset),
      accentColor: sys.accentColor,
      badgeCode: "PA",
    }));

    const accItems = accessories.map((acc) => ({
      kind: "accessory" as const,
      product: acc,
      categoryLabel: ACCESSORY_LABELS[acc.category],
      thumbnailUrl: "",
      hasImage: false,
      accentColor: acc.accentColor,
      badgeCode: acc.category.slice(0, 3).toUpperCase(),
    }));

    return [...instItems, ...bafleItems, ...accItems].filter((entry) => {
      const matchesCat =
        filter === "todas" || entry.product.category === filter;
      if (!matchesCat) return false;
      if (!q) return true;

      return (
        entry.product.name.toLowerCase().includes(q) ||
        entry.product.brand.toLowerCase().includes(q) ||
        entry.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [instruments, soundSystems, accessories, filter, query]);

  return (
    <section
      id="coleccion"
      aria-labelledby="quick-index-heading"
      className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-4 py-16 pb-24 sm:px-6 lg:px-14"
    >
      <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-amber-300 uppercase">
            Índice Rápido · Acceso Directo
          </p>
          <h2
            id="quick-index-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Buscador de Catálogo
          </h2>
        </div>
        <p className="max-w-md text-xs text-slate-300 sm:text-sm">
          Atajo compacto para saltar a cualquier escenario 2.5D, escuchar un
          bafle o agregar al carrito.
        </p>
      </header>

      {/* Filtros discretos y buscador compacto en vidrio oscuro sutil */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-3 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar índice rápido"
          className="flex flex-wrap gap-1"
        >
          {INDEX_FILTERS.map((opt) => {
            const active = filter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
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

        <div className="relative w-full shrink-0 lg:w-64">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar modelo o marca..."
            aria-label="Buscar modelo o marca"
            className="w-full rounded-full border border-white/10 bg-slate-900/60 py-1.5 pr-4 pl-9 text-xs text-white placeholder-slate-400 outline-none transition focus:border-white/30"
          />
          <svg
            className="pointer-events-none absolute top-2 left-3 h-3.5 w-3.5 text-slate-400"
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

      {/* Filas compactas bien espaciadas */}
      {entries.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 px-6 py-10 text-center text-sm text-slate-300 backdrop-blur-xl">
          No encontramos artículos con ese filtro. Prueba otra categoría o
          limpia la búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {entries.map((entry) => {
            const { product } = entry;
            return (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 shadow-lg shadow-black/30 backdrop-blur-xl transition hover:border-white/20 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-900/80">
                    {entry.hasImage ? (
                      <Image
                        src={entry.thumbnailUrl}
                        alt={product.name}
                        fill
                        sizes="48px"
                        className="object-contain p-1"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        style={{
                          background: `radial-gradient(circle, ${entry.accentColor}38, transparent 70%)`,
                          color: entry.accentColor,
                        }}
                        className="flex h-full w-full items-center justify-center text-[10px] font-bold tracking-wider uppercase"
                      >
                        {entry.badgeCode}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                        {entry.categoryLabel}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        · {product.brand}
                      </span>
                    </div>
                    <p className="truncate text-sm font-semibold text-white">
                      {product.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-3 text-xs">
                      <span className="font-bold text-amber-300">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-slate-400">
                        {product.stock} uds.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {entry.kind === "instrument" ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToInstrumentStage(
                            entry.product.slug,
                            entry.product.category
                          )
                        }
                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/40 hover:text-amber-200"
                      >
                        Escenario
                      </button>
                      <Link
                        href={`/instruments/${product.slug}`}
                        className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/20"
                      >
                        Ficha →
                      </Link>
                    </>
                  ) : entry.kind === "bafle" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => jumpToBafles(entry.channelIndex)}
                        className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/20"
                      >
                        Escuchar
                      </button>
                      <AddToCartButton
                        instrument={product}
                        className="px-3 py-1.5 text-xs"
                      />
                    </>
                  ) : (
                    <AddToCartButton
                      instrument={product}
                      className="px-3 py-1.5 text-xs"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
