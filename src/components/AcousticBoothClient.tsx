"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AddToCartButton } from "@/components/AddToCartButton";
import type {
  DualFaceControlState,
  DualFaceMode,
} from "@/components/three/DualFacePlate3D";
import { useCanvasActivity } from "@/context/CanvasActivityContext";
import { useStoreFilter } from "@/context/StoreFilterContext";
import { formatPrice } from "@/data/instruments";
import { SOUND_SYSTEMS } from "@/data/soundSystems";
import { SoundProfileId } from "@/types/soundSystem";
import type { SoundSystem } from "@/types/soundSystem";

const AcousticBoothCanvas = dynamic(
  () =>
    import("@/components/AcousticBoothCanvas").then(
      (mod) => mod.AcousticBoothCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center text-sm text-cyan-200/80 sm:h-[440px] lg:h-[520px]">
        Calibrando estación acústica 2.5D...
      </div>
    ),
  }
);

const FACE_MODE_OPTIONS: { value: DualFaceMode; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "front", label: "Frente" },
  { value: "back", label: "Reverso" },
];

interface AcousticBoothClientProps {
  systems?: SoundSystem[];
}

function playAcousticProfile(
  ctx: AudioContext,
  profileId: SoundProfileId
): void {
  const now = ctx.currentTime;

  if (profileId === "studio-monitor") {
    const freqs = [220, 329.63, 440, 659.25, 880];
    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.95);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.0);
    });
    return;
  }

  if (profileId === "pa-active") {
    const freqs = [110, 220, 277.18, 329.63, 554.37];
    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(3600, now + 0.25);
      filter.frequency.exponentialRampToValueAtTime(1200, now + 1.15);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.25);
    });
    return;
  }

  if (profileId === "subwoofer") {
    const pulses = [
      { startFreq: 95, endFreq: 38, offset: 0, dur: 0.48 },
      { startFreq: 82, endFreq: 42, offset: 0.45, dur: 0.48 },
      { startFreq: 74, endFreq: 34, offset: 0.88, dur: 0.5 },
    ];
    pulses.forEach(({ startFreq, endFreq, offset, dur }) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, start);
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + 0.14);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(135, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.42, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });
    return;
  }

  if (profileId === "line-array") {
    const freqs = [293.66, 440, 554.37, 880];
    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.06;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1900, start);
      filter.Q.setValueAtTime(0.8, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.13, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 1.05);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.1);
    });
    return;
  }

  if (profileId === "stage-wedge") {
    const notes = [
      { freq: 196.0, offset: 0 },
      { freq: 392.0, offset: 0.18 },
      { freq: 493.88, offset: 0.36 },
    ];
    notes.forEach(({ freq, offset }) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, start);

      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1500, start);
      filter.Q.setValueAtTime(1.5, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
    return;
  }

  const freqs = [146.83, 220, 293.66, 369.99];
  freqs.forEach((freq, idx) => {
    const start = now + idx * 0.05;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, start);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1250, start);
    filter.Q.setValueAtTime(1.8, start);
    filter.frequency.exponentialRampToValueAtTime(520, start + 1.1);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.14, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 1.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 1.2);
  });
}

export function AcousticBoothClient({
  systems = SOUND_SYSTEMS,
}: AcousticBoothClientProps) {
  if (systems.length === 0) {
    throw new Error("AcousticBoothClient requiere al menos un sistema acústico.");
  }

  const { activeBafleIndex, setActiveBafleIndex } = useStoreFilter();
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const audioPulseRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const plateControlRefs = useRef<DualFaceControlState[]>(
    systems.map(() => ({
      mode: "auto",
      activeSide: "front",
      cycleElapsed: 0,
    }))
  );

  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [plateModes, setPlateModes] = useState<Record<string, DualFaceMode>>(
    () => Object.fromEntries(systems.map((s) => [s.id, "auto"]))
  );
  const [lastSides, setLastSides] = useState<Record<string, "front" | "back">>(
    () => Object.fromEntries(systems.map((s) => [s.id, "front"]))
  );

  const activeSystemId = SOUND_SYSTEMS[activeBafleIndex]?.id;
  const requestedIndex = systems.findIndex(
    (system) => system.id === activeSystemId
  );
  const safeIndex = requestedIndex >= 0 ? requestedIndex : 0;
  const activeSystem = systems[safeIndex];
  const currentMode = plateModes[activeSystem.id] ?? "auto";
  const currentSide = lastSides[activeSystem.id] ?? "front";
  const isCanvasActive = useCanvasActivity("acoustic-booth", isVisible);

  useEffect(() => {
    activeIndexRef.current = safeIndex;
  }, [safeIndex]);

  useEffect(() => {
    const el = canvasContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.intersectionRatio >= 0.4);
      },
      { rootMargin: "0px", threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const handleFaceModeChange = (mode: DualFaceMode) => {
    const ctrl = plateControlRefs.current[safeIndex];
    if (ctrl) {
      ctrl.mode = mode;
      ctrl.cycleElapsed = 0;
      if (mode !== "auto") {
        ctrl.activeSide = mode;
      }
    }

    setPlateModes((prev) => ({ ...prev, [activeSystem.id]: mode }));
    if (mode !== "auto") {
      setLastSides((prev) => ({ ...prev, [activeSystem.id]: mode }));
    }
  };

  const handleDirectFlip = useCallback(
    (systemId: string, nextSide: "front" | "back") => {
      setPlateModes((prev) => ({ ...prev, [systemId]: "auto" }));
      setLastSides((prev) => ({ ...prev, [systemId]: nextSide }));
    },
    []
  );

  async function handleListenProfile() {
    if (typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    if (audioCtxRef.current.state === "suspended") {
      await audioCtxRef.current.resume();
    }

    playAcousticProfile(audioCtxRef.current, activeSystem.profileId);
    audioPulseRef.current = true;
    setIsPlaying(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      audioPulseRef.current = false;
      setIsPlaying(false);
    }, 1350);
  }

  return (
    <section
      id="bafles"
      aria-labelledby="acoustic-booth-heading"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24"
    >
      {systems.map((sys, idx) => (
        <div
          key={`${sys.id}-glow`}
          aria-hidden="true"
          style={{ background: sys.backdropGlow }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            idx === safeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden lg:justify-end lg:pr-12"
      >
        <span className="text-[19vw] leading-none font-black tracking-tighter text-white/[0.04] uppercase select-none sm:text-[14vw] lg:text-[11vw]">
          SOUND LAB
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-14">
        <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-cyan-300 uppercase">
              Acoustic Booth · Sound Lab
            </p>
            <h2
              id="acoustic-booth-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Equipos de Sonido & Bafles
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-300">
            Alterna entre {systems.length} canales de amplificación, gira sus vistas 2.5D y
            escucha en tiempo real su perfil de respuesta acústica.
          </p>
        </header>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/15 bg-slate-950/75 p-6 shadow-2xl shadow-black/55 backdrop-blur-2xl sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold tracking-widest uppercase ${activeSystem.badgeClass}`}
              >
                {activeSystem.channelLabel}
              </span>
              <span className="text-xs font-medium text-slate-300">
                {activeSystem.shortTag}
              </span>
            </div>

            <p className="mt-4 text-xs font-medium tracking-wide text-slate-400 uppercase">
              {activeSystem.brand}
            </p>
            <h3 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {activeSystem.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {activeSystem.shortDescription}
            </p>

            {/* Control de vista 2.5D frente/reverso del bafle */}
            <div className="mt-4 space-y-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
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
                  aria-label={`Alternar vista frontal y trasera de ${activeSystem.name}`}
                  className="inline-flex gap-1"
                >
                  {FACE_MODE_OPTIONS.map((option) => {
                    const selected = currentMode === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleFaceModeChange(option.value)}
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
                Haz clic sobre la placa 2.5D para ver sus conexiones traseras al
                instante.
              </p>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <dt className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Potencia RMS
                </dt>
                <dd className="mt-1 text-xs font-bold text-white">
                  {activeSystem.specs.rmsPower}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <dt className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Frecuencia
                </dt>
                <dd className="mt-1 text-xs font-bold text-white">
                  {activeSystem.specs.frequencyResponse}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <dt className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Uso ideal
                </dt>
                <dd className="mt-1 text-xs font-bold text-white">
                  {activeSystem.specs.idealUse}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
              <span className="text-2xl font-extrabold text-amber-300">
                {formatPrice(activeSystem.price)}
              </span>
              <span className="text-xs text-slate-300">
                Stock:{" "}
                <strong className="font-semibold text-white">
                  {activeSystem.stock} uds.
                </strong>
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleListenProfile}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:flex-1 sm:text-sm ${
                  isPlaying
                    ? "border-cyan-300 bg-cyan-400/20 text-cyan-100 shadow-lg shadow-cyan-500/25"
                    : "border-white/20 bg-white/10 text-white hover:border-cyan-300/60 hover:bg-white/15"
                }`}
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
                  />
                </svg>
                <span>
                  {isPlaying
                    ? "Emitiendo perfil..."
                    : "Escuchar perfil acústico"}
                </span>
              </button>

              <AddToCartButton
                instrument={activeSystem}
                className="w-full sm:flex-1"
              />
            </div>
          </div>

          <div ref={canvasContainerRef} className="relative lg:col-span-7">
            {isCanvasActive ? (
              <AcousticBoothCanvas
                systems={systems}
                activeIndexRef={activeIndexRef}
                audioPulseRef={audioPulseRef}
                plateControlRefs={plateControlRefs}
                onPlateSideFlip={handleDirectFlip}
                isVisible
              />
            ) : (
              <div
                aria-hidden="true"
                className="h-[360px] w-full sm:h-[440px] lg:h-[520px]"
              />
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Selector de canales de bafles"
          className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-slate-950/55 p-2.5 shadow-xl shadow-black/40 backdrop-blur-xl sm:grid-cols-3 lg:grid-cols-6"
        >
          {systems.map((sys, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  const globalIndex = SOUND_SYSTEMS.findIndex(
                    (system) => system.id === sys.id
                  );
                  if (globalIndex >= 0) setActiveBafleIndex(globalIndex);
                }}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-white/25 bg-white/10 text-white"
                    : "border-transparent bg-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                    {sys.channelLabel}
                  </span>
                  <span className="mt-0.5 block truncate text-xs font-semibold">
                    {sys.shortTag}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: sys.accentColor }}
                  className={`h-2 w-2 shrink-0 rounded-full transition ${
                    active ? "scale-125 opacity-100" : "opacity-40"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
