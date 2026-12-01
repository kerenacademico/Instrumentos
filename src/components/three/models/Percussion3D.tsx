"use client";

interface Percussion3DProps {
  accentColor: string;
}

const LUG_ANGLES = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

export function Percussion3D({ accentColor }: Percussion3DProps) {
  return (
    <group position={[0, -0.58, 0]}>
      {/* Bombo central */}
      <group position={[0, 0.56, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.62, 0.62, 0.56, 36]} />
          <meshStandardMaterial
            color={accentColor}
            roughness={0.28}
            metalness={0.25}
          />
        </mesh>
        {/* Aros frontal y trasero */}
        {[0.28, -0.28].map((zPos, idx) => (
          <mesh key={idx} position={[0, 0, zPos]}>
            <torusGeometry args={[0.625, 0.025, 12, 36]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.18} />
          </mesh>
        ))}
        {/* Parche frontal */}
        <mesh position={[0, 0, 0.285]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.59, 0.59, 0.015, 36]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.45} />
        </mesh>
        {/* Tensores cromados */}
        {LUG_ANGLES.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.63, Math.sin(angle) * 0.63, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.016, 0.016, 0.56, 8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.16} />
          </mesh>
        ))}
        {/* Patas del bombo */}
        {[-0.55, 0.55].map((xPos, idx) => (
          <mesh
            key={idx}
            position={[xPos, -0.35, 0.15]}
            rotation={[0.25, 0, xPos < 0 ? 0.35 : -0.35]}
          >
            <cylinderGeometry args={[0.018, 0.015, 0.55, 10]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Toms aéreos + soporte central */}
      <mesh position={[0, 1.18, -0.06]}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 12]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[-0.36, 1.32, -0.02]} rotation={[0.38, 0, 0.18]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.26, 28]} />
        <meshStandardMaterial color={accentColor} roughness={0.28} metalness={0.25} />
      </mesh>
      <mesh position={[0.36, 1.32, -0.02]} rotation={[0.38, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.28, 28]} />
        <meshStandardMaterial color={accentColor} roughness={0.28} metalness={0.25} />
      </mesh>

      {/* Tom de piso con patas */}
      <group position={[0.92, 0.58, 0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.48, 28]} />
          <meshStandardMaterial color={accentColor} roughness={0.28} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.245, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.015, 28]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </mesh>
        {[0, 2.1, 4.2].map((a, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(a) * 0.36, -0.28, Math.sin(a) * 0.36]}
          >
            <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* Caja metálica + atril */}
      <group position={[-0.84, 0.78, 0.24]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.18, 28]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.86} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.095, 0]}>
          <cylinderGeometry args={[0.265, 0.265, 0.012, 28]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.02, 0.025, 0.72, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Platillo Crash izquierdo */}
      <group position={[-0.96, 1.56, -0.2]}>
        <mesh position={[0, -0.78, 0]}>
          <cylinderGeometry args={[0.018, 0.022, 1.56, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh rotation={[0.2, 0, -0.16]} castShadow>
          <cylinderGeometry args={[0.46, 0.48, 0.016, 36]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>

      {/* Platillo Ride derecho */}
      <group position={[1.06, 1.64, -0.22]}>
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[0.018, 0.022, 1.64, 12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh rotation={[0.22, 0, 0.18]} castShadow>
          <cylinderGeometry args={[0.52, 0.54, 0.018, 36]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}
