import { create } from 'zustand'

export type MorphTarget = 'heart' | 'flower' | 'saturn' | 'buddha' | 'fireworks'

interface AppState {
  // Vision State
  isHandDetected: boolean
  spreadFactor: number // 0.0 (closed) - 1.0 (open)
  setHandDetected: (detected: boolean) => void
  setSpreadFactor: (factor: number) => void

  // Render State
  morphTarget: MorphTarget
  setMorphTarget: (target: MorphTarget) => void
  
  baseColor: string
  setBaseColor: (color: string) => void

  // UI State
  isFullscreen: boolean
  toggleFullscreen: () => void
}

export const useStore = create<AppState>((set) => ({
  isHandDetected: false,
  spreadFactor: 0,
  setHandDetected: (detected) => set({ isHandDetected: detected }),
  setSpreadFactor: (factor) => set({ spreadFactor: factor }),

  morphTarget: 'heart',
  setMorphTarget: (target) => set({ morphTarget: target }),

  baseColor: '#ff6b6b', // Default reddish color for heart
  setBaseColor: (color) => set({ baseColor: color }),

  isFullscreen: false,
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen }))
}))
