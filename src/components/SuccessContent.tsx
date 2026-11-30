"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";

export function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { totalItems, clearCart } = useCart();
  const [clearedFeedback, setClearedFeedback] = useState(false);

  function handleClearCart() {
    clearCart();
    setClearedFeedback(true);
  }

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-white/10 p-8 text-center shadow-2xl shadow-black/40 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-400/15 text-emerald-300">
        <svg
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 12.75 6 6 9-13.5"
          />
        </svg>
      </div>

      <span className="mt-5 inline-block rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
        Pago confirmado
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        ¡Gracias por tu compra!
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        Tu pedido en Sonora Studio ha sido procesado correctamente en modo
        prueba con Stripe Checkout.
      </p>

      {sessionId && (
        <div className="mt-5 rounded-xl border border-white/15 bg-slate-950/60 px-4 py-3 text-left backdrop-blur-md">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            ID de sesión de Stripe
          </p>
          <p className="mt-1 break-all font-mono text-xs text-cyan-200">
            {sessionId}
          </p>
        </div>
      )}

      {clearedFeedback && (
        <p className="mt-4 text-xs font-medium text-emerald-300">
          El carrito ha sido vaciado correctamente.
        </p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
        {totalItems > 0 && (
          <button
            type="button"
            onClick={handleClearCart}
            className="rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/15"
          >
            Vaciar carrito ({totalItems})
          </button>
        )}

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400"
        >
          Volver al catálogo
        </Link>
      </div>
    </div>
  );
}
