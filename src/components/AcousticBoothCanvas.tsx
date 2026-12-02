"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import {
  DualFaceControlState,
  DualFacePlate3D,
} from "@/components/three/DualFacePlate3D";
import { SceneErrorBoundary } from "@/components/three/InstrumentModelMesh";
import { SoundSystem } from "@/types/soundSystem";

interface AcousticBoothCanvasProps {
  systems: SoundSystem[];
  activeIndexRef: React.RefObject<number>;
  audioPulseRef: React.RefObject<boolean>;
  plateControlRefs: React.RefObject<DualFaceControlState[]>;
  onPlateSideFlip?: (systemId: string, nextSide: "front" | "back") => void;
  isVisible: boolean;
}

const PARTICLE_COUNT = 56;

function AcousticBoothWorld({
  systems,
  activeIndexRef,
  audioPulseRef,
  plateControlRefs,
  onPlateSideFlip,
}: {
  systems: SoundSystem[];
  activeIndexRef: React.RefObject<number>;
  audioPulseRef: React.RefObject<boolean>;
  plateControlRefs: React.RefObject<DualFaceControlState[]>;
  onPlateSideFlip?: (systemId: string, nextSide: "front" | "back") => void;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const channelGroupsRef = useRef<(THREE.Group | null)[]>([]);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const floorMatRef =
    useRef<React.ComponentRef<typeof MeshReflectorMaterial>>(null);
  const particlesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particleMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const clockRef = useRef(0);
  const smoothActiveIdxRef = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const channelPlateRefArray = useMemo<
    React.RefObject<DualFaceControlState>[]
  >(() => {
    return systems.map((_, idx) => ({
      get current(): DualFaceControlState {
        const list = plateControlRefs.current;
        if (list && list[idx]) return list[idx];
        return { mode: "auto", activeSide: "front", cycleElapsed: 0 };
      },
      set current(val: DualFaceControlState) {
        if (plateControlRefs.current) {
          plateControlRefs.current[idx] = val;
        }
      },
    }));
  }, [systems, plateControlRefs]);

  const palettes = useMemo(() => {
    return systems.map((sys) => ({
      accent: new THREE.Color(sys.accentColor),
      rim: new THREE.Color(sys.rimColor),
      ambient: new THREE.Color(sys.ambientColor),
      fog: new THREE.Color(sys.fogColor),
      particle: new THREE.Color(sys.particleColor),
    }));
  }, [systems]);

  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const goldenAngle = i * 2.39996;
      const radius = 1.7 + (i % 6) * 0.45;
      return {
        angle: goldenAngle,
        radius,
        baseY: -0.9 + ((i * 0.41) % 2.6),
        speed: 0.18 + (i % 5) * 0.05,
        scale: 0.02 + (i % 3) * 0.01,
        phase: i * 0.57,
      };
    });
  }, []);

  useEffect(() => {
    const mesh = particlesMeshRef.current;
    return () => {
      if (mesh) {
        mesh.geometry.dispose();
      }
    };
  }, []);

  useFrame((state, delta) => {
    if (systems.length === 0) return;

    const dt = Math.min(delta, 0.1);
    clockRef.current += dt;
    const t = clockRef.current;

    const targetIdx = Math.min(
      systems.length - 1,
      Math.max(0, activeIndexRef.current ?? 0)
    );
    const lerpAlpha = 1 - Math.exp(-7.5 * dt);
    smoothActiveIdxRef.current = THREE.MathUtils.lerp(
      smoothActiveIdxRef.current,
      targetIdx,
      lerpAlpha
    );

    const isPlaying = Boolean(audioPulseRef.current);
    const pulseEnvelope = isPlaying
      ? 0.45 + 0.55 * Math.pow(Math.abs(Math.sin(t * 7.2)), 2)
      : 0;

    const targetPal = palettes[targetIdx];

    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetPal.accent, lerpAlpha);
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        2.35 + pulseEnvelope * 0.9,
        lerpAlpha
      );
    }

    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetPal.rim, lerpAlpha);
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        1.85 + pulseEnvelope * 0.65,
        lerpAlpha
      );
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.color.lerp(targetPal.ambient, lerpAlpha);
    }

    if (fogRef.current) {
      fogRef.current.color.lerp(targetPal.fog, lerpAlpha);
    }

    if (floorMatRef.current) {
      floorMatRef.current.color.lerp(targetPal.fog, lerpAlpha);
    }

    if (particleMatRef.current) {
      particleMatRef.current.color.lerp(targetPal.particle, lerpAlpha);
      particleMatRef.current.emissive.lerp(targetPal.particle, lerpAlpha);
      particleMatRef.current.emissiveIntensity = 1.35 + pulseEnvelope * 1.1;
    }

    // Ondas de energía reactivas al audio
    [ring1Ref.current, ring2Ref.current].forEach((ring, rIdx) => {
      if (!ring) return;
      const wavePhase = (t * 0.9 + rIdx * 0.5) % 1;
      const baseScale = rIdx === 0 ? 1.0 : 1.32;
      const audioBoost = isPlaying ? wavePhase * 0.38 * (rIdx + 1) : 0;
      const targetRingScale =
        baseScale + Math.sin(t * 1.4 + rIdx) * 0.03 + audioBoost;
      ring.scale.setScalar(
        THREE.MathUtils.lerp(ring.scale.x, targetRingScale, lerpAlpha)
      );

      const mat = ring.material as THREE.MeshStandardMaterial;
      mat.color.lerp(targetPal.accent, lerpAlpha);
      mat.emissive.lerp(targetPal.accent, lerpAlpha);
      mat.opacity = THREE.MathUtils.lerp(
        mat.opacity,
        isPlaying ? 0.45 * (1 - wavePhase * 0.65) : 0.16,
        lerpAlpha
      );
    });

    if (particlesMeshRef.current) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        const angle = p.angle + t * p.speed * (1 + pulseEnvelope * 0.9);
        const radius = p.radius * (1 + pulseEnvelope * 0.18);
        const px = Math.cos(angle) * radius;
        const pz = Math.sin(angle) * radius * 0.72 - 0.5;
        const py = p.baseY + Math.sin(t * 1.1 + p.phase) * 0.2;

        dummy.position.set(px, py, pz);
        dummy.rotation.set(t * 0.4, t * 0.3, 0);
        dummy.scale.setScalar(p.scale * (1 + pulseEnvelope * 0.55));
        dummy.updateMatrix();
        particlesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        state.pointer.x * 0.15,
        lerpAlpha
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -state.pointer.y * 0.07,
        lerpAlpha
      );
    }

    for (let i = 0; i < systems.length; i++) {
      const group = channelGroupsRef.current[i];
      if (!group) continue;

      const deltaIdx = i - smoothActiveIdxRef.current;
      const dist = Math.abs(deltaIdx);
      const weight = Math.max(0, 1 - dist * 1.25);

      const audioBounce = isPlaying ? 1 + Math.sin(t * 24) * 0.018 : 1;
      const targetScale = Math.max(0.001, weight * audioBounce);
      const nextScale = THREE.MathUtils.lerp(
        group.scale.x,
        targetScale,
        lerpAlpha
      );
      group.scale.setScalar(nextScale);
      group.visible = nextScale > 0.015;

      if (!group.visible) continue;

      const floatY = Math.sin(t * 1.25 + i) * 0.05;
      group.position.x = THREE.MathUtils.lerp(
        group.position.x,
        deltaIdx * 2.2,
        lerpAlpha
      );
      group.position.y = THREE.MathUtils.lerp(
        group.position.y,
        floatY,
        lerpAlpha
      );
      group.position.z = THREE.MathUtils.lerp(
        group.position.z,
        -dist * 1.4,
        lerpAlpha
      );
    }
  });

  const initial = systems[0];

  return (
    <>
      <fog
        ref={fogRef}
        attach="fog"
        args={[initial?.fogColor ?? "#041620", 6, 16]}
      />

      <ambientLight
        ref={ambientLightRef}
        color={initial?.ambientColor ?? "#062c3b"}
        intensity={0.52}
      />
      <hemisphereLight args={["#e0f2fe", "#020617", 0.48]} />
      <directionalLight
        ref={keyLightRef}
        position={[4, 5.5, 5]}
        intensity={2.35}
        color={initial?.accentColor ?? "#22d3ee"}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-4.5, 3, -4]}
        intensity={1.85}
        color={initial?.rimColor ?? "#38bdf8"}
      />

      <SceneErrorBoundary fallback={null}>
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#f8fafc"
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#22d3ee"
            position={[-5, 2, -2]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[5, 4, 1]}
          />
        </Environment>
      </SceneErrorBoundary>

      <group ref={rigRef}>
        <mesh ref={ring1Ref} position={[0, 0.05, -0.9]}>
          <torusGeometry args={[1.45, 0.016, 16, 72]} />
          <meshStandardMaterial
            color={initial?.accentColor ?? "#22d3ee"}
            emissive={initial?.accentColor ?? "#22d3ee"}
            emissiveIntensity={1.5}
            transparent
            opacity={0.18}
          />
        </mesh>
        <mesh ref={ring2Ref} position={[0, 0.05, -1.1]}>
          <torusGeometry args={[1.85, 0.012, 16, 80]} />
          <meshStandardMaterial
            color={initial?.accentColor ?? "#22d3ee"}
            emissive={initial?.accentColor ?? "#22d3ee"}
            emissiveIntensity={1.2}
            transparent
            opacity={0.14}
          />
        </mesh>

        {/* Los 6 canales usan DualFacePlate3D con sus fotos reales frente y atrás */}
        {systems.map((sys, idx) => (
          <group
            key={sys.id}
            ref={(el) => {
              channelGroupsRef.current[idx] = el;
            }}
            scale={idx === 0 ? 1 : 0.001}
            visible={idx === 0}
          >
            <DualFacePlate3D
              frontUrl={sys.imageUrl}
              backUrl={sys.backImageUrl}
              hasPhotoAsset={sys.hasPhotoAsset}
              instrumentName={sys.name}
              brand={sys.brand}
              category="percusion"
              highlight={sys.specs.rmsPower}
              accentHex={sys.accentColor}
              maxSize={2.25}
              plateControlRef={channelPlateRefArray[idx]}
              onSideFlip={(nextSide) => onPlateSideFlip?.(sys.id, nextSide)}
            />
          </group>
        ))}

        <instancedMesh
          ref={particlesMeshRef}
          args={[undefined, undefined, PARTICLE_COUNT]}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            ref={particleMatRef}
            color={initial?.particleColor ?? "#67e8f9"}
            emissive={initial?.particleColor ?? "#67e8f9"}
            emissiveIntensity={1.4}
            roughness={0.2}
          />
        </instancedMesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
          <circleGeometry args={[10, 64]} />
          <MeshReflectorMaterial
            ref={floorMatRef}
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={14}
            roughness={0.4}
            depthScale={1.0}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color={initial?.fogColor ?? "#041620"}
            metalness={0.62}
            mirror={0.32}
          />
        </mesh>

        <ContactShadows
          position={[0, -1.4, 0]}
          opacity={0.5}
          scale={5.8}
          blur={2.5}
          far={4.2}
          resolution={512}
          color="#020617"
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.95}
      />
    </>
  );
}

export function AcousticBoothCanvas({
  systems,
  activeIndexRef,
  audioPulseRef,
  plateControlRefs,
  onPlateSideFlip,
  isVisible,
}: AcousticBoothCanvasProps) {
  return (
    <div className="pointer-events-none h-[360px] w-full sm:h-[440px] lg:h-[520px] md:pointer-events-auto">
      <Canvas
        shadows="soft"
        dpr={[1, 2]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ position: [0, 0.35, 4.65], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        aria-label="Estación visual 2.5D de bafles y equipos de sonido"
      >
        <AcousticBoothWorld
          systems={systems}
          activeIndexRef={activeIndexRef}
          audioPulseRef={audioPulseRef}
          plateControlRefs={plateControlRefs}
          onPlateSideFlip={onPlateSideFlip}
        />
      </Canvas>
    </div>
  );
}
