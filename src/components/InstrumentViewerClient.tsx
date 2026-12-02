"use client";

import dynamic from "next/dynamic";
import { InstrumentCategory } from "@/types/instrument";

interface InstrumentViewerClientProps {
  name: string;
  brand?: string;
  category: InstrumentCategory;
  modelUrl: string;
  imageUrl?: string;
  backImageUrl?: string;
  hasPhotoAsset?: boolean;
  highlight?: string;
  hasGlbModel?: boolean;
  accentColor: string;
}

const InstrumentViewer3D = dynamic(
  () =>
    import("@/components/InstrumentViewer3D").then(
      (mod) => mod.InstrumentViewer3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-2xl border border-white/15 bg-slate-900/45 text-sm text-slate-300 shadow-2xl shadow-black/40 backdrop-blur-xl sm:h-[500px]">
        Cargando visor interactivo...
      </div>
    ),
  }
);

export function InstrumentViewerClient(props: InstrumentViewerClientProps) {
  return <InstrumentViewer3D {...props} />;
}
