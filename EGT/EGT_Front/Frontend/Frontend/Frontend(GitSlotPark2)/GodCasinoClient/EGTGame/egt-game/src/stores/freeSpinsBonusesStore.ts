import { create } from 'zustand'
import { BonusesSlice, createBonusesSlice } from './slices/bonusesSlice'

export interface FreeSpinsBonusesStoreState {
    hasActiveBonusesLeft: boolean
    setHasActiveBonusesLeft: (hasMore: boolean) => void
    isEndModalOpened: boolean
    setIsEndModalOpened: (isEndModalOpened: boolean) => void
    remainingSpins: number
    setRemainingSpins: (remainingSpins: number) => void
    showRemainingSpinsBanner: boolean
    setShowRemainingSpinsBanner: (shouldShow: boolean) => void
}

export const useFreeSpinsBonusesStore = create<FreeSpinsBonusesStoreState & BonusesSlice>((set) => ({
    hasActiveBonusesLeft: false,
    setHasActiveBonusesLeft: (hasActiveBonusesLeft: boolean) => {
        set({ hasActiveBonusesLeft })
    },
    isEndModalOpened: false,
    setIsEndModalOpened: (isEndModalOpened: boolean) => {
        set({ isEndModalOpened })
    },
    remainingSpins: 0,
    setRemainingSpins: (remainingSpins: number) => {
        set({ remainingSpins })
    },
    showRemainingSpinsBanner: false,
    setShowRemainingSpinsBanner: (shouldShow: boolean) => {
        set({ showRemainingSpinsBanner: shouldShow })
    },
    ...createBonusesSlice(set),
}))
