import { create } from 'zustand'

export interface VisualizationStep {
  array: number[]
  comparing?: number[]
  swapping?: number[]
  sorted?: number[]
  pivot?: number
  current?: number
  found?: number
  searchRange?: [number, number]
  message?: string
  // Graph visualization fields
  graph?: {
    nodes: { id: number; distance: number; visited: boolean }[]
    edges: { from: number; to: number; weight: number; highlighted?: boolean }[]
    currentNode?: number
    path?: number[] // Shortest path from source to current node
  }
}

interface VisualizationState {
  // State
  steps: VisualizationStep[]
  currentStep: number
  isPlaying: boolean
  speed: number // milliseconds per step
  array: number[]
  arraySize: number
  
  // Actions
  setSteps: (steps: VisualizationStep[]) => void
  setCurrentStep: (step: number) => void
  play: () => void
  pause: () => void
  reset: () => void
  nextStep: () => void
  previousStep: () => void
  setSpeed: (speed: number) => void
  setArray: (array: number[]) => void
  setArraySize: (size: number) => void
  generateRandomArray: () => void
}

export const useVisualizationStore = create<VisualizationState>((set, get) => ({
  // Initial state
  steps: [],
  currentStep: 0,
  isPlaying: false,
  speed: 500,
  array: [64, 34, 25, 12, 22, 11, 90],
  arraySize: 7,
  
  // Actions
  setSteps: (steps) => set({ steps, currentStep: 0 }),
  
  setCurrentStep: (step) => {
    const { steps } = get()
    if (step >= 0 && step < steps.length) {
      set({ currentStep: step })
    }
  },
  
  play: () => set({ isPlaying: true }),
  
  pause: () => set({ isPlaying: false }),
  
  reset: () => set({ currentStep: 0, isPlaying: false }),
  
  nextStep: () => {
    const { currentStep, steps } = get()
    if (currentStep < steps.length - 1) {
      set({ currentStep: currentStep + 1 })
    } else {
      set({ isPlaying: false })
    }
  },
  
  previousStep: () => {
    const { currentStep } = get()
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 })
    }
  },
  
  setSpeed: (speed) => set({ speed }),
  
  setArray: (array) => set({ array }),
  
  setArraySize: (size) => set({ arraySize: size }),
  
  generateRandomArray: () => {
    const { arraySize } = get()
    const array = Array.from({ length: arraySize }, () => 
      Math.floor(Math.random() * 100) + 1
    )
    set({ array, steps: [], currentStep: 0, isPlaying: false })
  },
}))
