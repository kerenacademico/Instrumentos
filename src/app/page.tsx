import { CatalogClient } from "@/components/CatalogClient";
import { HeroMusicClient } from "@/components/HeroMusicClient";
import { INSTRUMENTS } from "@/data/instruments";

export default function HomePage() {
  return (
    <div className="relative">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Encabezado editorial Backstage & Vinyl Lounge + módulo 3D arriba a la derecha */}
        <section className="mb-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-black/45 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Backstage & Vinyl Lounge
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Instrumentos de boutique para sesiones inolvidables
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Descubre nuestra colección curada de guitarras, bajos, teclados y
              percusión. Escucha una muestra sonora en vivo, explora cada pieza
              en 3D y completa tu compra de forma segura con Stripe.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:from-amber-300 hover:to-amber-400"
              >
                Explorar colección ↓
              </a>
              <span className="rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-xs font-medium text-slate-300 backdrop-blur-md">
                Audio interactivo Web Audio · Vista 3D
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroMusicClient />
          </div>
        </section>

        <div id="catalogo" className="scroll-mt-24">
          <CatalogClient instruments={INSTRUMENTS} />
        </div>
      </div>
    </div>
  );
}
