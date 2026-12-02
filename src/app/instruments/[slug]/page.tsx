import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { DualPhotoSwitcher } from "@/components/DualPhotoSwitcher";
import { InstrumentViewerClient } from "@/components/InstrumentViewerClient";
import { SoundPreviewButton } from "@/components/SoundPreviewButton";
import {
  CATEGORY_LABELS,
  INSTRUMENTS,
  formatPrice,
  getInstrumentBySlug,
} from "@/data/instruments";

interface InstrumentDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INSTRUMENTS.map((instrument) => ({
    slug: instrument.slug,
  }));
}

export default async function InstrumentDetailPage({
  params,
}: InstrumentDetailPageProps) {
  const { slug } = await params;
  const instrument = getInstrumentBySlug(slug);

  if (!instrument) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/15 hover:text-white"
      >
        ← Volver al catálogo
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Visor 3D interactivo (cargado con next/dynamic y ssr: false) */}
        <div className="lg:col-span-7">
          <InstrumentViewerClient
            name={instrument.name}
            brand={instrument.brand}
            category={instrument.category}
            modelUrl={instrument.modelUrl}
            imageUrl={instrument.imageUrl}
            backImageUrl={instrument.backImageUrl}
            hasPhotoAsset={instrument.hasPhotoAsset}
            highlight={instrument.specs.highlight}
            hasGlbModel={instrument.hasGlbModel}
            accentColor={instrument.accentColor}
          />
          {instrument.hasPhotoAsset !== false && instrument.backImageUrl && (
            <DualPhotoSwitcher
              name={instrument.name}
              frontUrl={instrument.imageUrl}
              backUrl={instrument.backImageUrl}
            />
          )}
        </div>

        {/* Ficha técnica y compra en Glassmorphism */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                {CATEGORY_LABELS[instrument.category]}
              </span>
              <span className="text-xs font-medium text-slate-300">
                Stock disponible:{" "}
                <strong className="text-white">{instrument.stock} uds.</strong>
              </span>
            </div>

            <p className="mt-4 text-sm font-medium text-slate-300">
              {instrument.brand}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {instrument.name}
            </h1>

            <p className="mt-4 text-3xl font-extrabold text-amber-300">
              {formatPrice(instrument.price)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              {instrument.description}
            </p>

            {/* Especificaciones */}
            <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-md">
                <dt className="text-xs text-slate-400">Materiales</dt>
                <dd className="mt-1 font-medium text-white">
                  {instrument.specs.material}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-md">
                <dt className="text-xs text-slate-400">Origen</dt>
                <dd className="mt-1 font-medium text-white">
                  {instrument.specs.origin}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-md">
                <dt className="text-xs text-slate-400">Peso aproximado</dt>
                <dd className="mt-1 font-medium text-white">
                  {instrument.specs.weight}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-md">
                <dt className="text-xs text-slate-400">Detalle clave</dt>
                <dd className="mt-1 font-medium text-white">
                  {instrument.specs.highlight}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
            <SoundPreviewButton
              category={instrument.category}
              className="w-full py-3"
            />
            <AddToCartButton instrument={instrument} className="w-full py-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
