'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

interface BowlProps {
  visible: boolean;
}

export default function Bowl({ visible }: BowlProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  if (!visible) return null;

  return (
    <group position={[0, 0, 0]}>
      {/* Bowl body - using a sphere with top cut off */}
      <mesh
        ref={meshRef}
        position={[0, -0.5, 0]}
        castShadow
        receiveShadow
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        scale={hovered ? 1.05 : 1}
      >
        <sphereGeometry args={[1.5, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={hovered ? "#f0e6d2" : "#e8dcc0"}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Bowl rim */}
      <mesh position={[0, 0, 0]} castShadow>
        <torusGeometry args={[1.5, 0.08, 16, 32]} />
        <meshStandardMaterial
          color="#d4c4a8"
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
    </group>
  );
}
