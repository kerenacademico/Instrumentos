"use client";

import { RoundedBox } from "@react-three/drei";

interface Keyboard3DProps {
  accentColor: string;
}

const WHITE_KEYS = Array.from({ length: 18 }, (_, i) => i);
const BLACK_KEY_OFFSETS = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15];

export function Keyboard3D({ accentColor }: Keyboard3DProps) {
  return (
    <group position={[0, -0.05, 0]} rotation={[0.42, 0, 0]}>
      {/* Chasis principal de aluminio oscuro */}
      <RoundedBox
        args={[2.75, 0.22, 1.08]}
        radius={0.04}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.78}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Laterales en madera / color de acento */}
      <RoundedBox
        args={[0.1, 0.27, 1.12]}
        radius={0.025}
        smoothness={3}
        position={[-1.4, 0.02, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={accentColor}
          roughness={0.38}
          metalness={0.2}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.1, 0.27, 1.12]}
        radius={0.025}
        smoothness={3}
        position={[1.4, 0.02, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={accentColor}
          roughness={0.38}
          metalness={0.2}
        />
      </RoundedBox>

      {/* Panel de controles superior */}
      <mesh position={[0, 0.125, -0.28]}>
        <boxGeometry args={[2.56, 0.04, 0.36]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Pantalla OLED central */}
      <mesh position={[0, 0.15, -0.28]}>
        <boxGeometry args={[0.42, 0.015, 0.16]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Perillas rotatorias ordenadas */}
      {[-0.92, -0.72, -0.52, 0.52, 0.72, 0.92].map((kx, idx) => (
        <mesh key={idx} position={[kx, 0.175, -0.28]}>
          <cylinderGeometry args={[0.036, 0.04, 0.06, 20]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#e2e8f0" : accentColor}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>
      ))}

      {/* Ruedas Pitch / Modulación */}
      {[-1.22, -1.12].map((wx, idx) => (
        <mesh key={idx} position={[wx, 0.14, 0.18]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.075, 0.075, 0.045, 24]} />
          <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
        </mesh>
      ))}

      {/* Teclas blancas individuales en 3D */}
      {WHITE_KEYS.map((idx) => {
        const x = -0.98 + idx * 0.126;
        return (
          <RoundedBox
            key={`w-${idx}`}
            args={[0.112, 0.07, 0.52]}
            radius={0.012}
            smoothness={2}
            position={[x, 0.12, 0.23]}
            castShadow
          >
            <meshStandardMaterial color="#f8fafc" roughness={0.22} metalness={0.05} />
          </RoundedBox>
        );
      })}

      {/* Teclas negras elevadas */}
      {BLACK_KEY_OFFSETS.map((idx) => {
        const x = -0.917 + idx * 0.126;
        return (
          <RoundedBox
            key={`b-${idx}`}
            args={[0.068, 0.075, 0.31]}
            radius={0.01}
            smoothness={2}
            position={[x, 0.162, 0.125]}
            castShadow
          >
            <meshStandardMaterial color="#09090b" roughness={0.28} metalness={0.15} />
          </RoundedBox>
        );
      })}
    </group>
  );
}
