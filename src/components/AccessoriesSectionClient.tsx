"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ACCESSORY_LABELS } from "@/data/accessories";
import { formatPrice } from "@/data/instruments";
import type { AccessoryItem } from "@/types/accessory";
import type { AccessoryCategory } from "@/types/instrument";

interface AccessoriesSectionClientProps {
  accessories: AccessoryItem[];
  sectionId?: string;
}

const STAGE_ORDER: AccessoryCategory[] = [
  "microfonos",
  "cables",
  "repuestos",
];

const STAGE_CONFIG: Record<
  AccessoryCategory,
  { accent: string; secondaryAccent: string; mark: string; descriptor: string }
> = {
  microfonos: {
    accent: "#22d3ee",
    secondaryAccent: "#38bdf8",
    mark: "SIGNAL",
    descriptor: "Captura y detalle",
  },
  cables: {
    accent: "#fbbf24",
    secondaryAccent: "#fb923c",
    mark: "CONNECT",
    descriptor: "Señal sin interrupciones",
  },
  repuestos: {
    accent: "#34d399",
    secondaryAccent: "#818cf8",
    mark: "SERVICE",
    descriptor: "Mantenimiento de estudio",
  },
};

function AccessoryGlyph({
  category,
  className = "h-5 w-5",
}: {
  category: AccessoryCategory;
  className?: string;
}) {
  if (category === "microfonos") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Zm-6 8a6 6 0 0 0 12 0m-6 6v4m-3 0h6"
        />
      </svg>
    );
  }
  if (category === "cables") {
    return (
      <svg
        aria-hidden="true"
        className={className}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7 7h3v4H7V7Zm7 6h3v4h-3v-4ZM10 9h4a3 3 0 0 1 3 3v1m-10-4H4m16 6h-3"
        />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a4.5 4.5 0 0 0-6.36 6.36l-4.24 4.24a1.5 1.5 0 1 0 2.12 2.12l4.24-4.24a4.5 4.5 0 0 0 6.36-6.36l-2.12 2.12-2.12-2.12 2.12-2.12Z"
      />
    </svg>
  );
}

function AccessoryArtwork({ item }: { item: AccessoryItem }) {
  const [frontImageFailed, setFrontImageFailed] = useState(false);
  const [backImageFailed, setBackImageFailed] = useState(false);
  const frontImageSrc =
    item.imageUrl && !frontImageFailed ? item.imageUrl : null;
  const backImageSrc =
    item.backImageUrl && !backImageFailed ? item.backImageUrl : null;
  const channel = item.id.slice(-2);

  return (
    <div
      className="group relative flex h-48 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 sm:h-56 lg:h-60"
      style={{
        background: `radial-gradient(circle at 50% 45%, ${item.accentColor}22, rgba(2, 6, 23, 0.96) 72%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-lg border border-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-4 left-3 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-4 right-3 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
      />
      <span className="absolute top-3 left-5 z-40 font-mono text-[9px] tracking-[0.18em] text-white/40">
        CH-{channel}
      </span>
      <span className="absolute top-3 right-5 z-40 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-white/40">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: item.accentColor }}
        />
        STUDIO
      </span>

      <div className="absolute left-1/2 top-1/2 z-20 aspect-square h-[76%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/30 bg-slate-200 shadow-lg shadow-black/25">
        <span
          className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 ${
            frontImageSrc ? "opacity-0" : "opacity-95"
          }`}
          style={{
            color: item.accentColor,
            background: `radial-gradient(circle, ${item.accentColor}18, rgba(2, 6, 23, 0.06) 76%)`,
          }}
        >
          <AccessoryGlyph category={item.category} className="h-16 w-16" />
        </span>

        {frontImageSrc && (
          <Image
            src={frontImageSrc}
            alt={`${item.brand} ${item.name} — frente`}
            fill
            sizes="(max-width: 640px) 150px, 180px"
            onError={() => setFrontImageFailed(true)}
            className={`pointer-events-none z-20 object-contain p-2 mix-blend-multiply transition-[opacity,transform] duration-500 group-hover:scale-105 ${
              backImageSrc ? "opacity-100 group-hover:opacity-0" : "opacity-100"
            }`}
          />
        )}
        {backImageSrc && (
          <Image
            src={backImageSrc}
            alt={`${item.brand} ${item.name} — reverso`}
            fill
            sizes="(max-width: 640px) 150px, 180px"
            onError={() => setBackImageFailed(true)}
            className="pointer-events-none z-30 object-contain p-2 opacity-0 mix-blend-multiply transition-[opacity,transform] duration-500 group-hover:scale-105 group-hover:opacity-100"
          />
        )}
      </div>

      <span
        className="absolute bottom-3 left-5 z-40 rounded-full border bg-slate-950/70 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] uppercase backdrop-blur"
        style={{
          color: item.accentColor,
          borderColor: `${item.accentColor}35`,
        }}
      >
        {ACCESSORY_LABELS[item.category]}
      </span>
      <span className="absolute right-5 bottom-3 z-40 font-mono text-[9px] tracking-[0.12em] text-white/35">
        SONORA / LAB
      </span>
    </div>
  );
}

interface AccessoryStageProps {
  category: AccessoryCategory;
  index: number;
  items: AccessoryItem[];
}

function AccessoryStage({ category, index, items }: AccessoryStageProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const particlesRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const config = STAGE_CONFIG[category];
  const activeItem = items.find((item) => item.id === selectedId) ?? items[0];

  useEffect(() => {
    const stage = stageRef.current;
    const visual = visualRef.current;
    const ambient = ambientRef.current;
    const particles = particlesRef.current;

    if (
      !stage ||
      !visual ||
      !ambient ||
      !particles ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frameId: number | null = null;
    let currentProgress = 0.5;

    const updateParallax = () => {
      frameId = null;
      const bounds = stage.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const targetProgress = Math.min(
        1,
        Math.max(
          0,
          (viewportHeight - bounds.top) / (viewportHeight + bounds.height),
        ),
      );
      const isVisible = bounds.bottom > 0 && bounds.top < viewportHeight;

      currentProgress = isVisible
        ? currentProgress + (targetProgress - currentProgress) * 0.16
        : targetProgress;
      const offset = currentProgress - 0.5;

      visual.style.transform = `perspective(1100px) translate3d(0, ${-offset * 18}px, 0) rotateX(${-offset * 2}deg) rotateY(${offset * 4}deg)`;
      ambient.style.transform = `translate3d(${offset * 30}px, ${-offset * 18}px, 0) scale(${1 + Math.abs(offset) * 0.08})`;
      particles.style.transform = `translate3d(0, ${-offset * 26}px, 0) rotate(${offset * 12}deg)`;

      if (isVisible && Math.abs(targetProgress - currentProgress) > 0.001) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  if (!activeItem) return null;

  const technicalBadges = activeItem.specHighlight
    .split(" · ")
    .filter(Boolean)
    .slice(0, 3);

  return (
    <article
      ref={stageRef}
      id={`accessories-${category}`}
      aria-labelledby={`accessories-${category}-heading`}
      className="relative isolate grid scroll-mt-24 grid-cols-1 gap-x-7 gap-y-4 overflow-hidden rounded-3xl border bg-slate-950/65 p-4 shadow-xl shadow-black/25 backdrop-blur-2xl sm:p-6 lg:min-h-[350px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center"
      style={{ borderColor: `${config.accent}35` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] via-transparent to-slate-950/30" />
        <div
          ref={ambientRef}
          className="absolute -top-28 -right-20 h-80 w-80 rounded-full blur-[100px]"
          style={{
            background: `radial-gradient(circle, ${config.accent}35, transparent 70%)`,
          }}
        />
        <div
          className="absolute -bottom-36 left-10 h-72 w-72 rounded-full blur-[105px]"
          style={{
            background: `radial-gradient(circle, ${config.secondaryAccent}20, transparent 70%)`,
          }}
        />
        <div
          ref={particlesRef}
          className="absolute top-1/3 right-[18%] flex items-center gap-10 opacity-35"
        >
          {[0, 1, 2].map((particle) => (
            <span
              key={particle}
              className="h-1 w-1 rounded-full"
              style={{
                backgroundColor: particle === 1 ? config.secondaryAccent : config.accent,
                boxShadow: `0 0 14px ${config.accent}`,
              }}
            />
          ))}
        </div>
        <span className="absolute -right-2 -bottom-8 select-none text-[clamp(4rem,12vw,9rem)] font-black leading-none tracking-[-0.09em] text-white/[0.025]">
          {config.mark}
        </span>
      </div>

      <header className="relative z-10 flex items-center justify-between gap-4 lg:col-span-2">
        <div>
          <p
            className="text-[10px] font-semibold tracking-[0.24em] uppercase"
            style={{ color: config.accent }}
          >
            Etapa {String(index + 1).padStart(2, "0")} · {config.descriptor}
          </p>
          <h3
            id={`accessories-${category}-heading`}
            className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            {ACCESSORY_LABELS[category]}
          </h3>
        </div>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-slate-500">
          0{index + 1} / 03
        </span>
      </header>

      <div
        ref={visualRef}
        className="relative z-10 will-change-transform [transform-style:preserve-3d]"
      >
        <AccessoryArtwork
          key={`${activeItem.id}:${activeItem.imageUrl ?? ""}:${activeItem.backImageUrl ?? ""}`}
          item={activeItem}
        />
      </div>

      <div className="relative z-10 flex min-w-0 flex-col">
        <div
          role="group"
          aria-label={`Elegir producto de ${ACCESSORY_LABELS[category]}`}
          className="mb-3 flex flex-wrap gap-1.5"
        >
          {items.map((item, itemIndex) => {
            const isSelected = item.id === activeItem.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Mostrar ${item.name}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`max-w-full rounded-full border px-3 py-1.5 text-[10px] font-medium transition-colors duration-200 ${
                  isSelected
                    ? "text-white"
                    : "border-white/10 bg-slate-950/40 text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: `${config.accent}65`,
                        backgroundColor: `${config.accent}18`,
                      }
                    : undefined
                }
              >
                <span className="mr-1.5 font-mono text-[9px] opacity-60">
                  0{itemIndex + 1}
                </span>
                <span className="inline-block max-w-[11rem] truncate align-bottom">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <p
          className="text-[10px] font-semibold tracking-[0.2em] uppercase"
          style={{ color: activeItem.accentColor }}
        >
          {activeItem.brand}
        </p>
        <h4
          aria-live="polite"
          className="mt-1 line-clamp-2 text-base font-semibold leading-snug text-white sm:text-lg"
        >
          {activeItem.name}
        </h4>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {activeItem.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {technicalBadges.map((spec) => (
            <span
              key={spec}
              className="rounded-md border bg-white/[0.03] px-2 py-1 text-[10px] leading-tight text-slate-300"
              style={{ borderColor: `${activeItem.accentColor}35` }}
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 pt-3">
          <div>
            <span className="block text-lg font-bold text-amber-300">
              {formatPrice(activeItem.price)}
            </span>
            <span className="mt-0.5 block text-[11px] text-slate-400">
              Stock:{" "}
              <strong className="font-medium text-slate-200">
                {activeItem.stock} uds.
              </strong>
            </span>
          </div>
          <AddToCartButton
            instrument={activeItem}
            className="ml-auto min-w-36 py-2.5 text-xs"
          />
        </div>
      </div>
    </article>
  );
}

export function AccessoriesSectionClient({
  accessories,
  sectionId = "accesorios",
}: AccessoriesSectionClientProps) {
  const stages = STAGE_ORDER.map((category) => ({
    category,
    items: accessories.filter((item) => item.category === category),
  }));
  const visibleStages = stages.filter(({ items }) => items.length > 0);

  return (
    <section
      id={sectionId}
      aria-labelledby="accessories-heading"
      className="relative isolate mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-16 lg:px-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] border border-white/10 bg-slate-950/25"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60 p-4 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-6 lg:p-8">
        <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold tracking-[0.28em] text-cyan-300 uppercase">
              Mesa técnica · Captura / señal / mantenimiento
            </p>
            <h2
              id="accessories-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Micrófonos, Cables y Repuestos
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-400 sm:text-sm">
              Tres módulos de estudio: recorre cada etapa y enfoca el producto
              que necesitas.
            </p>
          </div>

          <nav
            aria-label="Ir a una etapa de accesorios"
            className="flex flex-wrap gap-1.5"
          >
            {visibleStages.map(({ category }) => {
              const index = STAGE_ORDER.indexOf(category);
              const config = STAGE_CONFIG[category];
              const stageId = `accessories-${category}`;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    document
                      .getElementById(stageId)
                      ?.scrollIntoView({ behavior: "smooth", block: "center" })
                  }
                  className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 text-[10px] font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                  style={{ borderColor: `${config.accent}40` }}
                >
                  <span
                    className="mr-1.5 font-mono"
                    style={{ color: config.accent }}
                  >
                    0{index + 1}
                  </span>
                  {ACCESSORY_LABELS[category]}
                </button>
              );
            })}
          </nav>
        </header>

        <div className="grid gap-4 sm:gap-5">
          {visibleStages.map(({ category, items }) => (
            <AccessoryStage
              key={category}
              category={category}
              index={STAGE_ORDER.indexOf(category)}
              items={items}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
