import { INSTRUMENTS } from "@/data/instruments";
import { Instrument } from "@/types/instrument";

export type ShowcaseMotionPreset =
  | "horizontal-sweep"
  | "diagonal-tilt"
  | "reverse-groove"
  | "vertical-lift"
  | "depth-diagonal"
  | "rhythmic-pulse";

export interface ShowcaseStageTheme {
  id: string;
  indexLabel: string;
  instrumentSlug: string;
  eyebrow: string;
  giantWord: string;
  moodLabel: string;
  motionPreset: ShowcaseMotionPreset;
  hudSide: "left" | "right";
  stageAnchor: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  hasDualFaceShowcase?: boolean;
  keyLightColor: string;
  keyLightIntensity: number;
  rimLightColor: string;
  rimLightIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  hemiSkyColor: string;
  hemiGroundColor: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  floorColor: string;
  particleColor: string;
  backdropGlow: string;
  badgeClass: string;
  wordClass: string;
  rotationOffset: [number, number, number];
}

export interface ResolvedShowcaseStage extends ShowcaseStageTheme {
  instrument: Instrument;
}

export const SHOWCASE_STAGES: ShowcaseStageTheme[] = [
  {
    id: "stage-stratocaster",
    indexLabel: "01",
    instrumentSlug: "fender-stratocaster-vintage-sunburst",
    eyebrow: "ESCENARIO 01 · CONCIERTO",
    giantWord: "RIFF",
    moodLabel: "Backstage & Escenario Ámbar",
    motionPreset: "horizontal-sweep",
    hudSide: "left",
    stageAnchor: [0.85, 0.12, 0.0],
    cameraPosition: [0.22, 0.58, 4.95],
    cameraTarget: [0.24, 0.05, 0.0],
    keyLightColor: "#f59e0b",
    keyLightIntensity: 2.6,
    rimLightColor: "#e11d48",
    rimLightIntensity: 1.85,
    ambientColor: "#3b1610",
    ambientIntensity: 0.42,
    hemiSkyColor: "#ffedd5",
    hemiGroundColor: "#1a0908",
    fogColor: "#140808",
    fogNear: 5.8,
    fogFar: 16.5,
    floorColor: "#1c0c0a",
    particleColor: "#fb923c",
    backdropGlow:
      "radial-gradient(circle at 66% 46%, rgba(245,158,11,0.24), rgba(225,29,72,0.14) 44%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-amber-400/40 bg-amber-400/15 text-amber-200",
    wordClass: "text-amber-200/[0.08]",
    rotationOffset: [0.06, -0.25, 0.08],
  },
  {
    id: "stage-les-paul",
    indexLabel: "02",
    instrumentSlug: "gibson-les-paul-ebony-studio",
    eyebrow: "ESCENARIO 02 · ROCK STUDIO",
    giantWord: "STAGE",
    moodLabel: "Ébano Brillante & Luz Carmín",
    motionPreset: "diagonal-tilt",
    hudSide: "right",
    stageAnchor: [-0.82, 0.05, 0.16],
    cameraPosition: [-0.26, 0.48, 4.88],
    cameraTarget: [-0.24, 0.04, 0.08],
    hasDualFaceShowcase: true,
    keyLightColor: "#fbbf24",
    keyLightIntensity: 2.55,
    rimLightColor: "#f43f5e",
    rimLightIntensity: 1.95,
    ambientColor: "#301218",
    ambientIntensity: 0.44,
    hemiSkyColor: "#ffe4e6",
    hemiGroundColor: "#16070a",
    fogColor: "#16070b",
    fogNear: 5.7,
    fogFar: 16.5,
    floorColor: "#1a090d",
    particleColor: "#fda4af",
    backdropGlow:
      "radial-gradient(circle at 34% 48%, rgba(244,63,94,0.24), rgba(251,191,36,0.14) 45%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-rose-400/40 bg-rose-400/15 text-rose-200",
    wordClass: "text-rose-200/[0.08]",
    rotationOffset: [0.05, 0.28, -0.06],
  },
  {
    id: "stage-bass",
    indexLabel: "03",
    instrumentSlug: "jazz-bass-4-cuerdas-midnight",
    eyebrow: "ESCENARIO 03 · SUB-BASS LOUNGE",
    giantWord: "GROOVE",
    moodLabel: "Grave Nocturno Índigo & Vino",
    motionPreset: "reverse-groove",
    hudSide: "left",
    stageAnchor: [0.84, -0.12, -0.14],
    cameraPosition: [0.34, 0.36, 5.1],
    cameraTarget: [0.24, -0.08, -0.08],
    keyLightColor: "#818cf8",
    keyLightIntensity: 2.45,
    rimLightColor: "#22d3ee",
    rimLightIntensity: 1.9,
    ambientColor: "#1a1336",
    ambientIntensity: 0.46,
    hemiSkyColor: "#e0e7ff",
    hemiGroundColor: "#0c081d",
    fogColor: "#0b081a",
    fogNear: 5.8,
    fogFar: 16.5,
    floorColor: "#110d24",
    particleColor: "#a5b4fc",
    backdropGlow:
      "radial-gradient(circle at 66% 52%, rgba(99,102,241,0.24), rgba(34,211,238,0.14) 45%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-indigo-400/40 bg-indigo-400/15 text-indigo-200",
    wordClass: "text-indigo-200/[0.08]",
    rotationOffset: [0.08, -0.35, -0.05],
  },
  {
    id: "stage-piano",
    indexLabel: "04",
    instrumentSlug: "piano-digital-nord-grand-88",
    eyebrow: "ESCENARIO 04 · ÓPERA NOCTURNA",
    giantWord: "OPERA",
    moodLabel: "Teatro & Luz Dorada",
    motionPreset: "vertical-lift",
    hudSide: "right",
    stageAnchor: [-0.76, 0.2, -0.1],
    cameraPosition: [-0.32, 0.78, 5.18],
    cameraTarget: [-0.22, 0.14, -0.05],
    keyLightColor: "#fbbf24",
    keyLightIntensity: 2.45,
    rimLightColor: "#b45309",
    rimLightIntensity: 1.6,
    ambientColor: "#2e210b",
    ambientIntensity: 0.46,
    hemiSkyColor: "#fef3c7",
    hemiGroundColor: "#120d05",
    fogColor: "#110d06",
    fogNear: 6.0,
    fogFar: 17.5,
    floorColor: "#171108",
    particleColor: "#fde68a",
    backdropGlow:
      "radial-gradient(circle at 34% 46%, rgba(251,191,36,0.22), rgba(146,64,14,0.16) 44%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-amber-300/40 bg-amber-300/15 text-amber-100",
    wordClass: "text-amber-100/[0.08]",
    rotationOffset: [0.18, 0.52, 0],
  },
  {
    id: "stage-synth",
    indexLabel: "05",
    instrumentSlug: "sintetizador-analogico-prophet-stage",
    eyebrow: "ESCENARIO 05 · SYNTHWAVE TECH",
    giantWord: "SYNTH",
    moodLabel: "Estudio Nocturno Cian & Esmeralda",
    motionPreset: "depth-diagonal",
    hudSide: "left",
    stageAnchor: [0.8, 0.04, -0.26],
    cameraPosition: [0.22, 0.56, 4.78],
    cameraTarget: [0.24, 0.02, -0.18],
    keyLightColor: "#22d3ee",
    keyLightIntensity: 2.5,
    rimLightColor: "#34d399",
    rimLightIntensity: 1.95,
    ambientColor: "#082f3a",
    ambientIntensity: 0.48,
    hemiSkyColor: "#cffafe",
    hemiGroundColor: "#03141a",
    fogColor: "#041319",
    fogNear: 5.6,
    fogFar: 16.0,
    floorColor: "#061820",
    particleColor: "#22d3ee",
    backdropGlow:
      "radial-gradient(circle at 66% 46%, rgba(34,211,238,0.24), rgba(52,211,153,0.15) 44%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-cyan-400/40 bg-cyan-400/15 text-cyan-200",
    wordClass: "text-cyan-200/[0.08]",
    rotationOffset: [0.24, -0.35, 0],
  },
  {
    id: "stage-percusion",
    indexLabel: "06",
    instrumentSlug: "bateria-acustica-maple-fusion",
    eyebrow: "ESCENARIO 06 · CLUB & ESCENARIO",
    giantWord: "PULSE",
    moodLabel: "Club Contrastado & Brillos Metálicos",
    motionPreset: "rhythmic-pulse",
    hudSide: "left",
    stageAnchor: [0.58, 0.16, 0.14],
    cameraPosition: [0.1, 0.72, 5.2],
    cameraTarget: [0.18, 0.1, 0.06],
    keyLightColor: "#34d399",
    keyLightIntensity: 2.55,
    rimLightColor: "#f59e0b",
    rimLightIntensity: 2.0,
    ambientColor: "#0b2920",
    ambientIntensity: 0.44,
    hemiSkyColor: "#d1fae5",
    hemiGroundColor: "#071410",
    fogColor: "#07110e",
    fogNear: 5.8,
    fogFar: 16.5,
    floorColor: "#0a1714",
    particleColor: "#6ee7b7",
    backdropGlow:
      "radial-gradient(circle at 62% 46%, rgba(52,211,153,0.23), rgba(245,158,11,0.15) 44%, rgba(2,6,23,0.92) 82%)",
    badgeClass: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
    wordClass: "text-emerald-200/[0.08]",
    rotationOffset: [0.14, 0.25, 0],
  },
];

export function getResolvedShowcaseStages(): ResolvedShowcaseStage[] {
  return SHOWCASE_STAGES.flatMap((stage) => {
    const instrument = INSTRUMENTS.find(
      (item) => item.slug === stage.instrumentSlug
    );
    return instrument ? [{ ...stage, instrument }] : [];
  });
}
