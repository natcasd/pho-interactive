'use client';

import { useRef, useState } from 'react';
import { Group } from 'three';
import { useSpring, animated } from '@react-spring/three';
import { useFrame } from '@react-three/fiber';

interface HerbsProps {
  visible: boolean;
}

export default function Herbs({ visible }: HerbsProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const { scale } = useSpring({
    scale: visible ? 1 : 0,
    config: { tension: 150, friction: 30 },
  });

  useFrame((state) => {
    if (groupRef.current && hovered) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  if (!visible) return null;

  // Create herb leaves around the bowl
  const herbs = [
    { color: '#228B22', position: [0.8, 0.3, 0.3], rotation: [0, 0, 0.3] }, // Basil
    { color: '#32CD32', position: [-0.7, 0.3, 0.4], rotation: [0, 0, -0.4] }, // Cilantro
    { color: '#228B22', position: [0.5, 0.35, -0.6], rotation: [0, 0, 0.2] }, // Mint
    { color: '#90EE90', position: [-0.4, 0.3, -0.5], rotation: [0, 0, -0.3] }, // More herbs
    { color: '#32CD32', position: [0, 0.4, 0.7], rotation: [0, 0, 0.1] },
  ];

  return (
    <animated.group
      ref={groupRef}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {herbs.map((herb, i) => (
        <group key={i} position={herb.position as [number, number, number]} rotation={herb.rotation as [number, number, number]}>
          {/* Leaf shape using flattened sphere */}
          <mesh castShadow>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshStandardMaterial
              color={hovered ? '#00FF00' : herb.color}
              roughness={0.7}
              metalness={0.1}
            />
          </mesh>
          {/* Stem */}
          <mesh position={[0, -0.1, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.2, 8]} />
            <meshStandardMaterial color="#2F4F2F" roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Bean sprouts */}
      <mesh position={[0.3, 0.25, 0.2]} castShadow>
        <cylinderGeometry args={[0.15, 0.1, 0.3, 8]} />
        <meshStandardMaterial color="#F5F5DC" roughness={0.6} />
      </mesh>
    </animated.group>
  );
}
