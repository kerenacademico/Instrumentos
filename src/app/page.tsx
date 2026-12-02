import Link from "next/link";
import { AccessoriesSectionClient } from "@/components/AccessoriesSectionClient";
import { AcousticBoothClient } from "@/components/AcousticBoothClient";
import { HeroMusicClient } from "@/components/HeroMusicClient";
import { ScrollytellingShowcaseClient } from "@/components/ScrollytellingShowcaseClient";
import { ACCESSORIES } from "@/data/accessories";
import { SOUND_SYSTEMS } from "@/data/soundSystems";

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

          <Link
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
          </Link>
        </div>
      </section>

      <nav
        aria-label="Explorar salas completas"
        className="mx-auto mb-12 flex max-w-5xl flex-wrap justify-center gap-3 px-4 sm:px-6"
      >
        {[
          { href: "/instrumentos", label: "Sala de instrumentos" },
          { href: "/bafles", label: "Sala de bafles" },
          { href: "/accesorios", label: "Rack de accesorios" },
        ].map((room) => (
          <Link
            key={room.href}
            href={room.href}
            className="rounded-full border border-white/15 bg-slate-950/60 px-4 py-2 text-xs font-medium text-slate-200 shadow-lg shadow-black/20 backdrop-blur-xl transition hover:border-cyan-300/50 hover:text-cyan-100"
          >
            {room.label}
          </Link>
        ))}
      </nav>

      {/* Scrollytelling inmersivo de Instrumentos (incluyendo Trompetas y Violines) */}
      <ScrollytellingShowcaseClient />

      {/* Estación de Escucha interactiva para Equipos de Sonido & Bafles (6 canales) */}
      <AcousticBoothClient systems={SOUND_SYSTEMS} />

      {/* Apartado ligero de Micrófonos, Cables y Repuestos */}
      <AccessoriesSectionClient accessories={ACCESSORIES} />
    </div>
  );
}
