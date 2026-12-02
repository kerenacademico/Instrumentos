"use client";

import { useEffect, useState } from "react";
import {
  StageCategoryFilter,
  useStoreFilter,
} from "@/context/StoreFilterContext";

type RailNodeId =
  | "inicio"
  | "instrumentos"
  | "bafles"
  | "accesorios"
  | "coleccion";

interface RailItem {
  id: RailNodeId;
  label: string;
  targetId?: string;
}

const RAIL_ITEMS: RailItem[] = [
  { id: "inicio", label: "Inicio" },
  { id: "instrumentos", label: "Instrumentos", targetId: "instrumentos" },
  { id: "bafles", label: "Equipos de Sonido", targetId: "bafles" },
  { id: "accesorios", label: "Micrófonos y Cables", targetId: "accesorios" },
  { id: "coleccion", label: "Buscador", targetId: "coleccion" },
];

const FAMILY_SUBMENU: { value: StageCategoryFilter; label: string }[] = [
  { value: "todas", label: "Todos" },
  { value: "guitarras", label: "Guitarras" },
  { value: "bajos", label: "Bajos" },
  { value: "teclados", label: "Teclados" },
  { value: "percusion", label: "Percusión" },
  { value: "vientos", label: "Trompetas" },
  { value: "cuerdas", label: "Violines" },
];

function RailIcon({ id }: { id: RailNodeId }) {
  switch (id) {
    case "inicio":
      return (
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z"
          />
        </svg>
      );
    case "instrumentos":
      return (
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 19V6l12-3v13M9 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm12-3a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"
          />
        </svg>
      );
    case "bafles":
      return (
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <circle cx="12" cy="14" r="3" />
          <circle cx="12" cy="7.5" r="1" />
        </svg>
      );
    case "accesorios":
      return (
        <svg
          className="h-4 w-4"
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
    case "coleccion":
      return (
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.7}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
          />
        </svg>
      );
  }
}

export function VerticalRailNav() {
  const { selectedCategory, selectCategoryAndScroll } = useStoreFilter();
  const [activeId, setActiveId] = useState<RailNodeId>("inicio");
  const [hoveredId, setHoveredId] = useState<RailNodeId | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const anchor = window.innerHeight * 0.42;
      const order: RailNodeId[] = [
        "coleccion",
        "accesorios",
        "bafles",
        "instrumentos",
      ];

      for (const id of order) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= anchor) {
          setActiveId(id);
          return;
        }
      }
      setActiveId("inicio");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIndex = Math.max(
    0,
    RAIL_ITEMS.findIndex((item) => item.id === activeId)
  );

  const navigateTo = (item: RailItem) => {
    if (!item.targetId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(item.targetId);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Riel vertical tipo píldora en escritorio */}
      <nav
        aria-label="Navegación rápida por secciones"
        onMouseLeave={() => setHoveredId(null)}
        className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col items-start md:flex lg:left-4"
      >
        <div className="relative flex flex-col gap-1.5 rounded-full border border-white/10 bg-slate-950/65 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {/* Indicador/burbuja deslizante suave */}
          <span
            aria-hidden="true"
            style={{ transform: `translateY(${activeIndex * 42}px)` }}
            className="pointer-events-none absolute top-1.5 left-1.5 h-9 w-9 rounded-full border border-amber-300/35 bg-amber-400/20 shadow-md shadow-amber-500/15 transition-transform duration-300 ease-out"
          />

          {RAIL_ITEMS.map((item) => {
            const isActive = item.id === activeId;
            const isHovered = hoveredId === item.id;

            return (
              <div
                key={item.id}
                className="relative flex items-center"
                onMouseEnter={() => setHoveredId(item.id)}
              >
                <button
                  type="button"
                  onClick={() => navigateTo(item)}
                  aria-label={item.label}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition ${
                    isActive
                      ? "text-amber-200"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <RailIcon id={item.id} />
                </button>

                {/* Etiqueta contextual lateral al hacer hover */}
                {isHovered && item.id !== "instrumentos" && (
                  <span className="pointer-events-none absolute left-12 rounded-full border border-white/10 bg-slate-950/85 px-3 py-1 text-xs font-medium whitespace-nowrap text-white shadow-xl backdrop-blur-xl">
                    {item.label}
                  </span>
                )}

                {/* Submenú discreto de familias al pasar sobre Instrumentos */}
                {isHovered && item.id === "instrumentos" && (
                  <div className="absolute top-1/2 left-12 -translate-y-1/2 rounded-2xl border border-white/15 bg-slate-950/90 p-2 shadow-2xl shadow-black/60 backdrop-blur-2xl">
                    <p className="mb-1.5 px-2 text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                      Instrumentos
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {FAMILY_SUBMENU.map((fam) => {
                        const activeFam = selectedCategory === fam.value;
                        return (
                          <button
                            key={fam.value}
                            type="button"
                            onClick={() => {
                              setHoveredId(null);
                              selectCategoryAndScroll(fam.value);
                            }}
                            className={`rounded-lg px-3 py-1.5 text-left text-xs font-medium whitespace-nowrap transition ${
                              activeFam
                                ? "bg-amber-400/20 text-amber-200"
                                : "text-slate-300 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {fam.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Píldora inferior compacta en móvil */}
      <nav
        aria-label="Navegación rápida móvil"
        className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-950/80 p-1 shadow-2xl shadow-black/60 backdrop-blur-xl md:hidden"
      >
        {RAIL_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={`${item.id}-mobile`}
              type="button"
              onClick={() => navigateTo(item)}
              aria-label={item.label}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                isActive
                  ? "bg-amber-400/25 text-amber-200"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <RailIcon id={item.id} />
            </button>
          );
        })}
      </nav>
    </>
  );
}
