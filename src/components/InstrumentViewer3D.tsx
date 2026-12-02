"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import {
  DualFaceControlState,
  DualFaceMode,
  DualFacePlate3D,
} from "@/components/three/DualFacePlate3D";
import {
  InstrumentModelMesh,
  SceneErrorBoundary,
} from "@/components/three/InstrumentModelMesh";
import { InstrumentCategory } from "@/types/instrument";

interface InstrumentViewer3DProps {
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
  isCanvasActive: boolean;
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

  return (
    <group ref={groupRef}>
      <InstrumentModelMesh
        category={category}
        modelUrl={modelUrl}
        hasGlbModel={hasGlbModel}
        accentColor={accentColor}
      />
    </group>
  );
}

export function InstrumentViewer3D({
  name,
  brand,
  category,
  modelUrl,
  imageUrl,
  backImageUrl,
  hasPhotoAsset,
  highlight,
  hasGlbModel = false,
  accentColor,
  isCanvasActive,
}: InstrumentViewer3DProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [faceMode, setFaceMode] = useState<DualFaceMode>("auto");
  const plateControlRef = useRef<DualFaceControlState>({
    mode: "auto",
    activeSide: "front",
    cycleElapsed: 0,
  });

  const useDualPhotoShowcase = !hasGlbModel && Boolean(imageUrl);

  const handleToggleMode = (mode: DualFaceMode) => {
    plateControlRef.current.mode = mode;
    plateControlRef.current.cycleElapsed = 0;
    if (mode !== "auto") {
      plateControlRef.current.activeSide = mode;
    }
    setFaceMode(mode);
  };

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900/45 shadow-2xl shadow-black/40 backdrop-blur-xl sm:h-[500px]">
      {/* Controles superiores */}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="pointer-events-auto rounded-full border border-white/15 bg-slate-950/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          Visor 2.5D · {name}
        </span>

        {useDualPhotoShowcase ? (
          <div className="pointer-events-auto inline-flex gap-1 rounded-xl border border-white/15 bg-slate-950/70 p-1 backdrop-blur-md">
            {(
              [
                { value: "auto", label: "Auto" },
                { value: "front", label: "Frente" },
                { value: "back", label: "Reverso" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleToggleMode(opt.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  faceMode === opt.value
                    ? "bg-amber-400 text-slate-950"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-300"
          >
            {isPlaying ? "Pausar rotación" : "Reanudar rotación"}
          </button>
        )}
      </div>

      {/* Escena Three.js */}
      <Canvas
        frameloop={isCanvasActive ? "always" : "never"}
        shadows="soft"
        dpr={[1, 2]}
        camera={{ position: [0, 0.45, 4.1], fov: 42 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        aria-label={`Visor interactivo de ${name}`}
      >
        <ambientLight intensity={0.45} />
        <hemisphereLight args={["#fff3e0", "#0b1220", 0.52]} />
        <directionalLight
          position={[4.5, 6, 5]}
          intensity={2.15}
          color="#fff2dd"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.00035}
          shadow-normalBias={0.018}
        />
        <directionalLight
          position={[-5, 2.5, -2]}
          intensity={0.95}
          color="#a9c8ff"
        />
        <directionalLight
          position={[0, 3.5, -5.5]}
          intensity={1.35}
          color="#ffd7a3"
        />

        <SceneErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.0}
                color="#fff7ed"
                position={[0, 5, 2]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[8, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#38bdf8"
                position={[-5, 2, -2]}
                rotation={[0, Math.PI / 3, 0]}
                scale={[5, 4, 1]}
              />
            </Environment>
          </Suspense>
        </SceneErrorBoundary>

        {useDualPhotoShowcase && imageUrl ? (
          <DualFacePlate3D
            frontUrl={imageUrl}
            backUrl={backImageUrl}
            hasPhotoAsset={hasPhotoAsset}
            instrumentName={name}
            brand={brand}
            category={category}
            highlight={highlight}
            accentHex={accentColor}
            maxSize={2.25}
            plateControlRef={plateControlRef}
            onSideFlip={() => setFaceMode("auto")}
          />
        ) : (
          <AnimatedInstrumentStage
            category={category}
            modelUrl={modelUrl}
            hasGlbModel={hasGlbModel}
            accentColor={accentColor}
            isPlaying={isPlaying}
          />
        )}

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
        {useDualPhotoShowcase
          ? "Haz clic sobre la placa para voltear · Arrastra para inclinar"
          : "Arrastra para rotar 360° · Rueda para acercar"}
      </div>
    </div>
  );
}
