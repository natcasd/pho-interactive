'use client';

import { useRef, useState } from 'react';
import { Group } from 'three';
import { useSpring, animated } from '@react-spring/three';

interface AromaticsProps {
  visible: boolean;
}

export default function Aromatics({ visible }: AromaticsProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const { scale } = useSpring({
    scale: visible ? 1 : 0,
    config: { tension: 140, friction: 35 },
  });

  if (!visible) return null;

  return (
    <animated.group
      ref={groupRef}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Lime wedges */}
      <mesh position={[1.2, 0.2, -0.5]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <sphereGeometry args={[0.15, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={hovered ? '#FFFF00' : '#90EE90'}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[1.0, 0.2, -0.3]} rotation={[0, 0, Math.PI / 3]} castShadow>
        <sphereGeometry args={[0.15, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={hovered ? '#FFFF00' : '#90EE90'}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Chili peppers */}
      <group position={[-1.0, 0.2, 0.5]} rotation={[0, Math.PI / 4, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.05, 0.08, 0.4, 8]} />
          <meshStandardMaterial color="#FF0000" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.1, 6]} />
          <meshStandardMaterial color="#228B22" roughness={0.7} />
        </mesh>
      </group>

      {/* Small sauce containers (hoisin & sriracha) */}
      <mesh position={[-0.8, 0.15, -0.8]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.25, 16]} />
        <meshStandardMaterial
          color="#4A2511"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[-0.5, 0.15, -0.9]} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.25, 16]} />
        <meshStandardMaterial
          color="#DC143C"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
    </animated.group>
  );
}
