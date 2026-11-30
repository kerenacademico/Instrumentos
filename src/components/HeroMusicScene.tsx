"use client";

import React, { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class EnvironmentErrorBoundary extends Component<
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

function StudioHardwareModule() {
  const moduleRef = useRef<THREE.Group>(null);
  const clockRef = useRef(0);

  useFrame((state, delta) => {
    if (!moduleRef.current) return;

    const dt = Math.min(delta, 0.1);
    clockRef.current += dt;
    const t = clockRef.current;

    // Rotación suave controlada + inclinación sutil según el cursor
    const baseYaw = Math.sin(t * 0.55) * 0.28 - 0.18;
    const targetRotY = baseYaw + state.pointer.x * 0.25;
    const targetRotX = 0.14 - state.pointer.y * 0.16;
    const lerpAlpha = Math.min(1, dt * 4.5);

    moduleRef.current.rotation.y = THREE.MathUtils.lerp(
      moduleRef.current.rotation.y,
      targetRotY,
      lerpAlpha
    );
    moduleRef.current.rotation.x = THREE.MathUtils.lerp(
      moduleRef.current.rotation.x,
      targetRotX,
      lerpAlpha
    );
    moduleRef.current.position.y = Math.sin(t * 1.25) * 0.045;
  });

  return (
    <group ref={moduleRef} rotation={[0.14, -0.18, 0]}>
      {/* Chasis metálico oscuro principal */}
      <RoundedBox args={[2.55, 0.96, 1.38]} radius={0.06} smoothness={4}>
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.86}
          roughness={0.24}
        />
      </RoundedBox>

      {/* Laterales cepillados */}
      <RoundedBox
        args={[0.08, 1.0, 1.42]}
        radius={0.02}
        smoothness={3}
        position={[-1.29, 0, 0]}
      >
        <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.28} />
      </RoundedBox>
      <RoundedBox
        args={[0.08, 1.0, 1.42]}
        radius={0.02}
        smoothness={3}
        position={[1.29, 0, 0]}
      >
        <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.28} />
      </RoundedBox>

      {/* Panel frontal de cristal semitranslúcido (Glassmorphism) */}
      <RoundedBox
        args={[2.38, 0.8, 0.04]}
        radius={0.03}
        smoothness={4}
        position={[0, 0, 0.7]}
      >
        <meshPhysicalMaterial
          color="#e2e8f0"
          transparent
          opacity={0.42}
          roughness={0.08}
          metalness={0.1}
          transmission={0.65}
          ior={1.45}
          thickness={0.12}
        />
      </RoundedBox>

      {/* Indicador luminoso ámbar cálido superior */}
      <mesh position={[-0.45, 0.24, 0.725]}>
        <boxGeometry args={[1.05, 0.045, 0.015]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>

      {/* LED de estado */}
      <mesh position={[0.25, 0.24, 0.725]}>
        <sphereGeometry args={[0.028, 16, 16]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* 3 Perillas cilíndricas ordenadas (ganancia / tono) */}
      {[-0.82, -0.46, -0.1].map((xPos, idx) => (
        <group key={idx} position={[xPos, -0.06, 0.73]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.11, 0.12, 32]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[0, 0.055, 0.062]}>
            <boxGeometry args={[0.016, 0.04, 0.01]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Perilla Master derecha con anillo ámbar */}
      <group position={[0.68, -0.02, 0.73]}>
        <mesh position={[0, 0, -0.005]}>
          <torusGeometry args={[0.23, 0.012, 16, 48]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={1.3}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.19, 0.205, 0.15, 36]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0.07, 0.09, 0.078]} rotation={[0, 0, -0.65]}>
          <boxGeometry args={[0.02, 0.07, 0.01]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={1.0}
          />
        </mesh>
      </group>
    </group>
  );
}

export function HeroMusicScene() {
  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/35 shadow-2xl shadow-black/45 backdrop-blur-xl sm:h-[320px]">
      <Canvas
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.35, 3.35], fov: 40 }}
        aria-label="Módulo de hardware de estudio 3D interactivo"
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fffbeb" />
        <directionalLight position={[-4, -2, 3]} intensity={0.55} color="#38bdf8" />

        <EnvironmentErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Environment preset="studio" />
          </Suspense>
        </EnvironmentErrorBoundary>

        <StudioHardwareModule />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-4 rounded-xl border border-white/10 bg-black/55 px-3 py-1 text-[11px] text-slate-300 backdrop-blur-md">
        Consola 3D · Mueve el cursor o arrastra
      </div>
    </div>
  );
}
