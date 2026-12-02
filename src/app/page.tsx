import { AccessoriesSectionClient } from "@/components/AccessoriesSectionClient";
import { AcousticBoothClient } from "@/components/AcousticBoothClient";
import { CollectionQuickIndex } from "@/components/CollectionQuickIndex";
import { HeroMusicClient } from "@/components/HeroMusicClient";
import { ScrollytellingShowcaseClient } from "@/components/ScrollytellingShowcaseClient";
import { VerticalRailNav } from "@/components/VerticalRailNav";
import { StoreFilterProvider } from "@/context/StoreFilterContext";
import { ACCESSORIES } from "@/data/accessories";
import { INSTRUMENTS } from "@/data/instruments";
import { SOUND_SYSTEMS } from "@/data/soundSystems";

export default function HomePage() {
  return (
    <StoreFilterProvider>
      <div className="relative">
        {/* Riel de navegación vertical tipo píldora con burbuja deslizante */}
        <VerticalRailNav />

        {/* Portada cinematográfica 100vh con emblema 3D ensamblado al centro */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8 text-center sm:px-6 lg:px-8">
          <HeroMusicClient />

          <div className="mt-4 flex flex-col items-center">
            <h1 className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-blue-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
              Sonora Studio
            </h1>

            <a
              href="#instrumentos"
              className="mt-6 inline-flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-300 transition hover:text-cyan-300"
            >
              <span>Desliza para explorar</span>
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

        {/* Scrollytelling inmersivo de Instrumentos (incluyendo Trompetas y Violines) */}
        <ScrollytellingShowcaseClient />

        {/* Estación de Escucha interactiva para Equipos de Sonido & Bafles (6 canales) */}
        <AcousticBoothClient />

        {/* Apartado ligero de Micrófonos, Cables y Repuestos */}
        <AccessoriesSectionClient accessories={ACCESSORIES} />

        {/* Índice y buscador rápido compacto */}
        <CollectionQuickIndex
          instruments={INSTRUMENTS}
          soundSystems={SOUND_SYSTEMS}
          accessories={ACCESSORIES}
        />
      </div>
    </StoreFilterProvider>
  );
}
