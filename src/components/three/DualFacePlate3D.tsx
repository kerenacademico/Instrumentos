"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { SceneErrorBoundary } from "@/components/three/InstrumentModelMesh";

export type DualFaceMode = "auto" | "front" | "back";

export interface DualFaceControlState {
  mode: DualFaceMode;
  activeSide: "front" | "back";
  cycleElapsed: number;
}

interface DualFacePlate3DProps {
  frontUrl: string;
  backUrl?: string;
  accentHex?: string;
  maxSize?: number;
  plateControlRef: React.RefObject<DualFaceControlState>;
  onSideFlip?: (nextSide: "front" | "back") => void;
}

function computePlateDimensions(
  texture: THREE.Texture,
  maxSize: number
): [number, number] {
  const img = texture.image as { width?: number; height?: number } | undefined;
  const rawAspect =
    img?.width && img?.height ? img.width / img.height : 0.78;
  const aspect = Math.min(1.75, Math.max(0.62, rawAspect));

  if (aspect >= 1) {
    return [maxSize, maxSize / aspect];
  }
  return [maxSize * aspect, maxSize];
}

function PlateBody({
  frontTexture,
  backTexture,
  frontIsPng,
  backIsPng,
  accentHex,
  maxSize,
  plateControlRef,
  onSideFlip,
}: {
  frontTexture: THREE.Texture;
  backTexture: THREE.Texture | null;
  frontIsPng: boolean;
  backIsPng: boolean;
  accentHex: string;
  maxSize: number;
  plateControlRef: React.RefObject<DualFaceControlState>;
  onSideFlip?: (nextSide: "front" | "back") => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const frontMeshRef = useRef<THREE.Mesh>(null);
  const backMeshRef = useRef<THREE.Mesh>(null);
  const frontMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const backMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const clockRef = useRef(0);
  const yawRef = useRef(0);

  const [planeW, planeH] = useMemo(
    () => computePlateDimensions(frontTexture, maxSize),
    [frontTexture, maxSize]
  );

  // Configurar sRGB por separado en cada textura (nunca combinadas en una sola)
  useEffect(() => {
    if (frontMatRef.current?.map) {
      frontMatRef.current.map.colorSpace = THREE.SRGBColorSpace;
      frontMatRef.current.map.needsUpdate = true;
    }
    if (backMatRef.current?.map) {
      backMatRef.current.map.colorSpace = THREE.SRGBColorSpace;
      backMatRef.current.map.needsUpdate = true;
    }
  }, [frontTexture, backTexture]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "";
    };
  }, []);

  const handlePlateClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const ctrl = plateControlRef.current;
    if (!ctrl) return;

    const nextSide = ctrl.activeSide === "front" ? "back" : "front";
    ctrl.activeSide = nextSide;
    ctrl.cycleElapsed = 0;
    ctrl.mode = "auto";
    onSideFlip?.(nextSide);
  };

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const dt = Math.min(delta, 0.1);
    clockRef.current += dt;
    const t = clockRef.current;

    const ctrl = plateControlRef.current;
    if (ctrl) {
      if (ctrl.mode === "auto") {
        ctrl.cycleElapsed += dt;
        if (ctrl.cycleElapsed >= 4.2) {
          ctrl.cycleElapsed = 0;
          ctrl.activeSide = ctrl.activeSide === "front" ? "back" : "front";
        }
      } else {
        ctrl.activeSide = ctrl.mode;
        ctrl.cycleElapsed = 0;
      }
    }

    const activeSide = ctrl?.activeSide ?? "front";

    // Inclinación controlada (±17.2°) alrededor de 0° o 180° para evitar el canto fino en ±90°
    const sway = Math.sin(t * 0.9) * 0.3 + state.pointer.x * 0.07;
    const targetYaw = (activeSide === "front" ? 0 : Math.PI) + sway;

    yawRef.current = THREE.MathUtils.lerp(
      yawRef.current,
      targetYaw,
      1 - Math.exp(-10 * dt)
    );

    groupRef.current.rotation.y = yawRef.current;
    groupRef.current.rotation.x =
      Math.cos(t * 0.8) * 0.05 - state.pointer.y * 0.05;

    // Gating estricto por coseno: impide que ambas caras se vean encimadas al girar
    const cosYaw = Math.cos(yawRef.current);
    if (frontMeshRef.current) {
      frontMeshRef.current.visible = cosYaw >= -0.02;
    }
    if (backMeshRef.current) {
      backMeshRef.current.visible = cosYaw <= 0.02;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={handlePlateClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      {/* Núcleo sólido oscuro intermedio para separar físicamente ambas caras */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[planeW + 0.08, planeH + 0.08, 0.1]} />
        <meshStandardMaterial
          color="#0a0d16"
          roughness={0.28}
          metalness={0.55}
        />
      </mesh>

      {/* Bisel metálico con acento del escenario */}
      <mesh>
        <boxGeometry args={[planeW + 0.12, planeH + 0.12, 0.048]} />
        <meshStandardMaterial
          color={accentHex}
          roughness={0.22}
          metalness={0.85}
        />
      </mesh>

      {/* Cara frontal independiente (+Z) */}
      <mesh ref={frontMeshRef} position={[0, 0, 0.054]}>
        <planeGeometry args={[planeW, planeH]} />
        <meshStandardMaterial
          ref={frontMatRef}
          map={frontTexture}
          side={THREE.FrontSide}
          transparent={frontIsPng}
          alphaTest={frontIsPng ? 0.04 : 0}
          roughness={0.34}
          metalness={0.04}
        />
      </mesh>

      {/* Cara trasera independiente (-Z) */}
      <mesh
        ref={backMeshRef}
        position={[0, 0, -0.054]}
        rotation={[0, Math.PI, 0]}
        visible={false}
      >
        <planeGeometry args={[planeW, planeH]} />
        <meshStandardMaterial
          ref={backMatRef}
          map={backTexture ?? frontTexture}
          side={THREE.FrontSide}
          transparent={backTexture ? backIsPng : frontIsPng}
          alphaTest={
            (backTexture ? backIsPng : frontIsPng) ? 0.04 : 0
          }
          color={backTexture ? "#ffffff" : "#94a3b8"}
          roughness={0.34}
          metalness={0.04}
        />
      </mesh>
    </group>
  );
}

function DualTextureLoader({
  frontUrl,
  backUrl,
  accentHex = "#b45309",
  maxSize = 1.9,
  plateControlRef,
  onSideFlip,
}: DualFacePlate3DProps & { backUrl: string }) {
  const [frontTexture, backTexture] = useTexture([frontUrl, backUrl]);
  return (
    <PlateBody
      frontTexture={frontTexture}
      backTexture={backTexture}
      frontIsPng={frontUrl.toLowerCase().endsWith(".png")}
      backIsPng={backUrl.toLowerCase().endsWith(".png")}
      accentHex={accentHex}
      maxSize={maxSize}
      plateControlRef={plateControlRef}
      onSideFlip={onSideFlip}
    />
  );
}

function SingleTextureLoader({
  frontUrl,
  accentHex = "#b45309",
  maxSize = 1.9,
  plateControlRef,
  onSideFlip,
}: DualFacePlate3DProps) {
  const frontTexture = useTexture(frontUrl);
  return (
    <PlateBody
      frontTexture={frontTexture}
      backTexture={null}
      frontIsPng={frontUrl.toLowerCase().endsWith(".png")}
      backIsPng={false}
      accentHex={accentHex}
      maxSize={maxSize}
      plateControlRef={plateControlRef}
      onSideFlip={onSideFlip}
    />
  );
}

function DualFaceFallback() {
  return (
    <mesh>
      <boxGeometry args={[1.4, 1.8, 0.1]} />
      <meshStandardMaterial color="#111827" roughness={0.4} metalness={0.4} />
    </mesh>
  );
}

export function DualFacePlate3D(props: DualFacePlate3DProps) {
  return (
    <SceneErrorBoundary fallback={<DualFaceFallback />}>
      <Suspense fallback={<DualFaceFallback />}>
        {props.backUrl ? (
          <DualTextureLoader {...props} backUrl={props.backUrl} />
        ) : (
          <SingleTextureLoader {...props} />
        )}
      </Suspense>
    </SceneErrorBoundary>
  );
}
