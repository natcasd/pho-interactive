import { create } from 'zustand';

export interface CookingStep {
  id: number;
  title: string;
  description: string;
  ingredients: string[];
}

export const cookingSteps: CookingStep[] = [
  {
    id: 0,
    title: "Prepare the Broth",
    description: "Start with a rich, aromatic beef broth. This is the foundation of authentic pho.",
    ingredients: ["beef bones", "onions", "ginger", "star anise", "cinnamon"],
  },
  {
    id: 1,
    title: "Cook the Noodles",
    description: "Fresh rice noodles are essential. Cook them until they're tender but still have a slight bite.",
    ingredients: ["rice noodles"],
  },
  {
    id: 2,
    title: "Prepare the Beef",
    description: "Thinly slice raw beef. The hot broth will cook it perfectly when served.",
    ingredients: ["beef sirloin"],
  },
  {
    id: 3,
    title: "Gather Fresh Herbs",
    description: "Fresh herbs are what make pho special. Each adds its own unique flavor.",
    ingredients: ["basil", "cilantro", "mint", "bean sprouts"],
  },
  {
    id: 4,
    title: "Add Aromatics",
    description: "Lime, chilies, and hoisin sauce let everyone customize their bowl.",
    ingredients: ["lime wedges", "thai chilies", "hoisin sauce", "sriracha"],
  },
  {
    id: 5,
    title: "Assemble Your Pho",
    description: "Layer noodles in the bowl, add beef, pour hot broth, and top with fresh herbs.",
    ingredients: ["all ingredients"],
  },
];

interface StepStore {
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  isTransitioning: boolean;
  setTransitioning: (transitioning: boolean) => void;
}

export const useStepStore = create<StepStore>((set) => ({
  currentStep: 0,
  isTransitioning: false,
  nextStep: () =>
    set((state) => ({
      currentStep: Math.min(state.currentStep + 1, cookingSteps.length - 1),
    })),
  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(state.currentStep - 1, 0),
    })),
  goToStep: (step: number) =>
    set(() => ({
      currentStep: Math.max(0, Math.min(step, cookingSteps.length - 1)),
    })),
  setTransitioning: (transitioning: boolean) =>
    set(() => ({ isTransitioning: transitioning })),
}));
