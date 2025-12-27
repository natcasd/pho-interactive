'use client';

import { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';

export default function HelpOverlay() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Help button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-6 z-20 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/20 text-white"
        aria-label="Show help"
      >
        <HelpCircle size={24} />
      </button>

      {/* Help overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-orange-900 to-red-950 p-8 rounded-2xl max-w-md w-full mx-4 border border-white/20 shadow-2xl">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-white">Keyboard Shortcuts</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-all text-white"
                aria-label="Close help"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4 text-white">
              <div className="flex justify-between items-center">
                <span className="text-white/80">Next step</span>
                <kbd className="px-3 py-1 bg-white/10 rounded border border-white/20 font-mono text-sm">
                  →
                </kbd>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80">Previous step</span>
                <kbd className="px-3 py-1 bg-white/10 rounded border border-white/20 font-mono text-sm">
                  ←
                </kbd>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80">Next step (alternative)</span>
                <kbd className="px-3 py-1 bg-white/10 rounded border border-white/20 font-mono text-sm">
                  Space
                </kbd>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/80">Jump to specific step</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <kbd
                      key={num}
                      className="px-2 py-1 bg-white/10 rounded border border-white/20 font-mono text-xs"
                    >
                      {num}
                    </kbd>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/20">
                <h3 className="font-semibold mb-2">Mouse Controls</h3>
                <p className="text-white/80 text-sm">
                  • Click and drag to rotate the view
                  <br />
                  • Scroll to zoom in/out
                  <br />
                  • Hover over ingredients to highlight them
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-6 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all text-white font-medium border border-white/20"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
