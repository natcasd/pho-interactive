'use client';

import { useRef, useState } from 'react';
import { Group } from 'three';
import { useSpring, animated } from '@react-spring/three';

interface BeefProps {
  visible: boolean;
}

export default function Beef({ visible }: BeefProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const { scale } = useSpring({
    scale: visible ? 1 : 0,
    config: { tension: 180, friction: 25 },
  });

  if (!visible) return null;

  // Create multiple beef slices
  const beefSlices = Array.from({ length: 5 }, (_, i) => {
    const offset = (i - 2) * 0.15;
    return (
      <mesh
        key={i}
        position={[offset, 0.1 + i * 0.05, offset * 0.5]}
        rotation={[-Math.PI / 2 + Math.random() * 0.3, 0, Math.random() * Math.PI]}
        castShadow
      >
        <cylinderGeometry args={[0.35, 0.35, 0.02, 32]} />
        <meshStandardMaterial
          color="#8B0000"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
    );
  });

  return (
    <animated.group
      ref={groupRef}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {beefSlices}
    </animated.group>
  );
}
