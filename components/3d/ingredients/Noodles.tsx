'use client';

import { useRef, useState } from 'react';
import { Group } from 'three';
import { useSpring, animated } from '@react-spring/three';

interface NoodlesProps {
  visible: boolean;
}

export default function Noodles({ visible }: NoodlesProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const { scale } = useSpring({
    scale: visible ? 1 : 0,
    config: { tension: 200, friction: 20 },
  });

  if (!visible) return null;

  // Create multiple noodle strands
  const noodleStrands = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const radius = 0.5;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    return (
      <mesh
        key={i}
        position={[x, -0.3, z]}
        rotation={[Math.random() * 0.3, angle, Math.random() * 0.2]}
        castShadow
      >
        <torusGeometry args={[0.3, 0.05, 8, 16]} />
        <meshStandardMaterial
          color="#fffef0"
          roughness={0.6}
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
      {noodleStrands}
      {/* Central noodle mass */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? "#ffffff" : "#fffef0"}
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>
    </animated.group>
  );
}
