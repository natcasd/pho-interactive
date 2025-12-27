'use client';

import { useStepStore, cookingSteps } from '@/lib/store/useStepStore';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function StepNavigation() {
  const { currentStep, nextStep, prevStep, goToStep } = useStepStore();
  const step = cookingSteps[currentStep];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        {/* Step info */}
        <div className="text-white mb-6">
          <div className="text-sm text-white/60 mb-2">
            Step {currentStep + 1} of {cookingSteps.length}
          </div>
          <h2 className="text-3xl font-bold mb-3">{step.title}</h2>
          <p className="text-lg text-white/80 mb-4">{step.description}</p>

          {/* Ingredients list */}
          <div className="flex flex-wrap gap-2">
            {step.ingredients.map((ingredient, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed border border-white/20"
          >
            <ChevronLeft size={20} />
            <span>Previous</span>
          </button>

          <button
            onClick={nextStep}
            disabled={currentStep === cookingSteps.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed border border-white/20"
          >
            <span>Next</span>
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2">
          {cookingSteps.map((_, i) => (
            <button
              key={i}
              onClick={() => goToStep(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentStep
                  ? 'bg-white w-8'
                  : i < currentStep
                  ? 'bg-white/60'
                  : 'bg-white/20'
              }`}
              aria-label={`Go to step ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
