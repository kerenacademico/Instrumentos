"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import type { ScrollStageState } from "@/components/ScrollytellingStageCanvas";
import { SoundPreviewButton } from "@/components/SoundPreviewButton";
import type {
  DualFaceControlState,
  DualFaceMode,
} from "@/components/three/DualFacePlate3D";
import { CATEGORY_LABELS, formatPrice } from "@/data/instruments";
import { getResolvedShowcaseStages } from "@/data/showcaseStages";

const ScrollytellingStageCanvas = dynamic(
  () =>
    import("@/components/ScrollytellingStageCanvas").then(
      (mod) => mod.ScrollytellingStageCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-cyan-200/80">
        Preparando escenario 2.5D inmersivo...
      </div>
    ),
  }
);

const FACE_MODE_OPTIONS: { value: DualFaceMode; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "front", label: "Frente" },
  { value: "back", label: "Reverso" },
];

export function ScrollytellingShowcaseClient() {
  const stages = useMemo(() => getResolvedShowcaseStages(), []);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollStateRef = useRef<ScrollStageState>({
    continuousIndex: 0,
    activeIndex: 0,
  });
  const plateControlRefs = useRef<DualFaceControlState[]>(
    stages.map(() => ({
      mode: "auto",
      activeSide: "front",
      cycleElapsed: 0,
    }))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isCanvasVisible, setIsCanvasVisible] = useState(false);
  const [plateModes, setPlateModes] = useState<DualFaceMode[]>(() =>
    stages.map(() => "auto")
  );
  const [lastSides, setLastSides] = useState<("front" | "back")[]>(() =>
    stages.map(() => "front")
  );

  const handleFaceModeChange = (stageIdx: number, mode: DualFaceMode) => {
    const ctrl = plateControlRefs.current[stageIdx];
    if (ctrl) {
      ctrl.mode = mode;
      ctrl.cycleElapsed = 0;
      if (mode !== "auto") {
        ctrl.activeSide = mode;
      }
    }

    setPlateModes((prev) =>
      prev.map((item, idx) => (idx === stageIdx ? mode : item))
    );
    if (mode !== "auto") {
      setLastSides((prev) =>
        prev.map((item, idx) => (idx === stageIdx ? mode : item))
      );
    }
  };

  const handleDirectFlip = useCallback(
    (stageIdx: number, nextSide: "front" | "back") => {
      setPlateModes((prev) =>
        prev.map((item, idx) => (idx === stageIdx ? "auto" : item))
      );
      setLastSides((prev) =>
        prev.map((item, idx) => (idx === stageIdx ? nextSide : item))
      );
    },
    []
  );

  // Pausar WebGL cuando el bloque completo sale del viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCanvasVisible(entry.isIntersecting);
      },
      { rootMargin: "180px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sincronización continua del progreso de scroll hacia scrollStateRef sin re-renders por fotograma
  useEffect(() => {
    const updateScrollProgress = () => {
      const container = containerRef.current;
      if (!container || stages.length <= 1) return;

      const rect = container.getBoundingClientRect();
      const viewportH = Math.max(1, window.innerHeight);
      const scrollableDistance = Math.max(1, rect.height - viewportH);
      const traveled = Math.min(scrollableDistance, Math.max(0, -rect.top));
      const continuous = (traveled / scrollableDistance) * (stages.length - 1);

      scrollStateRef.current.continuousIndex = continuous;
      const rounded = Math.min(
        stages.length - 1,
        Math.max(0, Math.round(continuous))
      );

      if (scrollStateRef.current.activeIndex !== rounded) {
        scrollStateRef.current.activeIndex = rounded;
        setActiveIndex(rounded);
      }
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, [stages.length]);

  const scrollToStage = (index: number) => {
    const target = sectionRefs.current[index];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeStage = stages[activeIndex] ?? stages[0];
  const wordAlignClass =
    activeStage?.hudSide === "right"
      ? "lg:justify-start lg:pl-16"
      : "lg:justify-end lg:pr-16";

  return (
    <section
      id="escenarios"
      ref={containerRef}
      aria-label="Recorrido inmersivo por instrumento"
      className="relative"
    >
      {/* Escenario sticky único: atmósfera, palabra gigante y único <Canvas> WebGL */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Capas atmosféricas por escenario con crossfade suave */}
        {stages.map((stage, idx) => (
          <div
            key={`${stage.id}-glow`}
            aria-hidden="true"
            style={{ background: stage.backdropGlow }}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Viñeta superior/inferior para transición limpia entre portada y colección */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-950/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 to-transparent"
        />

        {/* Palabra editorial gigante alineada al lado opuesto de la tarjeta HUD */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-6 transition-all duration-700 ${wordAlignClass}`}
        >
          {stages.map((stage, idx) => {
            const isCurrent = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <span
                key={`${stage.id}-word`}
                className={`absolute font-black uppercase tracking-tighter select-none transition-all duration-700 ease-out text-[22vw] leading-none sm:text-[17vw] lg:text-[13vw] ${
                  stage.wordClass
                } ${
                  isCurrent
                    ? "translate-y-0 scale-100 opacity-100"
                    : isPast
                    ? "-translate-y-12 scale-95 opacity-0"
                    : "translate-y-12 scale-105 opacity-0"
                }`}
              >
                {stage.giantWord}
              </span>
            );
          })}
        </div>

        {/* Único Canvas 3D persistente */}
        <div className="relative z-0 h-full w-full">
          <ScrollytellingStageCanvas
            stages={stages}
            scrollStateRef={scrollStateRef}
            plateControlRefs={plateControlRefs}
            onPlateSideFlip={handleDirectFlip}
            isVisible={isCanvasVisible}
          />
        </div>

        {/* Rail lateral discreto de progreso entre escenarios */}
        <aside
          aria-label="Indicador de escenarios"
          className="pointer-events-auto absolute top-1/2 right-4 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 md:flex lg:right-6"
        >
          {stages.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`${stage.id}-rail`}
                type="button"
                onClick={() => scrollToStage(idx)}
                className={`group flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-widest uppercase backdrop-blur-xl transition ${
                  active
                    ? "border-white/30 bg-slate-950/80 text-white shadow-lg shadow-black/40"
                    : "border-white/10 bg-slate-950/45 text-slate-400 hover:border-white/25 hover:text-slate-200"
                }`}
              >
                <span>{stage.indexLabel}</span>
                <span
                  className={`transition-all ${
                    active
                      ? "max-w-20 opacity-100"
                      : "max-w-0 overflow-hidden opacity-0 group-hover:max-w-20 group-hover:opacity-100"
                  }`}
                >
                  {stage.giantWord}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    active ? "bg-amber-300" : "bg-white/30"
                  }`}
                />
              </button>
            );
          })}
        </aside>
      </div>

      {/* Pista vertical de los 6 bloques con tarjetas HUD alternadas (izq/der) */}
      <div className="pointer-events-none relative z-10 -mt-[100vh]">
        {stages.map((stage, idx) => {
          const { instrument } = stage;
          const cardAlignClass =
            stage.hudSide === "right" ? "lg:justify-end" : "lg:justify-start";
          const currentMode = plateModes[idx] ?? "auto";
          const currentSide = lastSides[idx] ?? "front";

          return (
            <article
              key={stage.id}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className={`mx-auto flex min-h-[108vh] max-w-7xl items-end px-4 pt-20 pb-10 sm:px-6 lg:items-center lg:px-10 lg:py-24 ${cardAlignClass}`}
            >
              <div className="pointer-events-auto w-full max-w-md rounded-2xl border border-white/15 bg-slate-950/72 p-6 shadow-2xl shadow-black/55 backdrop-blur-2xl sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-widest uppercase ${stage.badgeClass}`}
                  >
                    {stage.eyebrow}
                  </span>
                  <span className="text-xs font-medium text-slate-300">
                    {CATEGORY_LABELS[instrument.category]}
                  </span>
                </div>

                <p className="mt-4 text-xs font-medium tracking-wide text-slate-400 uppercase">
                  {instrument.brand} · {stage.moodLabel}
                </p>

                <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {instrument.name}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {instrument.shortDescription}
                </p>

                {/* Selector de vistas frente/reverso para cada instrumento 2.5D */}
                <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-200">
                      Vista 2.5D ·{" "}
                      {currentMode === "auto"
                        ? `Auto (${
                            currentSide === "front" ? "Frente" : "Reverso"
                          })`
                        : currentMode === "front"
                        ? "Frente fijo"
                        : "Reverso fijo"}
                    </span>
                    <div
                      role="group"
                      aria-label={`Alternar vista frontal y trasera de ${instrument.name}`}
                      className="inline-flex gap-1"
                    >
                      {FACE_MODE_OPTIONS.map((option) => {
                        const selected = currentMode === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() =>
                              handleFaceModeChange(idx, option.value)
                            }
                            className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                              selected
                                ? "bg-amber-400 text-slate-950"
                                : "text-slate-300 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {instrument.backImageUrl
                      ? "Se voltea sola suavemente o haz clic sobre la placa 2.5D para girarla al instante."
                      : "Haz clic sobre la placa 2.5D para girarla al instante."}
                  </p>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                  <span className="text-2xl font-extrabold text-amber-300">
                    {formatPrice(instrument.price)}
                  </span>
                  <span className="text-xs text-slate-300">
                    Stock:{" "}
                    <strong className="font-semibold text-white">
                      {instrument.stock} uds.
                    </strong>
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <SoundPreviewButton
                    category={instrument.category}
                    className="w-full sm:flex-1"
                  />
                  <AddToCartButton
                    instrument={instrument}
                    className="w-full sm:flex-1"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <Link
                    href={`/instruments/${instrument.slug}`}
                    className="font-semibold text-cyan-300 transition hover:text-cyan-200"
                  >
                    Explorar ficha y visor 3D →
                  </Link>
                  {idx < stages.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => scrollToStage(idx + 1)}
                      className="text-slate-400 transition hover:text-white"
                    >
                      Siguiente escenario ↓
                    </button>
                  ) : (
                    <a
                      href="#catalogo"
                      className="text-amber-300 transition hover:text-amber-200"
                    >
                      Ir a The Collection ↓
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
