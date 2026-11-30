"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { CartItem, Instrument } from "@/types/instrument";

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (instrument: Instrument) => void;
  removeItem: (instrumentId: string) => void;
  updateQuantity: (instrumentId: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "sonora-store-cart-v1";
const CART_EVENT = "sonora-cart-change";

const CartContext = createContext<CartContextValue | null>(null);

function readCartRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function writeCartItems(nextItems: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignorar errores de almacenamiento si el navegador restringe localStorage
  }
}

function subscribeCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getServerSnapshot(): string {
  return "[]";
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeCart,
    readCartRaw,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const items = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(rawCart) as CartItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawCart]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = useCallback(
    (instrument: Instrument) => {
      const existing = items.find((i) => i.instrument.id === instrument.id);
      if (existing) {
        if (existing.quantity < instrument.stock) {
          writeCartItems(
            items.map((i) =>
              i.instrument.id === instrument.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          );
        }
      } else if (instrument.stock > 0) {
        writeCartItems([...items, { instrument, quantity: 1 }]);
      }
      setIsOpen(true);
    },
    [items]
  );

  const removeItem = useCallback(
    (instrumentId: string) => {
      writeCartItems(items.filter((i) => i.instrument.id !== instrumentId));
    },
    [items]
  );

  const updateQuantity = useCallback(
    (instrumentId: string, quantity: number) => {
      if (quantity <= 0) {
        writeCartItems(items.filter((i) => i.instrument.id !== instrumentId));
        return;
      }

      writeCartItems(
        items.map((i) => {
          if (i.instrument.id !== instrumentId) return i;
          const clamped = Math.min(quantity, i.instrument.stock);
          return { ...i, quantity: clamped };
        })
      );
    },
    [items]
  );

  const clearCart = useCallback(() => {
    writeCartItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (acc, item) => acc + item.instrument.price * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return ctx;
}
