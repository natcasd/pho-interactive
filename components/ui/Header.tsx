'use client';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/60 to-transparent p-6 pointer-events-none">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          How to Make Pho
        </h1>
        <p className="text-white/80 mt-2 text-lg">
          An interactive 3D guide to making authentic Vietnamese pho
        </p>
      </div>
    </header>
  );
}
