'use client';

import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { useStepStore } from '@/lib/store/useStepStore';
import gsap from 'gsap';
import * as THREE from 'three';

// Camera positions for each step
const cameraPositions = [
  { position: [0, 3, 8], lookAt: [0, 0, 0] },      // Step 0: Overview
  { position: [0, 2, 6], lookAt: [0, -0.3, 0] },   // Step 1: Noodles focus
  { position: [2, 2, 5], lookAt: [0, 0.1, 0] },    // Step 2: Beef focus
  { position: [-2, 3, 5], lookAt: [0, 0.3, 0] },   // Step 3: Herbs focus
  { position: [3, 2, 4], lookAt: [0.5, 0.2, 0] },  // Step 4: Aromatics focus
  { position: [0, 4, 10], lookAt: [0, 0, 0] },     // Step 5: Final overview
];

export default function CameraController() {
  const { camera } = useThree();
  const currentStep = useStepStore((state) => state.currentStep);
  const setTransitioning = useStepStore((state) => state.setTransitioning);
  const lookAtTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    const targetPosition = cameraPositions[currentStep];
    const targetLookAt = new THREE.Vector3(...targetPosition.lookAt as [number, number, number]);

    setTransitioning(true);

    // Animate camera position
    gsap.to(camera.position, {
      x: targetPosition.position[0],
      y: targetPosition.position[1],
      z: targetPosition.position[2],
      duration: 1.5,
      ease: 'power2.inOut',
      onComplete: () => {
        setTransitioning(false);
      },
    });

    // Animate look-at target
    gsap.to(lookAtTarget.current, {
      x: targetLookAt.x,
      y: targetLookAt.y,
      z: targetLookAt.z,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(lookAtTarget.current);
      },
    });
  }, [currentStep, camera, setTransitioning]);

  return null;
}
