'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStepStore } from '@/lib/store/useStepStore';
import Bowl from './ingredients/Bowl';
import Noodles from './ingredients/Noodles';
import Beef from './ingredients/Beef';
import Herbs from './ingredients/Herbs';
import Aromatics from './ingredients/Aromatics';
import Broth from './ingredients/Broth';
import { Group } from 'three';

export default function PhoScene() {
  const groupRef = useRef<Group>(null);
  const currentStep = useStepStore((state) => state.currentStep);

  // Smooth rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial opacity={0.2} />
      </mesh>

      {/* Bowl - always visible */}
      <Bowl visible={currentStep >= 0} />

      {/* Broth - visible from step 0 */}
      <Broth visible={currentStep >= 0} />

      {/* Noodles - visible from step 1 */}
      <Noodles visible={currentStep >= 1} />

      {/* Beef - visible from step 2 */}
      <Beef visible={currentStep >= 2} />

      {/* Herbs - visible from step 3 */}
      <Herbs visible={currentStep >= 3} />

      {/* Aromatics - visible from step 4 */}
      <Aromatics visible={currentStep >= 4} />
    </group>
  );
}
