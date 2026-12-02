"use client";

import { useCart } from "@/context/CartContext";

export function Header() {
  const { totalItems, openCart } = useCart();

  return (
    <div className="pointer-events-none fixed top-4 right-4 z-40 sm:top-6 sm:right-6">
      <nav
        aria-label="Navegación principal"
        className="pointer-events-auto flex items-center justify-end"
      >
        <button
          type="button"
          onClick={openCart}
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
      </nav>
    </div>
  );
}
