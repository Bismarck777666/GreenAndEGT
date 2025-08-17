import { MIDDLE_OF_VISIBLE_BET_OPTIONS } from '@constants/betSlider'
import { create } from 'zustand'

export interface BetSliderStore {
    currentIndex: number
    activeIndexOffset: number
    activeIndex: number
    scrollToIndex: number
    betsList: number[]
    setBetsList: (amounts: number[]) => void
    updateActiveIndex: (index: number) => void
    updateCurrentIndex: (index: number) => void
    updateActiveIndexOffset: (index: number) => void
    updateScrollToIndex: (index: number) => void
    isScrolling: boolean
    setIsScrolling: (isScrolling: boolean) => void
}

export const useBetSliderStore = create<BetSliderStore>((set) => ({
    currentIndex: 0,
    activeIndexOffset: MIDDLE_OF_VISIBLE_BET_OPTIONS,
    activeIndex: MIDDLE_OF_VISIBLE_BET_OPTIONS,
    scrollToIndex: -1,
    betsList: [],
    setBetsList: (amounts: number[]) => {
        set({ betsList: amounts })
    },
    updateScrollToIndex: (index) => {
        set({ scrollToIndex: index })
    },
    updateActiveIndexOffset: (index) => {
        set({ activeIndexOffset: index })
    },
    updateCurrentIndex: (index) => {
        set({ currentIndex: index })
    },
    updateActiveIndex: (index) => {
        set({ activeIndex: index })
    },
    isScrolling: false,
    setIsScrolling: (isScrolling) => {
        set({ isScrolling })
    },
}))
