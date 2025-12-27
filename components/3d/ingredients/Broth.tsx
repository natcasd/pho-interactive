'use client';

import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

interface BrothProps {
  visible: boolean;
}

export default function Broth({ visible }: BrothProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle wave effect for the broth surface
      meshRef.current.position.y = -0.45 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
    }
  });

  if (!visible) return null;

  return (
    <mesh ref={meshRef} position={[0, -0.45, 0]} receiveShadow>
      <cylinderGeometry args={[1.4, 1.4, 0.05, 32]} />
      <meshStandardMaterial
        color="#8B4513"
        opacity={0.7}
        transparent
        roughness={0.1}
        metalness={0.3}
      />
    </mesh>
  );
}
