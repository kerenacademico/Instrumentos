"use client";

import dynamic from "next/dynamic";

const HeroMusicScene = dynamic(
  () =>
    import("@/components/HeroMusicScene").then((mod) => mod.HeroMusicScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] w-full items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-sm text-slate-300 shadow-2xl shadow-black/45 backdrop-blur-xl sm:h-[320px]">
        Cargando consola 3D...
      </div>
    ),
  }
);

export function HeroMusicClient() {
  return <HeroMusicScene />;
}
