import { create } from 'zustand'
import { AtlasSlice, createAtlasSlice } from './slices'
import { BonusModalConfig, BuyBonusFeature } from 'game-ui-types'

interface BuyBonusStore extends AtlasSlice {
    buyBonusConfig: {
        maxBet: number
        layout: BonusModalConfig
        choiceCount: number
        features: BuyBonusFeature[]
    }
    setBuyBonusConfig: (buyBonusConfig: {
        maxBet: number
        choiceCount: number
        layout: BonusModalConfig
        features: BuyBonusFeature[]
    }) => void
    isMultiChoiceToggled: boolean
    toggleMultiChoice: () => void
    showModal: boolean
    setShowModal: (value: boolean) => void
    currentFeatureMultiplier: number
    updateCurrentFeatureMultiplier: (multiplier: number) => void
    selectedFeature: BuyBonusFeature | null
    setSelectedFeature: (feature: BuyBonusFeature | null) => void
    hasGuaranteedWin: boolean
    setHasGuaranteedWin: (hasGuaranteedWin: boolean) => void
    selectedFeatureIndex: number
    setSelectedFeatureIndex: (index: number) => void
}

export const useBuyBonusStore = create<BuyBonusStore>((set, get) => ({
    ...createAtlasSlice(set, get),
    buyBonusConfig: {
        maxBet: 800,
        choiceCount: 1,
        layout: {
            modalWidth: '',
            headerColors: [],
            bodyColors: [],
            footerColors: [],
            allSymbolsBackgroundColors: [],
            moneyColor: '',
            labelColor: '',
        },
        features: [
            {
                name: 'BUY_BONUS',
                label: 'Bonus',
                multiplier: 20,
                guaranteedMultiplier: 0,
                guaranteedName: 'BUY_1_WILD_GUARANTEE',
            },
        ],
    },
    setBuyBonusConfig: (buyBonusConfig: {
        maxBet: number
        choiceCount: number
        layout: BonusModalConfig
        features: BuyBonusFeature[]
    }) => {
        set((state) => {
            const mergedLayout = {
                ...state.buyBonusConfig.layout,
                ...buyBonusConfig.layout,
            }

            const mergedFeatures = buyBonusConfig.features ?? state.buyBonusConfig.features

            return {
                buyBonusConfig: {
                    maxBet: buyBonusConfig.maxBet ?? state.buyBonusConfig.maxBet,
                    choiceCount: buyBonusConfig.choiceCount ?? state.buyBonusConfig.choiceCount,
                    layout: mergedLayout,
                    features: mergedFeatures,
                },
                selectedFeature: mergedFeatures[0] ?? null,
            }
        })
    },
    isMultiChoiceToggled: false,
    toggleMultiChoice: () => {
        set((state) => ({ isMultiChoiceToggled: !state.isMultiChoiceToggled }))
    },
    currentFeatureMultiplier: 1,
    updateCurrentFeatureMultiplier: (multiplier: number) => {
        set({ currentFeatureMultiplier: multiplier })
    },
    selectedFeature: null,
    setSelectedFeature: (feature: BuyBonusFeature | null) => {
        set({ selectedFeature: feature })
    },
    hasGuaranteedWin: false,
    setHasGuaranteedWin: (hasGuaranteedWin: boolean) => {
        set({ hasGuaranteedWin })
    },
    selectedFeatureIndex: 0,
    setSelectedFeatureIndex: (index: number) => {
        set({ selectedFeatureIndex: index })
    },
    showModal: false,
    setShowModal: (value) => set({ showModal: value }),
}))
