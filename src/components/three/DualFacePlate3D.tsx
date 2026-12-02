"use client";

import React, {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { SceneErrorBoundary } from "@/components/three/InstrumentModelMesh";
import { InstrumentCategory } from "@/types/instrument";

export type DualFaceMode = "auto" | "front" | "back";

export interface DualFaceControlState {
  mode: DualFaceMode;
  activeSide: "front" | "back";
  cycleElapsed: number;
}

interface DualFacePlate3DProps {
  frontUrl: string;
  backUrl?: string;
  hasPhotoAsset?: boolean;
  instrumentName?: string;
  brand?: string;
  category?: InstrumentCategory;
  highlight?: string;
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
  const aspect = Math.min(1.72, Math.max(0.64, rawAspect));

  if (aspect >= 1) {
    return [maxSize, maxSize / aspect];
  }
  return [maxSize * aspect, maxSize];
}

// Máscara alfa determinista con esquinas redondeadas y difuminado perimetral suave
// para evitar que fotos .jpg rectangulares se vean como recortes claros pegados.
function createSoftEdgeAlphaMap(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);

  // Degradado suave hacia los bordes mediante capas concéntricas redondeadas
  const steps = 14;
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    const pad = 2 + (1 - t) * 16;
    const radius = 26 - t * 6;
    const lum = Math.round(t * 255);
    ctx.fillStyle = `rgb(${lum},${lum},${lum})`;

    const w = size - pad * 2;
    const h = size - pad * 2;
    ctx.beginPath();
    ctx.roundRect(pad, pad, w, h, radius);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function drawInstrumentSilhouette(
  ctx: CanvasRenderingContext2D,
  category: InstrumentCategory,
  accent: string
) {
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.fillStyle = `${accent}24`;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (category === "vientos") {
    // Silueta estilizada de trompeta
    ctx.beginPath();
    ctx.moveTo(135, 310);
    ctx.lineTo(310, 310);
    ctx.quadraticCurveTo(370, 310, 415, 255);
    ctx.lineTo(415, 365);
    ctx.quadraticCurveTo(370, 310, 310, 310);
    ctx.moveTo(190, 290);
    ctx.rect(225, 260, 56, 75);
    ctx.moveTo(135, 298);
    ctx.lineTo(135, 322);
    ctx.stroke();
    ctx.fill();
  } else if (category === "cuerdas") {
    // Silueta estilizada de violín
    ctx.beginPath();
    ctx.ellipse(256, 360, 82, 95, 0, 0, Math.PI * 2);
    ctx.ellipse(256, 235, 62, 72, 0, 0, Math.PI * 2);
    ctx.moveTo(256, 162);
    ctx.lineTo(256, 72);
    ctx.moveTo(175, 420);
    ctx.lineTo(355, 195);
    ctx.stroke();
    ctx.fill();
  } else if (category === "percusion") {
    // Silueta estilizada de batería / pads
    ctx.beginPath();
    ctx.arc(256, 330, 86, 0, Math.PI * 2);
    ctx.moveTo(188, 220);
    ctx.ellipse(165, 210, 52, 22, -0.15, 0, Math.PI * 2);
    ctx.moveTo(395, 210);
    ctx.ellipse(347, 210, 52, 22, 0.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fill();
  } else {
    // Silueta estilizada de guitarra / bajo
    ctx.beginPath();
    ctx.ellipse(256, 370, 86, 98, 0, 0, Math.PI * 2);
    ctx.moveTo(256, 272);
    ctx.lineTo(256, 108);
    ctx.rect(240, 82, 32, 42);
    ctx.stroke();
    ctx.fill();
  }
  ctx.restore();
}

function createProceduralCardTextures(
  name: string,
  brand: string,
  category: InstrumentCategory,
  highlight: string,
  accent: string
): [THREE.CanvasTexture, THREE.CanvasTexture] | null {
  if (typeof document === "undefined") return null;

  const makeFace = (side: "front" | "back") => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 660;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 660);
      grad.addColorStop(0, "#0b1120");
      grad.addColorStop(0.55, "#0f172a");
      grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 660);

      // Resplandor ambiental del instrumento
      const radial = ctx.createRadialGradient(256, 300, 20, 256, 300, 250);
      radial.addColorStop(0, `${accent}44`);
      radial.addColorStop(1, "rgba(2,6,23,0)");
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, 512, 660);

      ctx.fillStyle = accent;
      ctx.font = "600 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(brand.toUpperCase(), 256, 76);

      if (side === "front") {
        drawInstrumentSilhouette(ctx, category, accent);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 28px sans-serif";
        ctx.fillText(name.slice(0, 28), 256, 540);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "500 18px sans-serif";
        ctx.fillText("SONORA STUDIO · VISTA FRONTAL", 256, 586);
      } else {
        ctx.strokeStyle = `${accent}66`;
        ctx.lineWidth = 2;
        ctx.strokeRect(56, 130, 400, 340);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 26px sans-serif";
        ctx.fillText("ESPECIFICACIÓN DE ESTUDIO", 256, 210);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "500 20px sans-serif";
        ctx.fillText(highlight.slice(0, 36), 256, 290);
        ctx.fillStyle = accent;
        ctx.font = "600 18px sans-serif";
        ctx.fillText("CLIC PARA VOLTEAR", 256, 385);
        ctx.fillStyle = "#94a3b8";
        ctx.font = "500 18px sans-serif";
        ctx.fillText("SONORA STUDIO · VISTA TRASERA", 256, 586);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  };

  return [makeFace("front"), makeFace("back")];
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
  const frontMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const backMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const clockRef = useRef(0);
  const yawRef = useRef(0);

  const [planeW, planeH] = useMemo(
    () => computePlateDimensions(frontTexture, maxSize),
    [frontTexture, maxSize]
  );

  const softEdgeAlphaMap = useMemo(() => createSoftEdgeAlphaMap(), []);
  const rimEdgesGeo = useMemo(
    () =>
      new THREE.EdgesGeometry(
        new THREE.BoxGeometry(planeW + 0.14, planeH + 0.14, 0.026)
      ),
    [planeW, planeH]
  );

  useLayoutEffect(() => {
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
      softEdgeAlphaMap?.dispose();
      rimEdgesGeo.dispose();
      document.body.style.cursor = "";
    };
  }, [softEdgeAlphaMap, rimEdgesGeo]);

  const handlePlateClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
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

    // Gating estricto por coseno: impide que ambas caras se vean encimadas al voltear
    const cosYaw = Math.cos(yawRef.current);
    if (frontMeshRef.current) {
      frontMeshRef.current.visible = cosYaw >= -0.02;
    }
    if (backMeshRef.current) {
      backMeshRef.current.visible = cosYaw <= 0.02;
    }
  });

  const useSoftAlphaFront = !frontIsPng && Boolean(softEdgeAlphaMap);
  const useSoftAlphaBack = !(backTexture ? backIsPng : frontIsPng) && Boolean(softEdgeAlphaMap);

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
      {/* Placa base de vidrio ahumado translúcido con profundidad sutil */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[planeW + 0.14, planeH + 0.14, 0.026]} />
        <meshPhysicalMaterial
          color="#080d1a"
          transparent
          opacity={0.38}
          roughness={0.18}
          metalness={0.28}
          clearcoat={0.85}
          clearcoatRoughness={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Iluminación perimetral fina tintada al color del escenario */}
      <lineSegments geometry={rimEdgesGeo}>
        <lineBasicMaterial
          color={accentHex}
          transparent
          opacity={0.48}
        />
      </lineSegments>

      {/* Cara frontal (+Z) con bordes suavizados o silueta limpia */}
      <mesh ref={frontMeshRef} position={[0, 0, 0.02]}>
        <planeGeometry args={[planeW, planeH]} />
        <meshBasicMaterial
          ref={frontMatRef}
          map={frontTexture}
          alphaMap={useSoftAlphaFront ? softEdgeAlphaMap : null}
          color="#ffffff"
          side={THREE.FrontSide}
          transparent
          alphaTest={frontIsPng ? 0.05 : 0.01}
          toneMapped={false}
          fog={false}
        />
      </mesh>

      {/* Cara trasera (-Z) con bordes suavizados o silueta limpia */}
      <mesh
        ref={backMeshRef}
        position={[0, 0, -0.02]}
        rotation={[0, Math.PI, 0]}
        visible={false}
      >
        <planeGeometry args={[planeW, planeH]} />
        <meshBasicMaterial
          ref={backMatRef}
          map={backTexture ?? frontTexture}
          alphaMap={useSoftAlphaBack ? softEdgeAlphaMap : null}
          side={THREE.FrontSide}
          transparent
          alphaTest={(backTexture ? backIsPng : frontIsPng) ? 0.05 : 0.01}
          color="#ffffff"
          toneMapped={false}
          fog={false}
        />
      </mesh>
    </group>
  );
}

function DualTextureLoader(props: DualFacePlate3DProps & { backUrl: string }) {
  const [frontTexture, backTexture] = useTexture([props.frontUrl, props.backUrl]);
  return (
    <PlateBody
      frontTexture={frontTexture}
      backTexture={backTexture}
      frontIsPng={props.frontUrl.toLowerCase().endsWith(".png")}
      backIsPng={props.backUrl.toLowerCase().endsWith(".png")}
      accentHex={props.accentHex ?? "#22d3ee"}
      maxSize={props.maxSize ?? 2.24}
      plateControlRef={props.plateControlRef}
      onSideFlip={props.onSideFlip}
    />
  );
}

function SingleTextureLoader(props: DualFacePlate3DProps) {
  const frontTexture = useTexture(props.frontUrl);
  return (
    <PlateBody
      frontTexture={frontTexture}
      backTexture={null}
      frontIsPng={props.frontUrl.toLowerCase().endsWith(".png")}
      backIsPng={false}
      accentHex={props.accentHex ?? "#22d3ee"}
      maxSize={props.maxSize ?? 2.24}
      plateControlRef={props.plateControlRef}
      onSideFlip={props.onSideFlip}
    />
  );
}

function ProceduralInstrumentCard(props: DualFacePlate3DProps) {
  const textures = useMemo(
    () =>
      createProceduralCardTextures(
        props.instrumentName ?? "Instrumento",
        props.brand ?? "Sonora Studio",
        props.category ?? "guitarras",
        props.highlight ?? "Acabado profesional de estudio",
        props.accentHex ?? "#f59e0b"
      ),
    [
      props.instrumentName,
      props.brand,
      props.category,
      props.highlight,
      props.accentHex,
    ]
  );

  useEffect(() => {
    return () => {
      textures?.[0].dispose();
      textures?.[1].dispose();
    };
  }, [textures]);

  if (!textures) {
    return <DualFaceFallback />;
  }

  return (
    <PlateBody
      frontTexture={textures[0]}
      backTexture={textures[1]}
      frontIsPng={false}
      backIsPng={false}
      accentHex={props.accentHex ?? "#f59e0b"}
      maxSize={props.maxSize ?? 2.24}
      plateControlRef={props.plateControlRef}
      onSideFlip={props.onSideFlip}
    />
  );
}

function DualFaceFallback() {
  return (
    <mesh>
      <planeGeometry args={[1.4, 1.8]} />
      <meshStandardMaterial
        color="#1e293b"
        transparent
        opacity={0.35}
        roughness={0.4}
      />
    </mesh>
  );
}

export function DualFacePlate3D(props: DualFacePlate3DProps) {
  const hasPhoto = props.hasPhotoAsset !== false;

  if (!hasPhoto) {
    return <ProceduralInstrumentCard {...props} />;
  }

  return (
    <SceneErrorBoundary fallback={<ProceduralInstrumentCard {...props} />}>
      <Suspense fallback={<DualFaceFallback />}>
        {props.backUrl ? (
          <DualTextureLoader
            key={`${props.frontUrl}:${props.backUrl}`}
            {...props}
            backUrl={props.backUrl}
          />
        ) : (
          <SingleTextureLoader key={props.frontUrl} {...props} />
        )}
      </Suspense>
    </SceneErrorBoundary>
  );
}
