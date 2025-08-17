import { ComponentState } from 'game-ui-types'
import { create } from 'zustand'

export interface ComponentStoreState extends ComponentState {
    setComponentStates: (newStates: Partial<ComponentState>) => void
}

export const useComponentStatesStore = create<ComponentStoreState>((set) => ({
    isBonusSystemComponentActive: false,
    isBuyBonusComponentActive: false, // change this to true in order to activate the buy bonus and free buy bonus
    isComplianceComponentActive: true,
    isDoubleChanceButtonComponentActive: false,
    isJackpotCardsComponentActive: true,
    isPlayerInfoComponentActive: true,
    isScaledWrapperComponentActive: true,
    isMainButtonsComponentActive: true,
    isInfoLineComponentActive: true,

    setComponentStates: (newStates: Partial<ComponentState>) => {
        set((states) => ({ ...states, ...newStates }))
    },
}))
