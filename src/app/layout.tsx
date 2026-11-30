import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sonora Studio | Tienda de Instrumentos Musicales",
  description:
    "Catálogo de guitarras, bajos, teclados y percusión con visor 3D interactivo y compra segura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-slate-950 text-white selection:bg-cyan-400/30 selection:text-white">
        {/* Fondo de estudio musical con overlay oscuro y luces ambientales */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div
            className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat opacity-75"
            style={{ backgroundImage: "url('/images/fondo-tienda.jpg')" }}
          />
          <div className="absolute inset-0 bg-slate-950/50" />

          {/* Degradados ambientales difuminados */}
          <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-cyan-500/25 blur-3xl" />
          <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-blue-700/30 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
        </div>

        <CartProvider>
          <Header />
          <main className="relative flex-1">{children}</main>
          <footer className="border-t border-white/10 bg-slate-950/50 py-6 text-center text-xs text-slate-300 backdrop-blur-md">
            Sonora Studio · Tienda de Instrumentos Musicales
          </footer>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
