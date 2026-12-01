"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { Bass3D } from "@/components/three/models/Bass3D";
import { Guitar3D } from "@/components/three/models/Guitar3D";
import { Keyboard3D } from "@/components/three/models/Keyboard3D";
import { Percussion3D } from "@/components/three/models/Percussion3D";
import { InstrumentCategory } from "@/types/instrument";

interface InstrumentViewer3DProps {
  name: string;
  category: InstrumentCategory;
  modelUrl: string;
  hasGlbModel?: boolean;
  accentColor: string;
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// El GLB contiene varias versiones superpuestas de cada pieza (normal y HD).
// Se deja solo la versión HD de cada componente para evitar z-fighting/parpadeo.
const KEEP_GLB_MESHES = new Set([
  // Stratocaster
  "Guitarra_Acustica_Completa",
  "Strat_Body_Sunburst001",
  "Strat_Fret_Dots001",
  "Strat_Fretboard_Rosewood001",
  "Strat_Frets001",
  "Strat_Hardware_Detailed",
  "Strat_Headstock002",
  "Strat_Neck_Maple001",
  "Strat_NeckPlate_Back",
  "Strat_Nut001",
  "Strat_Pickguard_BlackPly",
  "Strat_Pickguard_WhiteTop001",
  "Strat_Pickup_Pole_Pieces",
  "Strat_Pickups_And_Knobs001",
  "Strat_Strings_Wound",
  "Strat_Tuners_Detailed",
  // Gibson Les Paul Ebony Studio (nodos + meshes, para que la visibilidad se herede bien)
  "LP_Body_Ebony",
  "LP_Body_Ebony_Mesh",
  "LP_Bridge_And_Switch",
  "LP_Bridge_And_Switch_Mesh",
  "LP_Fretboard_Rosewood",
  "LP_Fretboard_Rosewood_Mesh",
  "LP_Frets",
  "LP_Frets_Mesh",
  "LP_Headstock",
  "LP_Headstock_Mesh",
  "LP_Humbucker_Screws",
  "LP_Humbucker_Screws_Mesh",
  "LP_Humbuckers",
  "LP_Humbuckers_Mesh",
  "LP_Inlay_0.01",
  "LP_Inlay_0.01_Mesh",
  "LP_Inlay_0.10",
  "LP_Inlay_0.10_Mesh",
  "LP_Inlay_0.18",
  "LP_Inlay_0.18_Mesh",
  "LP_Inlay_0.29",
  "LP_Inlay_0.29_Mesh",
  "LP_Inlay_0.38",
  "LP_Inlay_0.38_Mesh",
  "LP_Inlay_-0.07",
  "LP_Inlay_-0.07_Mesh",
  "LP_Knobs_Black",
  "LP_Knobs_Black_Mesh",
  "LP_Neck",
  "LP_Neck_Mesh",
  "LP_Pickguard_Black",
  "LP_Pickguard_Black_Mesh",
  "LP_Strings",
  "LP_Strings_Mesh",
  "LP_Tuners_3x3",
  "LP_Tuners_3x3_Mesh",
  // Fender Jazz Bass 4 Cuerdas Midnight
  "JB_Body_MidnightWine",
  "JB_Body_MidnightWine_Mesh",
  "JB_Bridge_4String",
  "JB_Bridge_4String_Mesh",
  "JB_Control_Plate_Chrome",
  "JB_Control_Plate_Chrome_Mesh",
  "JB_Fret_Dots",
  "JB_Fret_Dots_Mesh",
  "JB_Fretboard_Rosewood",
  "JB_Fretboard_Rosewood_Mesh",
  "JB_Frets",
  "JB_Frets_Mesh",
  "JB_Headstock_Maple",
  "JB_Headstock_Maple_Mesh",
  "JB_Neck",
  "JB_Neck_Mesh",
  "JB_Pickguard_White",
  "JB_Pickguard_White_Mesh",
  "JB_Pickups_And_Knobs_Black",
  "JB_Pickups_And_Knobs_Black_Mesh",
  "JB_Strings_4",
  "JB_Strings_4_Mesh",
  "JB_Tuners_4Inline",
  "JB_Tuners_4Inline_Mesh",
  // Sintetizador Analógico Stage 61
  "Synth_Chassis_Red",
  "Synth_Chassis_Red_Mesh",
  "Synth_Control_Panels_Dark",
  "Synth_Control_Panels_Dark_Mesh",
  "Synth_Control_Panels_Red",
  "Synth_Control_Panels_Red_Mesh",
  "Synth_Display_Screen",
  "Synth_Display_Screen_Mesh",
  "Synth_Drawbars_Black",
  "Synth_Drawbars_Black_Mesh",
  "Synth_Drawbars_White",
  "Synth_Drawbars_White_Mesh",
  "Synth_Keys_Black_25",
  "Synth_Keys_Black_25_Mesh",
  "Synth_Keys_White_61",
  "Synth_Keys_White_61_Mesh",
  "Synth_Knobs_And_Buttons",
  "Synth_Knobs_And_Buttons_Mesh",
  "Synth_LED_Indicators",
  "Synth_LED_Indicators_Mesh",
  // Piano de Escenario Grand 88
  "GP_Bottom_Case",
  "GP_Bottom_Case_Mesh",
  "GP_Bottom_Case.001",
  "GP_Bottom_Case_Mesh.001",
  "GP_Casters_And_Pedals_Brass",
  "GP_Casters_And_Pedals_Brass_Mesh",
  "GP_Casters_And_Pedals_Brass.001",
  "GP_Casters_And_Pedals_Brass_Mesh.001",
  "GP_Interior_WoodWall",
  "GP_Interior_WoodWall_Mesh",
  "GP_Interior_WoodWall.001",
  "GP_Interior_WoodWall_Mesh.001",
  "GP_Internal_Harp",
  "GP_Internal_Harp_Mesh",
  "GP_Internal_Strings",
  "GP_Internal_Strings_Mesh",
  "GP_Keybed_DarkWell",
  "GP_Keybed_DarkWell_Mesh",
  "GP_Keys_Black_36",
  "GP_Keys_Black_36_Mesh",
  "GP_Keys_Black_88_Layout",
  "GP_Keys_Black_88_Layout_Mesh",
  "GP_Keys_White_52",
  "GP_Keys_White_52_Mesh",
  "GP_Keys_White_88_Layout",
  "GP_Keys_White_88_Layout_Mesh",
  "GP_Keyslip_Front",
  "GP_Keyslip_Front_Mesh",
  "GP_Legs_And_Lyre",
  "GP_Legs_And_Lyre_Mesh",
  "GP_Legs_And_Lyre.001",
  "GP_Legs_And_Lyre_Mesh.001",
  "GP_Lid_Hinges_Brass",
  "GP_Lid_Hinges_Brass_Mesh",
  "GP_Lid_InteriorWood",
  "GP_Lid_InteriorWood_Mesh",
  "GP_Lid_InteriorWood.001",
  "GP_Lid_InteriorWood_Mesh.001",
  "GP_Lid_Prop",
  "GP_Lid_Prop_Mesh",
  "GP_Lid_Prop.001",
  "GP_Lid_Prop_Mesh.001",
  "GP_Lid_Top",
  "GP_Lid_Top_Mesh",
  "GP_Lid_Top.001",
  "GP_Lid_Top_Mesh.001",
  "GP_Music_Desk",
  "GP_Music_Desk_Mesh",
  "GP_Music_Desk.001",
  "GP_Music_Desk_Mesh.001",
  "GP_Rim_Body",
  "GP_Rim_Body_Mesh",
  "GP_Rim_Body.001",
  "GP_Rim_Body_Mesh.001",
  "GP_Soundboard",
  "GP_Soundboard_Mesh",
  "GP_Soundboard_Gold",
  "GP_Soundboard_Gold_Mesh",
  "GP_Strings",
  "GP_Strings_Mesh",
]);

type GrainVariant = "maple" | "rosewood" | "body";

interface GlbMaterialPreset {
  color?: string;
  roughness?: number;
  metalness?: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  envMapIntensity?: number;
  grain?: GrainVariant;
  polygonOffset?: number;
}

// Ajustes PBR para que los materiales del GLB (que no trae texturas) se
// comporten como madera barnizada, plástico, cromo y cuerdas reales.
const GLB_MATERIAL_PRESETS: Record<string, GlbMaterialPreset> = {
  Mat_Strat_3Color_Sunburst_HD: {
    roughness: 0.16,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.035,
    envMapIntensity: 1.4,
    grain: "body",
  },
  Mat_Strat_Maple: {
    color: "#b9824a",
    roughness: 0.44,
    clearcoat: 0.28,
    clearcoatRoughness: 0.14,
    grain: "maple",
  },
  Mat_Strat_Maple_HD: {
    color: "#bd884f",
    roughness: 0.42,
    clearcoat: 0.3,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.9,
    grain: "maple",
  },
  Mat_Maple: {
    color: "#b07c48",
    roughness: 0.48,
    grain: "maple",
  },
  Mat_Rosewood: {
    color: "#2b1208",
    roughness: 0.5,
    grain: "rosewood",
  },
  Mat_Strat_Rosewood: {
    color: "#2b1208",
    roughness: 0.48,
    grain: "rosewood",
  },
  Mat_Strat_Rosewood_HD: {
    color: "#241008",
    roughness: 0.46,
    clearcoat: 0.18,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.75,
    grain: "rosewood",
  },
  Mat_Pickguard: { color: "#efe9dc", roughness: 0.34 },
  Mat_PickguardWhite: { color: "#efe9dc", roughness: 0.34 },
  Mat_PickguardWhite_HD: {
    color: "#f6f1e8",
    roughness: 0.3,
    clearcoat: 0.4,
    clearcoatRoughness: 0.09,
    envMapIntensity: 0.95,
  },
  Mat_Strat_PickguardWhite_HD: {
    color: "#f7f2e9",
    roughness: 0.28,
    clearcoat: 0.45,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1,
  },
  Interior_Oscuro: { color: "#1a120d", roughness: 0.65 },
  Mat_PickguardBlackPly: { color: "#0a0a0d", roughness: 0.42 },
  Mat_Strat_PickguardBlack_HD: {
    color: "#0a0a0d",
    roughness: 0.38,
    clearcoat: 0.25,
    clearcoatRoughness: 0.12,
    polygonOffset: 1,
  },
  Mat_Cream: { color: "#dcc08a", roughness: 0.46 },
  Mat_Strat_AgedCream: { color: "#dcc08a", roughness: 0.46 },
  Mat_Strat_AgedCream_HD: {
    color: "#e3c896",
    roughness: 0.42,
    clearcoat: 0.25,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.9,
  },
  Mat_Strat_Chrome: {
    color: "#e6eaee",
    roughness: 0.18,
    metalness: 1,
    envMapIntensity: 1.55,
  },
  Mat_Strat_Chrome_HD: {
    color: "#e8edf2",
    roughness: 0.16,
    metalness: 1,
    envMapIntensity: 1.7,
  },
  Mat_Chrome: {
    color: "#e6eaee",
    roughness: 0.2,
    metalness: 1,
    envMapIntensity: 1.5,
  },
  Mat_Strat_SteelStrings: {
    color: "#d8dee5",
    roughness: 0.26,
    metalness: 1,
    envMapIntensity: 1.6,
  },
  Mat_Strat_Wound_Strings: {
    color: "#cfd6dd",
    roughness: 0.3,
    metalness: 1,
    envMapIntensity: 1.55,
  },
  Mat_Strat_PearlDot: { color: "#efe9da", roughness: 0.28 },
  Mat_Strat_PearlDot_HD: {
    color: "#f4eee1",
    roughness: 0.24,
    clearcoat: 0.35,
    clearcoatRoughness: 0.1,
    polygonOffset: -1,
  },
  Mat_Strat_BlackNut: { color: "#111014", roughness: 0.4 },
  Mat_Strat_BlackNut_HD: { color: "#111014", roughness: 0.38 },
  Mat_Strat_NeckPlate: {
    color: "#dbe0e6",
    roughness: 0.24,
    metalness: 1,
    envMapIntensity: 1.5,
  },
  Mat_Strat_Black: { color: "#09090c", roughness: 0.4 },
  Mat_Strat_Black_HD: { color: "#09090c", roughness: 0.38 },
  Mat_Dot: { color: "#efe9da", roughness: 0.3 },

  // ====== Gibson Les Paul Ebony Studio ======
  // Cuerpo ébano brillo intenso (igual a la foto de referencia)
  Mat_LP_EbonyGloss: {
    color: "#06060a",
    roughness: 0.1,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.0,
    grain: "body",
  },
  // Diapasón de palorrosa muy oscuro
  Mat_LP_Rosewood: {
    color: "#140a05",
    roughness: 0.5,
    metalness: 0.02,
    grain: "rosewood",
  },
  // Mástil de caoba
  Mat_LP_Neck: {
    color: "#2d1810",
    roughness: 0.45,
    metalness: 0.04,
    grain: "body",
  },
  // Herrajes niquelados (puente, tornillos, captadores)
  Mat_LP_NickelHardware: {
    color: "#c9cfd6",
    roughness: 0.25,
    metalness: 0.8,
    envMapIntensity: 1.6,
  },
  // Cromo pulido (clavijas, hardware brillante)
  Mat_LP_Chrome: {
    color: "#e8edf2",
    roughness: 0.1,
    metalness: 1.0,
    envMapIntensity: 2.1,
  },
  // Incrustaciones trapezoides (nácar simulado)
  Mat_LP_TrapezoidInlay: {
    color: "#f4f1e8",
    roughness: 0.2,
    metalness: 0.0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.3,
    polygonOffset: -1,
  },
  // Golpeador negro
  Mat_LP_PickguardBlack: {
    color: "#0a0a0d",
    roughness: 0.4,
    metalness: 0.02,
  },
  // Cuerdas de acero
  Mat_LP_Strings: {
    color: "#d8dee5",
    roughness: 0.24,
    metalness: 1.0,
    envMapIntensity: 1.7,
  },
  // Perillas negras
  Mat_LP_KnobsBlack: {
    color: "#0a0a0d",
    roughness: 0.35,
    metalness: 0.05,
  },

  // ====== Fender Jazz Bass 4 Cuerdas Midnight ======
  // Cuerpo Midnight Wine (rojo burdeos oscuro brillante)
  Mat_JazzBass_MidnightWine: {
    color: "#4a1a1a",
    roughness: 0.12,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.0,
    grain: "body",
  },
  // Hardware cromo (puente, placa de control, clavijas)
  Mat_JB_Chrome: {
    color: "#e8edf2",
    roughness: 0.1,
    metalness: 1.0,
    envMapIntensity: 2.1,
  },
  // Incrustaciones de puntos blancos
  Mat_JB_WhiteDots: {
    color: "#f4f1e8",
    roughness: 0.2,
    metalness: 0.0,
    clearcoat: 0.5,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.3,
    polygonOffset: -1,
  },
  // Diapasón de palorrosa
  Mat_JazzBass_Rosewood: {
    color: "#2b1208",
    roughness: 0.5,
    metalness: 0.02,
    grain: "rosewood",
  },
  // Cuello y cabeza de arce claro
  Mat_JB_MapleLight: {
    color: "#e8dcc4",
    roughness: 0.35,
    metalness: 0.04,
    grain: "maple",
  },
  // Golpeador blanco
  Mat_JB_PickguardWhite: {
    color: "#f6f1e8",
    roughness: 0.3,
    clearcoat: 0.4,
    clearcoatRoughness: 0.09,
    envMapIntensity: 0.95,
  },
  // Partes negras (captadores, perillas)
  Mat_JB_BlackParts: {
    color: "#0a0a0d",
    roughness: 0.4,
    metalness: 0.05,
  },
  // Cuerdas de bajo (acero)
  Mat_JB_BassStrings: {
    color: "#d8dee5",
    roughness: 0.24,
    metalness: 1.0,
    envMapIntensity: 1.7,
  },

  // ====== Sintetizador Analógico Stage 61 ======
  // Chasis rojo brillante (igual a la foto de referencia)
  Mat_Stage_RedChassis: {
    color: "#c42b2b",
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 2.0,
    grain: "body",
  },
  // Paneles oscuros (sección de controles)
  Mat_Stage_PanelDark: {
    color: "#2a2a30",
    roughness: 0.45,
    metalness: 0.2,
  },
  // Paneles rojos (acentos del panel de control)
  Mat_Stage_PanelRed: {
    color: "#a01a1a",
    roughness: 0.25,
    metalness: 0.1,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.4,
  },
  // Pantalla OLED (sobre chasis → evita z-fighting)
  Mat_Stage_OLED: {
    color: "#0d1b2a",
    roughness: 0.1,
    metalness: 0.05,
    clearcoat: 0.8,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.2,
    polygonOffset: -1,
  },
  // Capuchones de perillas (sobre panel → evita z-fighting)
  Mat_Stage_KnobCap: {
    color: "#3a3a40",
    roughness: 0.3,
    metalness: 0.3,
    polygonOffset: -1,
  },
  // Drawbars blancos (sobre panel → evita z-fighting)
  Mat_Stage_DrawbarWhite: {
    color: "#f0f0f0",
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.3,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.9,
    polygonOffset: -1,
  },
  // Teclas negras (sobre teclas blancas → evita z-fighting)
  Mat_Stage_KeyBlack: {
    color: "#0a0a0a",
    roughness: 0.35,
    metalness: 0.05,
    polygonOffset: -1,
  },
  // Teclas blancas (61 teclas)
  Mat_Stage_KeyWhite: {
    color: "#f5f5f0",
    roughness: 0.25,
    metalness: 0.02,
    clearcoat: 0.4,
    clearcoatRoughness: 0.08,
    envMapIntensity: 0.95,
  },
  // LEDs indicadores rojos (sobre panel → evita z-fighting)
  Mat_Stage_LED_Red: {
    color: "#ff2a2a",
    roughness: 0.1,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 2.5,
    polygonOffset: -1,
  },

  // ====== Piano de Escenario Grand 88 ======
  // Cuerpo ébano brillo intenso
  Mat_GP_EbonyGloss: {
    color: "#06060a",
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2.2,
    grain: "body",
  },
  // Latón dorado (ruedas, pedales)
  Mat_GP_BrassGold: {
    color: "#d4af37",
    roughness: 0.25,
    metalness: 0.9,
    envMapIntensity: 2.0,
  },
  // Latón (bisagras, soporte de tapa)
  Mat_GP_Brass: {
    color: "#c5a059",
    roughness: 0.3,
    metalness: 0.85,
    envMapIntensity: 1.8,
  },
  // Caoba interior (paredes internas)
  Mat_GP_MahoganyInner: {
    color: "#4a2318",
    roughness: 0.45,
    metalness: 0.02,
    grain: "body",
  },
  // Caoba (partes estructurales internas)
  Mat_GP_Mahogany: {
    color: "#5d2e1e",
    roughness: 0.4,
    metalness: 0.03,
    grain: "body",
  },
  // Arpa interna (estructura metálica)
  Mat_GP_Harp: {
    color: "#8a8a90",
    roughness: 0.4,
    metalness: 0.6,
    envMapIntensity: 1.4,
  },
  // Cuerdas de piano (arpa)
  Mat_GP_PianoStrings: {
    color: "#d8dee5",
    roughness: 0.2,
    metalness: 1.0,
    envMapIntensity: 1.8,
  },
  // Pozo de teclas oscuro
  Mat_GP_KeyWellDark: {
    color: "#1a1a1a",
    roughness: 0.5,
    metalness: 0.02,
  },
  // Teclas negras (36)
  Mat_GP_KeyBlack: {
    color: "#0a0a0a",
    roughness: 0.3,
    metalness: 0.05,
    polygonOffset: -1,
  },
  // Teclas blancas (52)
  Mat_GP_KeyWhite: {
    color: "#f5f5f0",
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.5,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.0,
  },
  // Caja de resonancia
  Mat_GP_Soundboard: {
    color: "#e8dcc4",
    roughness: 0.5,
    metalness: 0.02,
    grain: "body",
  },
  // Caja de resonancia dorada (acento)
  Mat_GP_SoundboardSpruce: {
    color: "#d4b483",
    roughness: 0.45,
    metalness: 0.03,
    grain: "body",
  },
  // Cuerdas del piano
  Mat_GP_Strings: {
    color: "#d8dee5",
    roughness: 0.18,
    metalness: 1.0,
    envMapIntensity: 1.9,
  },
};

const SUNBURST_INNER = new THREE.Color("#e8a24a");
const SUNBURST_MID = new THREE.Color("#a7440f");
const SUNBURST_OUTER = new THREE.Color("#2a0704");

// Aproxima el sunburst de la foto con colores por vértice sobre el cuerpo HD.
function applySunburst(mesh: THREE.Mesh) {
  const geometry = mesh.geometry.clone();
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const color = new THREE.Color();

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const z = position.getZ(i);
    // Radio elíptico: la guitarra es más larga que ancha, así el degradado
    // llega a todos los bordes del cuerpo como en la foto de referencia.
    const dx = (x + 0.0025) / 0.17;
    const dz = (z - 0.1205) / 0.25;
    const radius = Math.min(1, Math.hypot(dx, dz));
    const grain = Math.sin(x * 210 + z * 35) * 0.014;

    if (radius < 0.55) {
      color.copy(SUNBURST_INNER).lerp(SUNBURST_MID, radius / 0.55);
    } else {
      color
        .copy(SUNBURST_MID)
        .lerp(SUNBURST_OUTER, (radius - 0.55) / 0.45);
    }

    color.offsetHSL(0, 0, grain);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  mesh.geometry = geometry;

  const material = mesh.material as THREE.MeshStandardMaterial;
  material.vertexColors = true;
  material.color.set("#ffffff");
  material.needsUpdate = true;

  return geometry;
}

// Veta procedural por posición local: el GLB no tiene UVs ni mapas de imagen,
// así que simulamos la fibra de la madera directamente en el shader.
function applyProceduralGrain(
  material: THREE.MeshStandardMaterial,
  variant: GrainVariant
) {
  const config =
    variant === "maple"
      ? { frequencyA: 560, frequencyB: 170, warp: 13, strength: 0.08 }
      : variant === "rosewood"
        ? { frequencyA: 760, frequencyB: 220, warp: 18, strength: 0.15 }
        : { frequencyA: 360, frequencyB: 120, warp: 8, strength: 0.045 };

  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vGrainPosition;"
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvGrainPosition = position;"
      );

    const frequencyA = config.frequencyA.toFixed(1);
    const frequencyB = config.frequencyB.toFixed(1);
    const warp = config.warp.toFixed(1);
    const minGain = (1 - config.strength).toFixed(3);
    const maxGain = (1 + config.strength).toFixed(3);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vGrainPosition;"
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        {
          float grainA = sin(vGrainPosition.x * ${frequencyA} + sin(vGrainPosition.z * ${warp}) * 3.0);
          float grainB = sin(vGrainPosition.x * ${frequencyB} + vGrainPosition.z * 9.0 + 1.7);
          float grain = (grainA * 0.68 + grainB * 0.32) * 0.5 + 0.5;
          diffuseColor.rgb *= mix(${minGain}, ${maxGain}, grain);
        }`
      );
  };
  material.customProgramCacheKey = () => `glb-grain-${variant}`;
  material.needsUpdate = true;
}

function enhanceMaterial(material: THREE.Material) {
  const cloned = material.clone();
  const preset = GLB_MATERIAL_PRESETS[material.name];

  if (!preset || !(cloned instanceof THREE.MeshStandardMaterial)) {
    return cloned;
  }

  if (preset.color) cloned.color.set(preset.color);
  if (preset.roughness !== undefined) cloned.roughness = preset.roughness;
  if (preset.metalness !== undefined) cloned.metalness = preset.metalness;
  if (preset.envMapIntensity !== undefined) {
    cloned.envMapIntensity = preset.envMapIntensity;
  }
  if (preset.polygonOffset !== undefined) {
    cloned.polygonOffset = true;
    cloned.polygonOffsetFactor = preset.polygonOffset;
    cloned.polygonOffsetUnits = preset.polygonOffset;
  }
  if (cloned instanceof THREE.MeshPhysicalMaterial) {
    if (preset.clearcoat !== undefined) cloned.clearcoat = preset.clearcoat;
    if (preset.clearcoatRoughness !== undefined) {
      cloned.clearcoatRoughness = preset.clearcoatRoughness;
    }
  }
  if (preset.grain) {
    applyProceduralGrain(cloned, preset.grain);
  }

  cloned.needsUpdate = true;
  return cloned;
}

function applyGlbColors(
  root: THREE.Object3D,
  clonedGeometries: THREE.BufferGeometry[],
  clonedMaterials: THREE.Material[]
) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    child.visible = KEEP_GLB_MESHES.has(child.name);
    child.castShadow = child.visible;
    child.receiveShadow = child.visible;
    if (!child.visible) return;

    child.material = Array.isArray(child.material)
      ? child.material.map(enhanceMaterial)
      : enhanceMaterial(child.material);

    const activeMaterials = Array.isArray(child.material)
      ? child.material
      : [child.material];
    clonedMaterials.push(...activeMaterials);

    // Los trastes y los puntos de nácar están casi coplanares con el diapasón;
    // un pequeño offset evita el z-fighting que provoca parpadeo al rotar.
    if (/Fret_Dots|Frets/.test(child.name)) {
      activeMaterials.forEach((material) => {
        material.polygonOffset = true;
        material.polygonOffsetFactor = -1;
        material.polygonOffsetUnits = -1;
      });
    }

    if (child.name === "Strat_Body_Sunburst001") {
      clonedGeometries.push(applySunburst(child));
    }
  });
}

function GLTFInstrument({ modelUrl }: { modelUrl: string }) {
  const { scene } = useGLTF(modelUrl);

  // Normaliza el GLB para que se vea como la foto del producto:
  // los modelos de guitarra/bajo vienen acostados sobre el eje Z, se ponen de pie y se centran.
  // El piano ya viene en posición correcta (horizontal), no se rota.
  const isPiano = modelUrl.includes("piano");

  const normalized = useMemo(() => {
    const model = scene.clone(true);
    const clonedGeometries: THREE.BufferGeometry[] = [];
    const clonedMaterials: THREE.Material[] = [];

    if (!isPiano) {
      model.rotation.x = Math.PI / 2;
    }

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = 2.5 / Math.max(size.x, size.y, size.z);
    model.scale.setScalar(scale);

    box.setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    model.position.sub(center);

    applyGlbColors(model, clonedGeometries, clonedMaterials);

    return { model, clonedGeometries, clonedMaterials };
  }, [scene, isPiano]);

  useEffect(() => {
    return () => {
      normalized.clonedGeometries.forEach((geometry) => geometry.dispose());
      normalized.clonedMaterials.forEach((material) => material.dispose());
    };
  }, [normalized]);

  return <primitive object={normalized.model} />;
}

function VolumetricInstrument({
  category,
  accentColor,
}: {
  category: InstrumentCategory;
  accentColor: string;
}) {
  switch (category) {
    case "guitarras":
      return <Guitar3D accentColor={accentColor} />;
    case "bajos":
      return <Bass3D accentColor={accentColor} />;
    case "teclados":
      return <Keyboard3D accentColor={accentColor} />;
    case "percusion":
      return <Percussion3D accentColor={accentColor} />;
  }
}

function AnimatedInstrumentStage({
  category,
  modelUrl,
  hasGlbModel = false,
  accentColor,
  isPlaying,
}: {
  category: InstrumentCategory;
  modelUrl: string;
  hasGlbModel?: boolean;
  accentColor: string;
  isPlaying: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const floatClockRef = useRef(0);

  useFrame((_state, delta) => {
    if (!isPlaying || !groupRef.current) return;

    const dt = Math.min(delta, 0.1);
    floatClockRef.current += dt;

    groupRef.current.rotation.y += dt * 0.5;
    groupRef.current.position.y = Math.sin(floatClockRef.current * 1.5) * 0.06;
  });

  const volumetricModel = (
    <VolumetricInstrument category={category} accentColor={accentColor} />
  );

  return (
    <group ref={groupRef}>
      {hasGlbModel ? (
        <SceneErrorBoundary fallback={volumetricModel}>
          <Suspense fallback={volumetricModel}>
            <GLTFInstrument modelUrl={modelUrl} />
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        volumetricModel
      )}
    </group>
  );
}

export function InstrumentViewer3D({
  name,
  category,
  modelUrl,
  hasGlbModel = false,
  accentColor,
}: InstrumentViewer3DProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900/45 shadow-2xl shadow-black/40 backdrop-blur-xl sm:h-[500px]">
      {/* Controles superiores */}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
        <span className="pointer-events-auto rounded-full border border-white/15 bg-slate-950/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          Visor 3D · {name}
        </span>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-300"
        >
          {isPlaying ? "Pausar rotación" : "Reanudar rotación"}
        </button>
      </div>

      {/* Escena Three.js */}
      <Canvas
        shadows="soft"
        dpr={[1, 2]}
        camera={{ position: [0, 0.75, 4.3], fov: 42 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        aria-label={`Visor 3D interactivo de ${name}`}
      >
        <ambientLight intensity={0.34} />
        <hemisphereLight args={["#fff3e0", "#0b1220", 0.42]} />
        <directionalLight
          position={[4.5, 6, 5]}
          intensity={2.15}
          color="#fff2dd"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.00035}
          shadow-normalBias={0.018}
        />
        <directionalLight
          position={[-5, 2.5, -2]}
          intensity={0.9}
          color="#a9c8ff"
        />
        <directionalLight
          position={[0, 3.5, -5.5]}
          intensity={1.35}
          color="#ffd7a3"
        />

        <SceneErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>
        </SceneErrorBoundary>

        <AnimatedInstrumentStage
          category={category}
          modelUrl={modelUrl}
          hasGlbModel={hasGlbModel}
          accentColor={accentColor}
          isPlaying={isPlaying}
        />

        <ContactShadows
          position={[0, -1.34, 0]}
          opacity={0.48}
          scale={5.2}
          blur={2.8}
          far={4.2}
          resolution={512}
          color="#020617"
        />

        <OrbitControls
          enablePan={false}
          minDistance={2.3}
          maxDistance={7.0}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>

      {/* Indicador inferior */}
      <div className="pointer-events-none absolute bottom-3 left-4 z-10 rounded-xl border border-white/15 bg-slate-950/60 px-2.5 py-1 text-[11px] text-slate-300 backdrop-blur-md">
        Arrastra para rotar 360° · Rueda para acercar
      </div>
    </div>
  );
}
