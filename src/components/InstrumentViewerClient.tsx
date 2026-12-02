"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useCanvasActivity } from "@/context/CanvasActivityContext";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isCanvasActive = useCanvasActivity("instrument-detail", isVisible);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.intersectionRatio >= 0.2),
      { rootMargin: "0px", threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      {isCanvasActive ? (
        <InstrumentViewer3D
          key={`${props.imageUrl ?? ""}:${props.backImageUrl ?? ""}`}
          {...props}
          isCanvasActive
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-[420px] w-full rounded-2xl border border-white/15 bg-slate-900/45 shadow-2xl shadow-black/40 backdrop-blur-xl sm:h-[500px]"
        />
      )}
    </div>
  );
}
