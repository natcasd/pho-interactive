'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/ui/Header';
import StepNavigation from '@/components/ui/StepNavigation';
import KeyboardControls from '@/components/ui/KeyboardControls';
import HelpOverlay from '@/components/ui/HelpOverlay';

// Dynamically import Scene to avoid SSR issues with Three.js
const Scene = dynamic(() => import('@/components/3d/Scene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-orange-900 to-red-950">
      <div className="text-white text-2xl">Loading 3D scene...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-orange-900 to-red-950">
      <Header />
      <Scene />
      <StepNavigation />
      <KeyboardControls />
      <HelpOverlay />
    </div>
  );
}
