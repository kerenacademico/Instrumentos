"use client";

import React, { Component, Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";

interface InstrumentViewer3DProps {
  name: string;
  imageUrl: string;
  accentColor: string;
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class TextureErrorBoundary extends Component<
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

function CardFrame({ accentColor }: { accentColor: string }) {
  return (
    <group>
      {/* Marco principal con relieve sutil */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.76, 2.06, 0.09]} />
        <meshStandardMaterial
          color="#18181b"
          metalness={0.55}
          roughness={0.35}
        />
      </mesh>
      {/* Bisel exterior acentuado */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.82, 2.12, 0.05]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.65}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function TexturedInstrumentCard({
  imageUrl,
  accentColor,
}: {
  imageUrl: string;
  accentColor: string;
}) {
  const texture = useTexture(imageUrl);

  return (
    <group>
      <CardFrame accentColor={accentColor} />

      {/* Cara frontal */}
      <mesh position={[0, 0, 0.048]} castShadow>
        <planeGeometry args={[2.6, 1.9]} />
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>

      {/* Cara trasera */}
      <mesh position={[0, 0, -0.048]} rotation={[0, Math.PI, 0]} castShadow>
        <planeGeometry args={[2.6, 1.9]} />
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          roughness={0.35}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

function FallbackInstrumentCard({ accentColor }: { accentColor: string }) {
  return (
    <group>
      <CardFrame accentColor={accentColor} />
      <mesh position={[0, 0, 0.048]}>
        <planeGeometry args={[2.6, 1.9]} />
        <meshStandardMaterial
          color="#27272a"
          side={THREE.DoubleSide}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0, 0, -0.048]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.6, 1.9]} />
        <meshStandardMaterial
          color="#27272a"
          side={THREE.DoubleSide}
          roughness={0.6}
        />
      </mesh>
    </group>
  );
}

function AnimatedInstrumentStage({
  imageUrl,
  accentColor,
  isPlaying,
}: {
  imageUrl: string;
  accentColor: string;
  isPlaying: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const floatClockRef = useRef(0);

  useFrame((_state, delta) => {
    if (!isPlaying || !groupRef.current) return;

    const clampedDelta = Math.min(delta, 0.1);
    floatClockRef.current += clampedDelta;

    groupRef.current.rotation.y += clampedDelta * 0.55;
    groupRef.current.position.y = Math.sin(floatClockRef.current * 1.6) * 0.08;
  });

  const fallback = <FallbackInstrumentCard accentColor={accentColor} />;

  return (
    <group ref={groupRef}>
      <TextureErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <TexturedInstrumentCard
            imageUrl={imageUrl}
            accentColor={accentColor}
          />
        </Suspense>
      </TextureErrorBoundary>
    </group>
  );
}

export function InstrumentViewer3D({
  name,
  imageUrl,
  accentColor,
}: InstrumentViewer3DProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-900/45 shadow-2xl shadow-black/40 backdrop-blur-xl sm:h-[500px]">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(circle at center, ${accentColor}, transparent 68%)`,
        }}
      />

      {/* Controles superiores */}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
        <span className="pointer-events-auto rounded-full border border-white/15 bg-slate-950/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          Visor 3D · {name}
        </span>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/60 hover:text-cyan-200"
        >
          {isPlaying ? "Pausar rotación" : "Reanudar rotación"}
        </button>
      </div>

      {/* Escena Three.js */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 3.8], fov: 45 }}
        aria-label={`Visor 3D interactivo de ${name}`}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} castShadow />
        <directionalLight position={[-4, -2, -4]} intensity={0.6} />

        <AnimatedInstrumentStage
          imageUrl={imageUrl}
          accentColor={accentColor}
          isPlaying={isPlaying}
        />

        <OrbitControls
          enablePan={false}
          minDistance={2.2}
          maxDistance={6.8}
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
