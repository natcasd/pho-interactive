'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import PhoScene from './PhoScene';
import CameraController from './CameraController';

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true }}
      className="w-full h-screen"
    >
      {/* Camera setup */}
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />

      {/* Camera controller for step transitions */}
      <CameraController />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, 10, -10]} intensity={0.5} />

      {/* Environment for realistic reflections */}
      <Environment preset="city" />

      {/* Main scene content */}
      <Suspense fallback={null}>
        <PhoScene />
      </Suspense>

      {/* Camera controls - can manually control when not transitioning */}
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minDistance={5}
        maxDistance={15}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  );
}
