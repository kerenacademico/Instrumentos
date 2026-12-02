"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { VerticalRailNav } from "@/components/VerticalRailNav";
import { CanvasActivityProvider } from "@/context/CanvasActivityContext";
import { CartProvider } from "@/context/CartContext";
import { StoreFilterProvider } from "@/context/StoreFilterContext";

function RouteScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;
    window.dispatchEvent(new Event("scroll"));
  }, [pathname]);

  return null;
}

export function StoreShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <StoreFilterProvider>
        <CanvasActivityProvider>
          <Suspense fallback={null}>
            <RouteScrollReset />
          </Suspense>
          <Header />
          <VerticalRailNav />
          <main className="relative flex-1">{children}</main>
          <footer className="border-t border-white/10 bg-slate-950/50 py-6 text-center text-xs text-slate-300 backdrop-blur-md">
            Sonora Studio · Tienda de Instrumentos Musicales
          </footer>
          <CartDrawer />
        </CanvasActivityProvider>
      </StoreFilterProvider>
    </CartProvider>
  );
}
