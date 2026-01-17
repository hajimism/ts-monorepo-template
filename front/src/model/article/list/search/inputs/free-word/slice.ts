import type { StateCreator } from 'zustand'

export type FreeWordSlice = {
  freeWord: string
  setFreeWord: (value: string) => void
}

export const createFreeWordSlice =
  (initialValue = ''): StateCreator<FreeWordSlice, [], [], FreeWordSlice> =>
  (set) => ({
    freeWord: initialValue,
    setFreeWord: (value) => set({ freeWord: value }),
  })
