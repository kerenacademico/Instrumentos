import { CatalogClient } from "@/components/CatalogClient";
import { HeroMusicClient } from "@/components/HeroMusicClient";
import { INSTRUMENTS } from "@/data/instruments";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Portada cinematográfica 100vh con emblema 3D ensamblado al centro */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8 text-center sm:px-6 lg:px-8">
        <HeroMusicClient />

        <div className="mt-4 flex flex-col items-center">
          <h1 className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-blue-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
            Sonora Studio
          </h1>

          <a
            href="#catalogo"
            className="mt-6 inline-flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-300 transition hover:text-cyan-300"
          >
            <span>Desliza para explorar la colección</span>
            <svg
              className="h-5 w-5 animate-bounce text-cyan-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
              />
            </svg>
          </a>
        </div>
      </section>

      {/* Catálogo completo con tarjetas Glassmorphism, Web Audio y Stripe */}
      <div
        id="catalogo"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-8 pb-16 sm:px-6 lg:px-8"
      >
        <CatalogClient instruments={INSTRUMENTS} />
      </div>
    </div>
  );
}
