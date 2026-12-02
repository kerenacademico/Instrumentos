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
import { ResolvedShowcaseStage } from "@/data/showcaseStages";

export interface ScrollStageState {
  continuousIndex: number;
  activeIndex: number;
}

interface ScrollytellingStageCanvasProps {
  stages: ResolvedShowcaseStage[];
  scrollStateRef: React.RefObject<ScrollStageState>;
  plateControlRefs: React.RefObject<DualFaceControlState[]>;
  onPlateSideFlip?: (stageId: string, nextSide: "front" | "back") => void;
  isVisible: boolean;
}

const AMBIENT_PARTICLE_COUNT = 78;

interface PreparedColors {
  keyLight: THREE.Color;
  rimLight: THREE.Color;
  ambient: THREE.Color;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  fog: THREE.Color;
  floor: THREE.Color;
  particle: THREE.Color;
}

function ScrollytellingWorld({
  stages,
  scrollStateRef,
  plateControlRefs,
  onPlateSideFlip,
}: {
  stages: ResolvedShowcaseStage[];
  scrollStateRef: React.RefObject<ScrollStageState>;
  plateControlRefs: React.RefObject<DualFaceControlState[]>;
  onPlateSideFlip?: (stageId: string, nextSide: "front" | "back") => void;
}) {
  const rigRef = useRef<THREE.Group>(null);
  const instrumentGroupRefs = useRef<(THREE.Group | null)[]>([]);
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const isDraggingRef = useRef(false);

  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const floorMatRef =
    useRef<React.ComponentRef<typeof MeshReflectorMaterial>>(null);
  const particlesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particleMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const clockRef = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetCamPos = useMemo(() => new THREE.Vector3(), []);
  const targetCamLook = useMemo(() => new THREE.Vector3(), []);

  // Refs estables por escenario filtrado
  const stagePlateRefArray = useMemo<
    React.RefObject<DualFaceControlState>[]
  >(() => {
    return stages.map((_, idx) => ({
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
  }, [stages, plateControlRefs]);

  const stagePalettes = useMemo<PreparedColors[]>(() => {
    return stages.map((stage) => ({
      keyLight: new THREE.Color(stage.keyLightColor),
      rimLight: new THREE.Color(stage.rimLightColor),
      ambient: new THREE.Color(stage.ambientColor),
      hemiSky: new THREE.Color(stage.hemiSkyColor),
      hemiGround: new THREE.Color(stage.hemiGroundColor),
      fog: new THREE.Color(stage.fogColor),
      floor: new THREE.Color(stage.floorColor),
      particle: new THREE.Color(stage.particleColor),
    }));
  }, [stages]);

  const scratchColors = useMemo(
    () => ({
      keyLight: new THREE.Color(),
      rimLight: new THREE.Color(),
      ambient: new THREE.Color(),
      hemiSky: new THREE.Color(),
      hemiGround: new THREE.Color(),
      fog: new THREE.Color(),
      floor: new THREE.Color(),
      particle: new THREE.Color(),
    }),
    []
  );

  // Datos deterministas de partículas ambientales flotantes
  const particles = useMemo(() => {
    return Array.from({ length: AMBIENT_PARTICLE_COUNT }, (_, i) => {
      const goldenAngle = i * 2.39996;
      const radius = 2.0 + (i % 7) * 0.52;
      return {
        angle: goldenAngle,
        radius,
        baseY: -1.15 + ((i * 0.37) % 3.2),
        speed: 0.14 + (i % 5) * 0.045,
        bobSpeed: 0.7 + (i % 4) * 0.25,
        scale: 0.018 + (i % 4) * 0.008,
        phase: i * 0.61,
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
    if (stages.length === 0) return;

    const dt = Math.min(delta, 0.1);
    clockRef.current += dt;
    const t = clockRef.current;

    const rawContinuous = scrollStateRef.current?.continuousIndex ?? 0;
    const maxIndex = Math.max(0, stages.length - 1);
    const clamped = Math.min(maxIndex, Math.max(0, rawContinuous));
    const idxA = Math.floor(clamped);
    const idxB = Math.min(maxIndex, idxA + 1);
    const mix = clamped - idxA;

    const palA = stagePalettes[idxA];
    const palB = stagePalettes[idxB];
    const stageA = stages[idxA];
    const stageB = stages[idxB];

    const lerpAlpha = 1 - Math.exp(-6.5 * dt);
    const isDesktop = state.size.width >= 1024;

    const pulseIdx = stages.findIndex(
      (s) => s.motionPreset === "rhythmic-pulse"
    );
    const pulseWeight =
      pulseIdx >= 0 ? Math.max(0, 1 - Math.abs(clamped - pulseIdx)) : 0;
    const beatEnvelope =
      Math.pow(Math.max(0, Math.sin(t * 3.4)), 6) * pulseWeight;

    // 1. Interpolación de luces, niebla y piso reflectante
    if (keyLightRef.current) {
      scratchColors.keyLight.copy(palA.keyLight).lerp(palB.keyLight, mix);
      keyLightRef.current.color.lerp(scratchColors.keyLight, lerpAlpha);
      const targetIntensity =
        THREE.MathUtils.lerp(
          stageA.keyLightIntensity,
          stageB.keyLightIntensity,
          mix
        ) +
        beatEnvelope * 0.75;
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        targetIntensity,
        lerpAlpha
      );
    }

    if (rimLightRef.current) {
      scratchColors.rimLight.copy(palA.rimLight).lerp(palB.rimLight, mix);
      rimLightRef.current.color.lerp(scratchColors.rimLight, lerpAlpha);
      const targetRim =
        THREE.MathUtils.lerp(
          stageA.rimLightIntensity,
          stageB.rimLightIntensity,
          mix
        ) +
        beatEnvelope * 0.5;
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        targetRim,
        lerpAlpha
      );
    }

    if (ambientLightRef.current) {
      scratchColors.ambient.copy(palA.ambient).lerp(palB.ambient, mix);
      ambientLightRef.current.color.lerp(scratchColors.ambient, lerpAlpha);
      const targetAmb = THREE.MathUtils.lerp(
        stageA.ambientIntensity,
        stageB.ambientIntensity,
        mix
      );
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        targetAmb,
        lerpAlpha
      );
    }

    if (hemiLightRef.current) {
      scratchColors.hemiSky.copy(palA.hemiSky).lerp(palB.hemiSky, mix);
      scratchColors.hemiGround
        .copy(palA.hemiGround)
        .lerp(palB.hemiGround, mix);
      hemiLightRef.current.color.lerp(scratchColors.hemiSky, lerpAlpha);
      hemiLightRef.current.groundColor.lerp(
        scratchColors.hemiGround,
        lerpAlpha
      );
    }

    if (fogRef.current) {
      scratchColors.fog.copy(palA.fog).lerp(palB.fog, mix);
      fogRef.current.color.lerp(scratchColors.fog, lerpAlpha);
      fogRef.current.near = THREE.MathUtils.lerp(
        fogRef.current.near,
        THREE.MathUtils.lerp(stageA.fogNear, stageB.fogNear, mix),
        lerpAlpha
      );
      fogRef.current.far = THREE.MathUtils.lerp(
        fogRef.current.far,
        THREE.MathUtils.lerp(stageA.fogFar, stageB.fogFar, mix),
        lerpAlpha
      );
    }

    if (floorMatRef.current) {
      scratchColors.floor.copy(palA.floor).lerp(palB.floor, mix);
      floorMatRef.current.color.lerp(scratchColors.floor, lerpAlpha);
    }

    if (particleMatRef.current) {
      scratchColors.particle.copy(palA.particle).lerp(palB.particle, mix);
      particleMatRef.current.color.lerp(scratchColors.particle, lerpAlpha);
      particleMatRef.current.emissive.lerp(scratchColors.particle, lerpAlpha);
    }

    // 2. Traslado espacial real del escenario y encuadre de cámara al hacer scroll
    const anchorX =
      THREE.MathUtils.lerp(stageA.stageAnchor[0], stageB.stageAnchor[0], mix) *
      (isDesktop ? 1 : 0.14);
    const anchorY =
      THREE.MathUtils.lerp(stageA.stageAnchor[1], stageB.stageAnchor[1], mix) +
      (isDesktop ? 0 : 0.34);
    const anchorZ = THREE.MathUtils.lerp(
      stageA.stageAnchor[2],
      stageB.stageAnchor[2],
      mix
    );

    if (rigRef.current) {
      rigRef.current.position.x = THREE.MathUtils.lerp(
        rigRef.current.position.x,
        anchorX,
        lerpAlpha
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        anchorY,
        lerpAlpha
      );
      rigRef.current.position.z = THREE.MathUtils.lerp(
        rigRef.current.position.z,
        anchorZ,
        lerpAlpha
      );
    }

    if (!isDraggingRef.current) {
      const camX =
        THREE.MathUtils.lerp(
          stageA.cameraPosition[0],
          stageB.cameraPosition[0],
          mix
        ) * (isDesktop ? 1 : 0.2);
      const camY = THREE.MathUtils.lerp(
        stageA.cameraPosition[1],
        stageB.cameraPosition[1],
        mix
      );
      const camZ = THREE.MathUtils.lerp(
        stageA.cameraPosition[2],
        stageB.cameraPosition[2],
        mix
      );

      targetCamPos.set(camX, camY, camZ);
      state.camera.position.lerp(targetCamPos, lerpAlpha);

      const lookX =
        THREE.MathUtils.lerp(
          stageA.cameraTarget[0],
          stageB.cameraTarget[0],
          mix
        ) * (isDesktop ? 1 : 0.2);
      const lookY = THREE.MathUtils.lerp(
        stageA.cameraTarget[1],
        stageB.cameraTarget[1],
        mix
      );
      const lookZ = THREE.MathUtils.lerp(
        stageA.cameraTarget[2],
        stageB.cameraTarget[2],
        mix
      );

      targetCamLook.set(lookX, lookY, lookZ);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetCamLook, lerpAlpha);
        controlsRef.current.update();
      } else {
        state.camera.lookAt(targetCamLook);
      }
    }

    // 3. Partículas atmosféricas adaptadas al escenario activo
    if (particlesMeshRef.current) {
      const pianoIdx = stages.findIndex(
        (s) => s.motionPreset === "vertical-lift"
      );
      const synthIdx = stages.findIndex(
        (s) => s.motionPreset === "depth-diagonal"
      );
      const pianoWeight =
        pianoIdx >= 0 ? Math.max(0, 1 - Math.abs(clamped - pianoIdx)) : 0;
      const synthWeight =
        synthIdx >= 0 ? Math.max(0, 1 - Math.abs(clamped - synthIdx)) : 0;

      for (let i = 0; i < AMBIENT_PARTICLE_COUNT; i++) {
        const p = particles[i];
        const angle = p.angle + t * p.speed * (1 + synthWeight * 0.75);
        const radialBoost = 1 + beatEnvelope * 0.24;
        const px = Math.cos(angle) * p.radius * radialBoost;
        const pz =
          Math.sin(angle) * p.radius * 0.78 -
          0.45 +
          synthWeight * Math.sin(t * 1.4 + p.phase) * 0.36;
        const py =
          p.baseY +
          Math.sin(t * p.bobSpeed + p.phase) * (0.22 + pianoWeight * 0.24) +
          pianoWeight * 0.14;

        dummy.position.set(px, py, pz);
        dummy.rotation.set(t * 0.4 + p.phase, t * 0.3, 0);
        const pulse =
          0.8 + 0.3 * Math.sin(t * 1.9 + p.phase) + beatEnvelope * 0.45;
        dummy.scale.setScalar(p.scale * pulse);
        dummy.updateMatrix();
        particlesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // 4. Dinámicas direccionales distintas (incluyendo trompetas y violines) en useFrame
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    for (let i = 0; i < stages.length; i++) {
      const group = instrumentGroupRefs.current[i];
      if (!group) continue;

      const deltaIdx = i - clamped;
      const dist = Math.abs(deltaIdx);
      const weight = Math.max(0, 1 - dist * 1.15);

      const stage = stages[i];
      const stageBeat =
        stage.motionPreset === "rhythmic-pulse"
          ? Math.pow(Math.max(0, Math.sin(t * 3.4)), 6) * weight
          : 0;

      const responsiveSize = state.size.width >= 1280 ? 1 : isDesktop ? 0.82 : 0.3;
      const mobileLift = isDesktop ? 0 : 0.99;
      const targetScale = Math.max(
        0.001,
        weight * responsiveSize * (1 + stageBeat * 0.055)
      );
      const currentScale = THREE.MathUtils.lerp(
        group.scale.x,
        targetScale,
        1 - Math.exp(-8.5 * dt)
      );

      group.scale.setScalar(currentScale);
      group.visible = currentScale > 0.015;

      if (!group.visible) continue;

      let motionX = 0;
      let motionY = 0;
      let motionZ = 0;
      let slideX = 0;
      let slideY = 0;
      let slideZ = 0;
      let rotX = -pointerY * 0.05;
      let rotZ = pointerX * 0.04;

      switch (stage.motionPreset) {
        case "horizontal-sweep": {
          motionX = Math.sin(t * 0.9) * 0.28;
          motionY = Math.sin(t * 1.15) * 0.04;
          slideX = deltaIdx * 2.1;
          slideY = deltaIdx * -0.45;
          slideZ = -dist * 1.1;
          rotZ = Math.sin(t * 0.9) * 0.08 + pointerX * 0.05;
          break;
        }
        case "diagonal-tilt": {
          motionX = Math.sin(t * 0.78) * 0.16;
          motionY = Math.cos(t * 0.78) * 0.11;
          motionZ = Math.sin(t * 0.78) * 0.1;
          slideX = deltaIdx * -1.7;
          slideY = deltaIdx * -1.15;
          slideZ = -dist * 1.25;
          rotZ = Math.sin(t * 0.78) * 0.06;
          break;
        }
        case "reverse-groove": {
          motionX = -Math.sin(t * 0.95) * 0.24;
          motionY = Math.sin(t * 1.45) * 0.07;
          slideX = deltaIdx * 1.85;
          slideY = deltaIdx * -0.9;
          slideZ = -dist * 1.35;
          rotX = Math.sin(t * 1.45) * 0.05 - pointerY * 0.06;
          break;
        }
        case "vertical-lift": {
          motionY = 0.08 + Math.sin(t * 0.72) * 0.2;
          slideX = deltaIdx * -0.8;
          slideY = deltaIdx * -2.1;
          slideZ = -dist * 1.2;
          rotX = Math.cos(t * 0.72) * 0.05 - pointerY * 0.05;
          break;
        }
        case "depth-diagonal": {
          motionZ = Math.sin(t * 1.15) * 0.34;
          motionX = Math.sin(t * 1.15) * 0.19;
          motionY = Math.sin(t * 1.15) * 0.12;
          slideX = deltaIdx * 1.15;
          slideY = deltaIdx * -0.7;
          slideZ = deltaIdx * -2.2;
          rotZ = Math.cos(t * 1.15) * 0.05 + pointerX * 0.04;
          break;
        }
        case "rhythmic-pulse": {
          motionY = stageBeat * 0.095 + Math.sin(t * 1.7) * 0.03;
          slideY = deltaIdx * -1.1;
          slideZ = -dist * 1.7;
          rotX = -stageBeat * 0.045 - pointerY * 0.05;
          break;
        }
        case "brass-arc": {
          // Arco ascendente diagonal para trompeta
          motionX = Math.cos(t * 0.85) * 0.18;
          motionY = Math.sin(t * 0.85) * 0.16 + 0.08;
          motionZ = Math.sin(t * 0.85) * 0.12;
          slideX = deltaIdx * -1.5;
          slideY = deltaIdx * -1.5;
          slideZ = -dist * 1.3;
          rotZ = Math.sin(t * 0.85) * 0.07 + pointerX * 0.04;
          break;
        }
        case "bow-glide": {
          // Vaivén fluido en forma de ocho simulando fraseo de arco en violín
          motionX = Math.sin(t * 0.8) * 0.22;
          motionY = Math.sin(t * 1.6) * 0.08;
          motionZ = Math.cos(t * 0.8) * 0.1;
          slideX = deltaIdx * 1.6;
          slideY = deltaIdx * -1.0;
          slideZ = -dist * 1.25;
          rotZ = Math.cos(t * 0.8) * 0.06;
          break;
        }
      }

      const targetX = motionX + slideX;
      const sideDirection = stage.hudSide === "left" ? 1 : -1;
      group.position.x = THREE.MathUtils.lerp(
        group.position.x,
        isDesktop
          ? sideDirection * Math.max(0.48, sideDirection * targetX)
          : targetX,
        lerpAlpha
      );
      group.position.y = THREE.MathUtils.lerp(
        group.position.y,
        motionY + slideY + mobileLift,
        lerpAlpha
      );
      group.position.z = THREE.MathUtils.lerp(
        group.position.z,
        motionZ + slideZ,
        lerpAlpha
      );

      group.rotation.x = THREE.MathUtils.lerp(
        group.rotation.x,
        rotX,
        lerpAlpha
      );
      group.rotation.z = THREE.MathUtils.lerp(
        group.rotation.z,
        rotZ,
        lerpAlpha
      );
    }
  });

  const initialStage = stages[0];

  return (
    <>
      <fog
        ref={fogRef}
        attach="fog"
        args={[
          initialStage?.fogColor ?? "#140808",
          initialStage?.fogNear ?? 5.8,
          initialStage?.fogFar ?? 16.5,
        ]}
      />

      <ambientLight
        ref={ambientLightRef}
        color={initialStage?.ambientColor ?? "#3b1610"}
        intensity={initialStage?.ambientIntensity ?? 0.42}
      />
      <hemisphereLight
        ref={hemiLightRef}
        args={[
          initialStage?.hemiSkyColor ?? "#ffedd5",
          initialStage?.hemiGroundColor ?? "#1a0908",
          0.55,
        ]}
      />
      <directionalLight
        ref={keyLightRef}
        position={[4.8, 6.2, 5.2]}
        intensity={initialStage?.keyLightIntensity ?? 2.6}
        color={initialStage?.keyLightColor ?? "#f59e0b"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.00035}
        shadow-normalBias={0.018}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-4.5, 3.2, -4.8]}
        intensity={initialStage?.rimLightIntensity ?? 1.85}
        color={initialStage?.rimLightColor ?? "#e11d48"}
      />

      {/* Iluminación de entorno procedural local para reflejos sutiles */}
      <SceneErrorBoundary fallback={null}>
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#fff7ed"
            position={[0, 5, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#38bdf8"
            position={[-6, 2, -3]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[5, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#fbbf24"
            position={[6, 2, -2]}
            rotation={[0, -Math.PI / 3, 0]}
            scale={[5, 4, 1]}
          />
        </Environment>
      </SceneErrorBoundary>

      <group ref={rigRef}>
        {stages.map((stage, idx) => (
          <group
            key={stage.id}
            ref={(el) => {
              instrumentGroupRefs.current[idx] = el;
            }}
            scale={idx === 0 ? 1 : 0.001}
            visible={idx === 0}
          >
            <DualFacePlate3D
              frontUrl={stage.instrument.imageUrl}
              backUrl={stage.instrument.backImageUrl}
              hasPhotoAsset={stage.instrument.hasPhotoAsset}
              instrumentName={stage.instrument.name}
              brand={stage.instrument.brand}
              category={stage.instrument.category}
              highlight={stage.instrument.specs.highlight}
              accentHex={stage.instrument.accentColor}
              maxSize={stage.hasDualFaceShowcase ? 2.48 : 2.4}
              plateControlRef={stagePlateRefArray[idx]}
              onSideFlip={(nextSide) => onPlateSideFlip?.(stage.id, nextSide)}
            />
          </group>
        ))}

        {/* Partículas atmosféricas orbitando alrededor del escenario */}
        <instancedMesh
          ref={particlesMeshRef}
          args={[undefined, undefined, AMBIENT_PARTICLE_COUNT]}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            ref={particleMatRef}
            color={initialStage?.particleColor ?? "#fb923c"}
            emissive={initialStage?.particleColor ?? "#fb923c"}
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </instancedMesh>

        {/* Piso oscuro reflectante + sombras de contacto */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]}>
          <circleGeometry args={[12, 64]} />
          <MeshReflectorMaterial
            ref={floorMatRef}
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={16}
            roughness={0.38}
            depthScale={1.0}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color={initialStage?.floorColor ?? "#1c0c0a"}
            metalness={0.65}
            mirror={0.35}
          />
        </mesh>

        <ContactShadows
          position={[0, -1.53, 0]}
          opacity={0.5}
          scale={6.8}
          blur={2.6}
          far={4.4}
          resolution={512}
          color="#020617"
        />
      </group>

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.95}
        onStart={() => {
          isDraggingRef.current = true;
        }}
        onEnd={() => {
          isDraggingRef.current = false;
        }}
      />
    </>
  );
}

export function ScrollytellingStageCanvas({
  stages,
  scrollStateRef,
  plateControlRefs,
  onPlateSideFlip,
  isVisible,
}: ScrollytellingStageCanvasProps) {
  return (
    <div className="pointer-events-auto h-full w-full touch-pan-y">
      <Canvas
        shadows="soft"
        dpr={[1, 2]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ position: [0.22, 0.58, 4.95], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        aria-label="Escenario 2.5D inmersivo por instrumento de Sonora Studio"
      >
        <ScrollytellingWorld
          stages={stages}
          scrollStateRef={scrollStateRef}
          plateControlRefs={plateControlRefs}
          onPlateSideFlip={onPlateSideFlip}
        />
      </Canvas>
    </div>
  );
}
