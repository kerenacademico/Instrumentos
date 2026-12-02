"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ACCESSORY_LABELS } from "@/data/accessories";
import { CATEGORY_LABELS, formatPrice } from "@/data/instruments";
import { ProductCategory } from "@/types/instrument";

function getCategoryLabel(category: ProductCategory): string {
  if (category === "bafles") return "Equipos de Sonido";
  if (
    category === "microfonos" ||
    category === "cables" ||
    category === "repuestos"
  ) {
    return ACCESSORY_LABELS[category];
  }
  return CATEGORY_LABELS[category];
}

function getItemHref(category: ProductCategory, slug: string): string {
  if (category === "bafles") return "/#bafles";
  if (
    category === "microfonos" ||
    category === "cables" ||
    category === "repuestos"
  ) {
    return "/#accesorios";
  }
  return `/instruments/${slug}`;
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  if (!isOpen) return null;

  async function handleCheckout() {
    setCheckoutError(null);
    setIsCheckingOut(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.instrument.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        setCheckoutError(
          data.error ?? "No se pudo iniciar la sesión de pago con Stripe."
        );
        setIsCheckingOut(false);
        return;
      }

      window.location.assign(data.url);
    } catch {
      setCheckoutError(
        "Error de conexión al intentar comunicarse con el servidor de pagos."
      );
      setIsCheckingOut(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      {/* Fondo oscuro difuminado */}
      <button
        type="button"
        onClick={closeCart}
        aria-label="Cerrar carrito"
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
      />

      {/* Panel lateral Glassmorphism */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/15 bg-slate-900/65 text-white shadow-2xl shadow-black/50 backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Tu Carrito
            </h2>
            <p className="text-xs text-slate-300">
              {totalItems === 1
                ? "1 artículo seleccionado"
                : `${totalItems} artículos seleccionados`}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-slate-200 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            Cerrar
          </button>
        </div>

        {/* Lista de productos */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-cyan-300">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-white">
                Tu carrito está vacío
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-300">
                Explora instrumentos, bafles o accesorios para añadir artículos
                al carrito.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ instrument, quantity }) => (
                <li
                  key={instrument.id}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 shadow-lg shadow-black/20 backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                        {getCategoryLabel(instrument.category)}
                      </span>
                      <Link
                        href={getItemHref(instrument.category, instrument.slug)}
                        onClick={closeCart}
                        className="mt-0.5 block truncate text-sm font-semibold text-white hover:text-amber-300"
                      >
                        {instrument.name}
                      </Link>
                      <p className="text-xs text-slate-300">
                        {instrument.brand} · {formatPrice(instrument.price)} c/u
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(instrument.id)}
                      aria-label={`Quitar ${instrument.name}`}
                      className="text-xs text-slate-300 transition hover:text-red-300"
                    >
                      Quitar
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-xl border border-white/15 bg-slate-950/60">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(instrument.id, quantity - 1)
                        }
                        aria-label="Disminuir cantidad"
                        className="px-2.5 py-1 text-sm text-slate-200 transition hover:text-white"
                      >
                        -
                      </button>
                      <span className="min-w-8 text-center text-xs font-semibold text-white">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(instrument.id, quantity + 1)
                        }
                        disabled={quantity >= instrument.stock}
                        aria-label="Aumentar cantidad"
                        className="px-2.5 py-1 text-sm text-slate-200 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-bold text-amber-300">
                      {formatPrice(instrument.price * quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pie del carrito */}
        {items.length > 0 && (
          <div className="border-t border-white/15 bg-slate-950/50 px-6 py-5 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-slate-300">Subtotal</span>
              <span className="text-lg font-bold text-amber-300">
                {formatPrice(subtotal)}
              </span>
            </div>

            {checkoutError && (
              <div
                role="alert"
                className="mb-3 rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2.5 text-xs text-red-200 backdrop-blur-md"
              >
                {checkoutError}
              </div>
            )}

            <button
              type="button"
              disabled={isCheckingOut}
              onClick={handleCheckout}
              className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCheckingOut ? "Procesando..." : "Proceder al pago"}
            </button>

            <button
              type="button"
              disabled={isCheckingOut}
              onClick={() => {
                setCheckoutError(null);
                clearCart();
              }}
              className="mt-2.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white disabled:opacity-50"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
