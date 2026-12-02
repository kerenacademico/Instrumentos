"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

type DialSection =
  | "inicio"
  | "instrumentos"
  | "bafles"
  | "accesorios"
  | "coleccion"
  | "carrito";

const TICK_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30);

function MicroEqualizer() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-3.5 items-end gap-0.5"
    >
      <span className="h-2 w-0.5 animate-pulse rounded-full bg-amber-300/90" />
      <span
        style={{ animationDelay: "150ms" }}
        className="h-3.5 w-0.5 animate-pulse rounded-full bg-amber-300/90"
      />
      <span
        style={{ animationDelay: "300ms" }}
        className="h-2.5 w-0.5 animate-pulse rounded-full bg-amber-300/90"
      />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { totalItems, isOpen: isCartOpen, openCart } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollSection, setScrollSection] = useState<
    "inicio" | "instrumentos" | "bafles" | "accesorios" | "coleccion"
  >("inicio");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (pathname !== "/") return;

      const coleccionEl = document.getElementById("coleccion");
      const accesoriosEl = document.getElementById("accesorios");
      const baflesEl = document.getElementById("bafles");
      const instrumentosEl = document.getElementById("instrumentos");
      const anchor = window.innerHeight * 0.45;

      if (coleccionEl && coleccionEl.getBoundingClientRect().top <= anchor) {
        setScrollSection("coleccion");
        return;
      }
      if (accesoriosEl && accesoriosEl.getBoundingClientRect().top <= anchor) {
        setScrollSection("accesorios");
        return;
      }
      if (baflesEl && baflesEl.getBoundingClientRect().top <= anchor) {
        setScrollSection("bafles");
        return;
      }
      if (
        instrumentosEl &&
        instrumentosEl.getBoundingClientRect().top <= anchor
      ) {
        setScrollSection("instrumentos");
        return;
      }

      setScrollSection("inicio");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const activeSection: DialSection = useMemo(() => {
    if (isCartOpen) return "carrito";
    if (pathname.startsWith("/instruments")) return "coleccion";
    if (pathname === "/") return scrollSection;
    return "inicio";
  }, [isCartOpen, pathname, scrollSection]);

  const dialAngle = useMemo(() => {
    let base = -65;
    if (activeSection === "instrumentos") base = -25;
    if (activeSection === "bafles") base = 15;
    if (activeSection === "accesorios") base = 55;
    if (activeSection === "coleccion") base = 95;
    if (activeSection === "carrito") base = 135;
    if (menuOpen) base += 24;
    if (isHovered) base += 18;
    return base;
  }, [activeSection, isHovered, menuOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed top-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:top-6 sm:right-6"
    >
      <nav
        aria-label="Navegación principal"
        className="flex items-center gap-2.5"
      >
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            openCart();
          }}
          aria-label={`Abrir carrito (${totalItems} artículos)`}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-xl shadow-black/40 backdrop-blur-xl transition hover:border-white/30 hover:text-white"
        >
          <svg
            className="h-4 w-4 text-slate-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.7}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
          <span className="hidden sm:inline">Carrito</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-xs font-bold text-slate-950">
            {totalItems}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-expanded={menuOpen}
          aria-controls="studio-floating-menu"
          aria-label="Abrir dial de navegación"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-slate-950/75 shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-white/30"
        >
          {TICK_ANGLES.map((angle) => {
            const isCardinal = angle % 90 === 45 || angle === 0;
            return (
              <span
                key={angle}
                aria-hidden="true"
                style={{ transform: `rotate(${angle}deg)` }}
                className="pointer-events-none absolute inset-0.5 flex justify-center"
              >
                <span
                  className={`block w-px rounded-full ${
                    isCardinal
                      ? "h-1.5 bg-amber-300/60"
                      : "h-1 bg-white/20"
                  }`}
                />
              </span>
            );
          })}

          <span
            style={{ transform: `rotate(${dialAngle}deg)` }}
            className="relative flex h-8 w-8 items-start justify-center rounded-full border border-white/20 bg-slate-900/90 shadow-inner transition-transform duration-300 ease-out"
          >
            <span className="mt-1 block h-2.5 w-0.5 rounded-full bg-amber-300" />
          </span>
        </button>
      </nav>

      <div
        id="studio-floating-menu"
        aria-hidden={!menuOpen}
        className={`w-64 origin-top-right rounded-2xl border border-white/15 bg-slate-950/85 p-3 shadow-2xl shadow-black/65 backdrop-blur-2xl transition-all duration-200 ${
          menuOpen
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2.5 pb-2">
          <span className="text-[11px] font-semibold tracking-widest text-slate-300 uppercase">
            Selector · Estudio
          </span>
          <span className="text-[10px] font-mono text-slate-400">
            {activeSection.toUpperCase()}
          </span>
        </div>

        <ul className="space-y-1">
          <li>
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeSection === "inicio"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Inicio</span>
              {activeSection === "inicio" && <MicroEqualizer />}
            </Link>
          </li>

          <li>
            <Link
              href="/#instrumentos"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeSection === "instrumentos"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Instrumentos 2.5D</span>
              {activeSection === "instrumentos" && <MicroEqualizer />}
            </Link>
          </li>

          <li>
            <Link
              href="/#bafles"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeSection === "bafles"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Equipos de Sonido / Bafles</span>
              {activeSection === "bafles" && <MicroEqualizer />}
            </Link>
          </li>

          <li>
            <Link
              href="/#accesorios"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeSection === "accesorios"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Micrófonos y Cables</span>
              {activeSection === "accesorios" && <MicroEqualizer />}
            </Link>
          </li>

          <li>
            <Link
              href="/#coleccion"
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeSection === "coleccion"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Índice Rápido</span>
              {activeSection === "coleccion" && <MicroEqualizer />}
            </Link>
          </li>

          <li>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openCart();
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                activeSection === "carrito"
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>Carrito ({totalItems})</span>
              {activeSection === "carrito" && <MicroEqualizer />}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
