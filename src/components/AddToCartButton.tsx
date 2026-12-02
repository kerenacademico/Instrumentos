"use client";

import { useCart } from "@/context/CartContext";
import { CartProduct } from "@/types/instrument";

interface AddToCartButtonProps {
  instrument: CartProduct;
  className?: string;
}

export function AddToCartButton({
  instrument,
  className = "",
}: AddToCartButtonProps) {
  const { items, addItem } = useCart();

  const itemInCart = items.find((i) => i.instrument.id === instrument.id);
  const currentQty = itemInCart?.quantity ?? 0;
  const reachedMax = currentQty >= instrument.stock;
  const outOfStock = instrument.stock <= 0;

  return (
    <button
      type="button"
      disabled={outOfStock || reachedMax}
      onClick={() => addItem(instrument)}
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400 disabled:cursor-not-allowed disabled:from-white/10 disabled:to-white/10 disabled:text-slate-400 disabled:shadow-none ${className}`}
    >
      {outOfStock
        ? "Agotado"
        : reachedMax
        ? "Máximo en carrito"
        : currentQty > 0
        ? `Agregar otro (${currentQty} en carrito)`
        : "Agregar al carrito"}
    </button>
  );
}
