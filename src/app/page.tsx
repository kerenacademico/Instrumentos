import { CatalogClient } from "@/components/CatalogClient";
import { HeroMusicClient } from "@/components/HeroMusicClient";
import { ScrollytellingShowcaseClient } from "@/components/ScrollytellingShowcaseClient";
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
            href="#escenarios"
            className="mt-6 inline-flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-300 transition hover:text-cyan-300"
          >
            <span>Desliza para explorar los escenarios</span>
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

      {/* Scrollytelling inmersivo por instrumento (único Canvas sticky) */}
      <ScrollytellingShowcaseClient />

      {/* Sección THE COLLECTION con catálogo completo, Web Audio API y Stripe */}
      <section
        id="catalogo"
        aria-labelledby="collection-heading"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 pb-20 sm:px-6 lg:px-8"
      >
        <header className="mb-10 flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-cyan-300 uppercase">
              Catálogo Completo · Backstage Lounge
            </p>
            <h2
              id="collection-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl"
            >
              The Collection
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Filtra por categoría, escucha una muestra sonora en tiempo real y
            explora cada pieza en su visor 3D interactivo.
          </p>
        </header>

        <CatalogClient instruments={INSTRUMENTS} />
      </section>
    </div>
  );
}
