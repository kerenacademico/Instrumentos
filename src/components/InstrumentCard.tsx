"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { SoundPreviewButton } from "@/components/SoundPreviewButton";
import { CATEGORY_LABELS, formatPrice } from "@/data/instruments";
import { Instrument } from "@/types/instrument";

interface InstrumentCardProps {
  instrument: Instrument;
}

export function InstrumentCard({ instrument }: InstrumentCardProps) {
  const [imageError, setImageError] = useState(false);
  const [showBack, setShowBack] = useState(false);

  const activeImageUrl =
    showBack && instrument.backImageUrl
      ? instrument.backImageUrl
      : instrument.imageUrl;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/45 shadow-2xl shadow-black/45 backdrop-blur-xl transition duration-300 hover:border-amber-400/35 hover:bg-black/55">
      {/* Imagen real del producto con alternancia limpia frente/reverso si aplica */}
      <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-slate-950/70">
        <Link
          href={`/instruments/${instrument.slug}`}
          className="relative flex h-full w-full items-center justify-center"
        >
          {!imageError ? (
            <Image
              src={activeImageUrl}
              alt={`${instrument.brand} ${instrument.name}${
                showBack ? " (vista trasera)" : " (vista frontal)"
              }`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setImageError(true)}
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="absolute inset-0 opacity-35"
              style={{
                background: `radial-gradient(circle at center, ${instrument.accentColor}, transparent 70%)`,
              }}
            />
          )}
        </Link>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-md">
            {CATEGORY_LABELS[instrument.category]}
          </span>
          <span className="rounded-full border border-cyan-400/35 bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 backdrop-blur-md">
            3D
          </span>
        </div>

        {instrument.backImageUrl && (
          <button
            type="button"
            onClick={() => {
              setImageError(false);
              setShowBack((prev) => !prev);
            }}
            className="absolute right-3 bottom-3 z-10 rounded-lg border border-white/20 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-100"
          >
            {showBack ? "Ver frente" : "Ver reverso"}
          </button>
        )}
      </div>

      {/* Información */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-slate-300">
              {instrument.brand}
            </p>
            <Link
              href={`/instruments/${instrument.slug}`}
              className="mt-0.5 block text-base font-semibold text-white transition group-hover:text-amber-300"
            >
              {instrument.name}
            </Link>
          </div>
          <span className="shrink-0 text-base font-bold text-amber-300">
            {formatPrice(instrument.price)}
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 flex-1 text-sm text-slate-300">
          {instrument.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
          <span>
            Stock:{" "}
            <strong className="font-semibold text-white">
              {instrument.stock} uds.
            </strong>
          </span>
          <Link
            href={`/instruments/${instrument.slug}`}
            className="font-medium text-cyan-300 hover:text-cyan-200"
          >
            Ver detalle →
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <SoundPreviewButton
            category={instrument.category}
            className="w-full"
          />
          <AddToCartButton instrument={instrument} className="w-full" />
        </div>
      </div>
    </article>
  );
}
