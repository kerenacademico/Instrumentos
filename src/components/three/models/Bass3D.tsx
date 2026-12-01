"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

interface Bass3DProps {
  accentColor: string;
}

const BASS_STRINGS_X = [-0.042, -0.014, 0.014, 0.042];
const BASS_FRETS_Y = Array.from({ length: 14 }, (_, i) => 0.16 + i * 0.11);

export function Bass3D({ accentColor }: Bass3DProps) {
  const { bodyGeometry, pickguardGeometry } = useMemo(() => {
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(0, -1.16);
    bodyShape.bezierCurveTo(0.54, -1.12, 0.68, -0.68, 0.44, -0.26);
    bodyShape.bezierCurveTo(0.28, -0.04, 0.36, 0.16, 0.42, 0.32);
    bodyShape.bezierCurveTo(0.44, 0.46, 0.24, 0.42, 0.14, 0.2);
    bodyShape.lineTo(0.09, 0.14);
    bodyShape.lineTo(-0.09, 0.14);
    bodyShape.lineTo(-0.16, 0.36);
    bodyShape.bezierCurveTo(-0.28, 0.64, -0.48, 0.6, -0.46, 0.34);
    bodyShape.bezierCurveTo(-0.44, 0.08, -0.32, -0.05, -0.5, -0.32);
    bodyShape.bezierCurveTo(-0.74, -0.72, -0.52, -1.2, 0, -1.16);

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
    pgShape.moveTo(0.04, -0.68);
    pgShape.bezierCurveTo(0.32, -0.62, 0.34, -0.3, 0.2, -0.08);
    pgShape.lineTo(0.11, 0.14);
    pgShape.lineTo(-0.1, 0.14);
    pgShape.bezierCurveTo(-0.24, -0.08, -0.28, -0.42, -0.18, -0.66);
    pgShape.closePath();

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
    <group position={[0, -0.22, 0]} rotation={[0.1, 0, -0.16]}>
      {/* Cuerpo offset contorneado */}
      <mesh geometry={bodyGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={accentColor}
          roughness={0.25}
          metalness={0.3}
        />
      </mesh>

      {/* Golpeador oscuro */}
      <mesh geometry={pickguardGeometry} position={[0, 0, 0.105]}>
        <meshStandardMaterial color="#09090b" roughness={0.4} metalness={0.15} />
      </mesh>

      {/* 2 Pastillas Jazz Bass */}
      {[-0.28, -0.62].map((yPos, idx) => (
        <group key={idx} position={[0, yPos, 0.128]}>
          <mesh>
            <boxGeometry args={[0.32, 0.085, 0.032]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} />
          </mesh>
          {[-0.09, -0.03, 0.03, 0.09].map((px, pIdx) => (
            <mesh key={pIdx} position={[px, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.013, 0.013, 0.01, 10]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Placa de control cromada + 3 perillas */}
      <mesh position={[0.25, -0.78, 0.115]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.11, 0.42, 0.018]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.15} />
      </mesh>
      {[
        [0.19, -0.66],
        [0.25, -0.78],
        [0.31, -0.9],
      ].map(([kx, ky], idx) => (
        <mesh key={idx} position={[kx, ky, 0.145]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.036, 0.045, 20]} />
          <meshStandardMaterial color="#18181b" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}

      {/* Puente macizo */}
      <mesh position={[0, -0.9, 0.13]} castShadow>
        <boxGeometry args={[0.32, 0.13, 0.045]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.16} />
      </mesh>

      {/* Mástil largo de bajo */}
      <mesh position={[0, 0.96, 0.04]} castShadow>
        <boxGeometry args={[0.14, 1.72, 0.07]} />
        <meshStandardMaterial color="#92400e" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.96, 0.082]}>
        <boxGeometry args={[0.125, 1.7, 0.02]} />
        <meshStandardMaterial color="#18181b" roughness={0.55} />
      </mesh>

      {/* Trastes */}
      {BASS_FRETS_Y.map((fy, idx) => (
        <mesh key={idx} position={[0, fy, 0.095]}>
          <boxGeometry args={[0.122, 0.01, 0.008]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
        </mesh>
      ))}

      {/* 4 Cuerdas de bajo */}
      {BASS_STRINGS_X.map((sx, idx) => (
        <mesh key={idx} position={[sx, 0.45, 0.118]}>
          <cylinderGeometry args={[0.0065 + idx * 0.001, 0.0065 + idx * 0.001, 2.7, 8]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} />
        </mesh>
      ))}

      {/* Clavijero + 4 clavijas grandes */}
      <mesh position={[0.03, 1.98, 0.03]} rotation={[0, 0, -0.05]}>
        <boxGeometry args={[0.24, 0.4, 0.06]} />
        <meshStandardMaterial color="#92400e" roughness={0.45} />
      </mesh>
      {[1.85, 1.94, 2.03, 2.12].map((py, idx) => (
        <mesh key={idx} position={[-0.12, py, 0.03]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.026, 0.026, 0.085, 14]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
        </mesh>
      ))}
    </group>
  );
}
