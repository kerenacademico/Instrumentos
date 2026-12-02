"use client";

import { useState } from "react";
import Image from "next/image";

interface DualPhotoSwitcherProps {
  name: string;
  frontUrl: string;
  backUrl: string;
}

export function DualPhotoSwitcher({
  name,
  frontUrl,
  backUrl,
}: DualPhotoSwitcherProps) {
  const [side, setSide] = useState<"front" | "back">("front");
  const activeUrl = side === "front" ? frontUrl : backUrl;

  return (
    <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-xl shadow-black/30 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
          Galería de estudio · {side === "front" ? "Vista frontal" : "Vista trasera"}
        </span>
        <div
          role="group"
          aria-label="Seleccionar vista frontal o trasera"
          className="inline-flex gap-1.5 rounded-xl border border-white/10 bg-slate-950/60 p-1"
        >
          <button
            type="button"
            onClick={() => setSide("front")}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              side === "front"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Frente
          </button>
          <button
            type="button"
            onClick={() => setSide("back")}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              side === "back"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Reverso
          </button>
        </div>
      </div>

      <div className="relative h-56 w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950/75 sm:h-64">
        <Image
          src={activeUrl}
          alt={`${name} — ${side === "front" ? "vista frontal" : "vista trasera"}`}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-contain p-2"
        />
      </div>
    </div>
  );
}
