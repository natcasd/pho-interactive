'use client';

import { useEffect } from 'react';
import { useStepStore, cookingSteps } from '@/lib/store/useStepStore';

export default function KeyboardControls() {
  const { currentStep, nextStep, prevStep } = useStepStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          if (currentStep < cookingSteps.length - 1) {
            nextStep();
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (currentStep > 0) {
            prevStep();
          }
          break;
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
          const stepIndex = parseInt(e.key) - 1;
          if (stepIndex >= 0 && stepIndex < cookingSteps.length) {
            useStepStore.getState().goToStep(stepIndex);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep, nextStep, prevStep]);

  return null;
}
