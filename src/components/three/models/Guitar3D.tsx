"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

interface Guitar3DProps {
  accentColor: string;
}

const STRING_X = [-0.058, -0.035, -0.012, 0.012, 0.035, 0.058];
const FRET_Y = Array.from({ length: 14 }, (_, i) => 0.16 + i * 0.095);

export function Guitar3D({ accentColor }: Guitar3DProps) {
  const { bodyGeometry, pickguardGeometry } = useMemo(() => {
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(0, -1.08);
    bodyShape.bezierCurveTo(0.58, -1.08, 0.72, -0.62, 0.48, -0.25);
    bodyShape.bezierCurveTo(0.32, -0.02, 0.42, 0.18, 0.46, 0.34);
    bodyShape.bezierCurveTo(0.48, 0.48, 0.28, 0.44, 0.16, 0.22);
    bodyShape.lineTo(0.11, 0.15);
    bodyShape.lineTo(-0.11, 0.15);
    bodyShape.lineTo(-0.17, 0.32);
    bodyShape.bezierCurveTo(-0.28, 0.56, -0.5, 0.52, -0.48, 0.28);
    bodyShape.bezierCurveTo(-0.46, 0.06, -0.34, -0.04, -0.5, -0.28);
    bodyShape.bezierCurveTo(-0.74, -0.64, -0.58, -1.08, 0, -1.08);

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.15,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 24,
    });
    bodyGeo.translate(0, 0, -0.075);

    const pgShape = new THREE.Shape();
    pgShape.moveTo(0.05, -0.82);
    pgShape.bezierCurveTo(0.38, -0.8, 0.42, -0.45, 0.26, -0.18);
    pgShape.bezierCurveTo(0.18, -0.04, 0.24, 0.12, 0.14, 0.16);
    pgShape.lineTo(-0.12, 0.14);
    pgShape.bezierCurveTo(-0.28, -0.05, -0.34, -0.45, -0.22, -0.74);
    pgShape.bezierCurveTo(-0.14, -0.82, -0.04, -0.82, 0.05, -0.82);

    const pgGeo = new THREE.ExtrudeGeometry(pgShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
      curveSegments: 16,
    });

    return { bodyGeometry: bodyGeo, pickguardGeometry: pgGeo };
  }, []);

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
      pickguardGeometry.dispose();
    };
  }, [bodyGeometry, pickguardGeometry]);

  return (
    <group position={[0, -0.15, 0]} rotation={[0.12, 0, -0.18]}>
      {/* Cuerpo contorneado en 3D */}
      <mesh geometry={bodyGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={accentColor}
          roughness={0.28}
          metalness={0.22}
        />
      </mesh>

      {/* Golpeador */}
      <mesh geometry={pickguardGeometry} position={[0, 0, 0.105]} receiveShadow>
        <meshStandardMaterial color="#f8fafc" roughness={0.35} metalness={0.05} />
      </mesh>

      {/* 3 Pastillas single-coil con polos metálicos */}
      {[-0.22, -0.42, -0.62].map((yPos, idx) => (
        <group
          key={idx}
          position={[0, yPos, 0.13]}
          rotation={[0, 0, idx === 2 ? -0.12 : 0]}
        >
          <mesh>
            <boxGeometry args={[0.3, 0.065, 0.03]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} />
          </mesh>
          {[-0.1, -0.05, 0, 0.05, 0.1].map((px, pIdx) => (
            <mesh key={pIdx} position={[px, 0, 0.017]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.01, 10]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Puente cromado y palanca de trémolo */}
      <mesh position={[0, -0.82, 0.13]} castShadow>
        <boxGeometry args={[0.34, 0.11, 0.04]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.16} />
      </mesh>
      <mesh position={[0.19, -0.7, 0.17]} rotation={[0.3, 0, -0.25]}>
        <cylinderGeometry args={[0.009, 0.009, 0.34, 10]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Perillas de volumen/tono */}
      {[
        [0.24, -0.62],
        [0.28, -0.77],
      ].map(([kx, ky], idx) => (
        <mesh
          key={idx}
          position={[kx, ky, 0.14]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.036, 0.04, 0.045, 20]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* Mástil de arce */}
      <mesh position={[0, 0.84, 0.04]} castShadow>
        <boxGeometry args={[0.165, 1.45, 0.07]} />
        <meshStandardMaterial color="#b45309" roughness={0.45} metalness={0.08} />
      </mesh>

      {/* Diapasón oscuro */}
      <mesh position={[0, 0.84, 0.082]}>
        <boxGeometry args={[0.15, 1.43, 0.02]} />
        <meshStandardMaterial color="#18181b" roughness={0.55} />
      </mesh>

      {/* Trastes metálicos */}
      {FRET_Y.map((fy, idx) => (
        <mesh key={idx} position={[0, fy, 0.095]}>
          <boxGeometry args={[0.148, 0.01, 0.008]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}

      {/* 6 Cuerdas reales */}
      {STRING_X.map((sx, idx) => (
        <mesh key={idx} position={[sx * 0.92, 0.36, 0.118]}>
          <cylinderGeometry args={[0.004 + idx * 0.0005, 0.004 + idx * 0.0005, 2.38, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
        </mesh>
      ))}

      {/* Clavijero + 6 clavijas */}
      <mesh position={[0.025, 1.72, 0.03]} rotation={[0, 0, -0.05]} castShadow>
        <boxGeometry args={[0.24, 0.36, 0.06]} />
        <meshStandardMaterial color="#b45309" roughness={0.45} />
      </mesh>
      {[1.59, 1.65, 1.71, 1.77, 1.83, 1.89].map((py, idx) => (
        <mesh
          key={idx}
          position={[-0.12, py, 0.03]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.065, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
        </mesh>
      ))}
    </group>
  );
}
