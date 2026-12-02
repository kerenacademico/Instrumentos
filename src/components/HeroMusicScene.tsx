"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

const WAVE_BAR_COUNT = 24; // 12 izquierda + 12 derecha
const PARTICLE_COUNT = 90;
const ASSEMBLY_DURATION = 2.4;

const COLOR_CYAN = new THREE.Color("#22d3ee");
const COLOR_EMERALD = new THREE.Color("#34d399");
const COLOR_BLUE = new THREE.Color("#3b82f6");

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function sampleGradientColor(t: number, target: THREE.Color): THREE.Color {
  const clamped = Math.min(1, Math.max(0, t));
  if (clamped < 0.5) {
    return target.copy(COLOR_CYAN).lerp(COLOR_EMERALD, clamped * 2);
  }
  return target.copy(COLOR_EMERALD).lerp(COLOR_BLUE, (clamped - 0.5) * 2);
}

function MusicalEmblem() {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const wavesRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const assemblyClockRef = useRef(0);
  const idleClockRef = useRef(0);
  const scrollProgressRef = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Curva 3D de la clave de sol central + geometría tubular con gradiente de vértices
  const { clefCurve, clefGeometry, clefTotalIndices } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2, -1.04, 0.02),
      new THREE.Vector3(-0.07, -1.18, 0.02),
      new THREE.Vector3(0.09, -1.02, 0.03),
      new THREE.Vector3(0.04, -0.35, 0.04),
      new THREE.Vector3(-0.03, 0.38, 0.04),
      new THREE.Vector3(-0.05, 0.96, 0.02),
      new THREE.Vector3(0.13, 1.24, 0.0),
      new THREE.Vector3(0.33, 1.02, -0.02),
      new THREE.Vector3(0.13, 0.62, 0.0),
      new THREE.Vector3(-0.27, 0.16, 0.03),
      new THREE.Vector3(-0.45, -0.28, 0.05),
      new THREE.Vector3(-0.2, -0.64, 0.04),
      new THREE.Vector3(0.22, -0.6, 0.03),
      new THREE.Vector3(0.41, -0.24, 0.02),
      new THREE.Vector3(0.23, 0.06, 0.04),
      new THREE.Vector3(-0.08, 0.01, 0.05),
      new THREE.Vector3(-0.14, -0.22, 0.05),
      new THREE.Vector3(0.04, -0.31, 0.04),
    ]);

    const geometry = new THREE.TubeGeometry(curve, 140, 0.046, 12, false);
    const posAttr = geometry.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const tempColor = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      const t = (y + 1.2) / 2.45;
      sampleGradientColor(t, tempColor);
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const totalIndices = geometry.index ? geometry.index.count : posAttr.count;
    geometry.setDrawRange(0, 0);

    return {
      clefCurve: curve,
      clefGeometry: geometry,
      clefTotalIndices: totalIndices,
    };
  }, []);

  // Configuración determinista de las 24 barras de ondas sonoras simétricas
  const waveBars = useMemo(() => {
    const half = WAVE_BAR_COUNT / 2;
    return Array.from({ length: WAVE_BAR_COUNT }, (_, i) => {
      const side = i < half ? -1 : 1;
      const idxOnSide = i < half ? i : i - half;
      const x = side * (2.15 + idxOnSide * 0.145);
      const norm = idxOnSide / (half - 1);
      const baseHeight = 0.28 + Math.sin(norm * Math.PI) * 0.85;
      return {
        x,
        baseHeight,
        phase: idxOnSide * 0.52,
        stagger: norm * 0.35,
        gradientT: norm,
      };
    });
  }, []);

  // Configuración determinista de las 90 partículas convergentes
  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const u = i / PARTICLE_COUNT;
      const scatterAngle = i * 2.39996; // ángulo áureo
      const scatterRadius = 3.2 + (i % 5) * 0.45;
      const startPos = new THREE.Vector3(
        Math.cos(scatterAngle) * scatterRadius,
        Math.sin(i * 1.37) * 2.4,
        Math.sin(scatterAngle) * scatterRadius * 0.65
      );

      let targetPos: THREE.Vector3;
      if (i < 54) {
        targetPos = clefCurve.getPointAt((i / 54) % 1);
      } else {
        const ringIdx = i - 54;
        const ringAngle = (ringIdx / 36) * Math.PI * 2;
        const ringRadius = 1.28 + (ringIdx % 3) * 0.28;
        targetPos = new THREE.Vector3(
          Math.cos(ringAngle) * ringRadius,
          Math.sin(ringAngle) * ringRadius,
          0
        );
      }

      return {
        startPos,
        targetPos,
        stagger: u * 0.42,
        orbitSpeed: 0.35 + (i % 4) * 0.15,
        scale: 0.022 + (i % 3) * 0.008,
        gradientT: u,
      };
    });
  }, [clefCurve]);

  // Inicializar colores por instancia y limpiar recursos al desmontar
  useEffect(() => {
    const tempColor = new THREE.Color();

    if (wavesRef.current) {
      for (let i = 0; i < WAVE_BAR_COUNT; i++) {
        sampleGradientColor(waveBars[i].gradientT, tempColor);
        wavesRef.current.setColorAt(i, tempColor);
      }
      if (wavesRef.current.instanceColor) {
        wavesRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (particlesRef.current) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        sampleGradientColor(particles[i].gradientT, tempColor);
        particlesRef.current.setColorAt(i, tempColor);
      }
      if (particlesRef.current.instanceColor) {
        particlesRef.current.instanceColor.needsUpdate = true;
      }
    }

    const handleScroll = () => {
      const threshold = Math.max(1, window.innerHeight * 0.75);
      scrollProgressRef.current = Math.min(
        1,
        Math.max(0, window.scrollY / threshold)
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clefGeometry.dispose();
    };
  }, [clefGeometry, particles, waveBars]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    assemblyClockRef.current = Math.min(
      ASSEMBLY_DURATION,
      assemblyClockRef.current + dt
    );
    idleClockRef.current += dt;

    const rawProgress = assemblyClockRef.current / ASSEMBLY_DURATION;
    const eased = easeOutCubic(rawProgress);
    const t = idleClockRef.current;

    // 1. Trazado progresivo de la clave de sol central
    const drawCount = Math.floor(clefTotalIndices * eased);
    clefGeometry.setDrawRange(0, drawCount);

    // 2. Revelado y giro sutil de los anillos concéntricos
    const ringRefs = [ring1Ref.current, ring2Ref.current, ring3Ref.current];
    ringRefs.forEach((ring, idx) => {
      if (!ring) return;
      const delay = idx * 0.12;
      const local = Math.min(1, Math.max(0, (rawProgress - delay) / (1 - delay)));
      const s = Math.max(0.001, easeOutCubic(local));
      ring.scale.set(s, s, s);
      ring.rotation.z += dt * (idx % 2 === 0 ? 0.16 : -0.12);
    });

    // 3. Ondas de frecuencia simétricas laterales (ensamble + pulso continuo)
    if (wavesRef.current) {
      for (let i = 0; i < WAVE_BAR_COUNT; i++) {
        const bar = waveBars[i];
        const local = Math.min(
          1,
          Math.max(0, (rawProgress - bar.stagger) / (1 - bar.stagger))
        );
        const reveal = easeOutCubic(local);
        const pulse =
          1 + Math.sin(t * 3.1 - bar.phase) * 0.28 * reveal;
        const height = Math.max(0.001, bar.baseHeight * reveal * pulse);

        dummy.position.set(bar.x, 0, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, height, 1);
        dummy.updateMatrix();
        wavesRef.current.setMatrixAt(i, dummy.matrix);
      }
      wavesRef.current.instanceMatrix.needsUpdate = true;
    }

    // 4. Partículas luminosas convergentes + órbita sutil en reposo
    if (particlesRef.current) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        const local = Math.min(
          1,
          Math.max(0, (rawProgress - p.stagger) / (1 - p.stagger))
        );
        const conv = easeOutCubic(local);

        const px = THREE.MathUtils.lerp(p.startPos.x, p.targetPos.x, conv);
        const py = THREE.MathUtils.lerp(p.startPos.y, p.targetPos.y, conv);
        const pz = THREE.MathUtils.lerp(p.startPos.z, p.targetPos.z, conv);

        const shimmer =
          conv > 0.95 ? Math.sin(t * p.orbitSpeed + i) * 0.05 : 0;

        dummy.position.set(px + shimmer, py + shimmer * 0.7, pz);
        dummy.rotation.set(t * 0.5, t * 0.3, 0);
        const s = p.scale * (0.4 + 0.6 * conv);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        particlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }

    // 5. Reacción sutil al cursor y desplazamiento suave al hacer scroll
    if (rootRef.current) {
      const scrollP = scrollProgressRef.current;
      const targetRotY = state.pointer.x * 0.28;
      const targetRotX = -state.pointer.y * 0.18 + scrollP * 0.22;
      const targetPosY = Math.sin(t * 1.2) * 0.04 + scrollP * 0.85;
      const lerpAlpha = Math.min(1, dt * 4.5);

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        lerpAlpha
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        lerpAlpha
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetPosY,
        lerpAlpha
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Clave de sol central en degradado cian/esmeralda/azul */}
      <mesh geometry={clefGeometry}>
        <meshStandardMaterial
          vertexColors
          emissive="#22d3ee"
          emissiveIntensity={0.75}
          roughness={0.2}
          metalness={0.35}
        />
      </mesh>

      {/* Anillos circulares concéntricos */}
      <mesh ref={ring1Ref} scale={0.001}>
        <torusGeometry args={[1.28, 0.022, 16, 72]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref} scale={0.001}>
        <torusGeometry args={[1.56, 0.018, 16, 80]} />
        <meshStandardMaterial
          color="#34d399"
          emissive="#34d399"
          emissiveIntensity={1.05}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring3Ref} scale={0.001}>
        <torusGeometry args={[1.84, 0.014, 16, 88]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.0}
          roughness={0.2}
        />
      </mesh>

      {/* Ondas de frecuencia sonoras simétricas */}
      <instancedMesh
        ref={wavesRef}
        args={[undefined, undefined, WAVE_BAR_COUNT]}
      >
        <boxGeometry args={[0.065, 1, 0.065]} />
        <meshStandardMaterial
          emissive="#22d3ee"
          emissiveIntensity={0.85}
          roughness={0.25}
          metalness={0.3}
        />
      </instancedMesh>

      {/* Partículas luminosas convergentes */}
      <instancedMesh
        ref={particlesRef}
        args={[undefined, undefined, PARTICLE_COUNT]}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          emissive="#34d399"
          emissiveIntensity={1.4}
          roughness={0.15}
        />
      </instancedMesh>
    </group>
  );
}

export function HeroMusicScene({ isVisible = true }: { isVisible?: boolean }) {
  return (
    <div className="relative h-[340px] w-full max-w-4xl sm:h-[430px]">
      <Canvas
        dpr={[1, 2]}
        frameloop={isVisible ? "always" : "never"}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 5.6], fov: 44 }}
        aria-label="Emblema musical 3D animado de Sonora Studio"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 5]} intensity={1.3} color="#e0f2fe" />
        <directionalLight position={[-4, -3, 3]} intensity={0.8} color="#34d399" />

        <MusicalEmblem />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}
