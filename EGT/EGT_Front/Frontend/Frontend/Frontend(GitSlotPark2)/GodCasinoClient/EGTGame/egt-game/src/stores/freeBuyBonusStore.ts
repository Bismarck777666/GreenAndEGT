import { create } from 'zustand'
import { BonusesSlice, createBonusesSlice } from './slices'
import { buildGradientStyle, BuildGradientStyle, GradientStyleDirection } from '@utils/buildGradientStyle'
import { BonusImages } from '@constants/bonusSystem'

export type BBModalStylesConfig = {
    footerAndHeaderBackground: [colors: string[], direction: GradientStyleDirection]
    bodyBackground: [colors: string[], direction: GradientStyleDirection]
    bundleBackground: [colors: string[], direction: GradientStyleDirection]
    primaryTextColor: string
    secondaryTextColor: string
    playBtnColor: string
    declineBtnColor: string
    imageName: string
}

export type BBModalStyles = {
    footerAndHeaderBackground: BuildGradientStyle
    bodyBackground: BuildGradientStyle
    bundleBackground: BuildGradientStyle
    primaryTextColor: string
    secondaryTextColor: string
    playBtnColor: string
    declineBtnColor: string
    imageName: string
}

export type FeatureType = {
    guaranteedMultiplier?: number
    guaranteedName?: string
    label: string
    multiplier: number
    name: string
}

export interface FreeBuysBonusStoreState {
    hasAwardedFreeBuyBonuses: boolean
    setHasAwardedFreeBuyBonuses: (state: boolean) => void
    styles: BBModalStyles
    setStyles: (styles: BBModalStylesConfig) => void
    hasActivatedBonus: boolean
    setHasActivatedBonus: (hasActivatedBonus: boolean) => void
    featureTypes: FeatureType[]
    setFeatureTypes: (featureTypes: FeatureType[]) => void
    bundleImageName: string
    setBundleImageName: (bundleImageName: string) => void
}

export const useFreeBuyBonusStore = create<FreeBuysBonusStoreState & BonusesSlice>((set) => ({
    hasAwardedFreeBuyBonuses: false,
    setHasAwardedFreeBuyBonuses: (hasAwardedFreeBuyBonuses: boolean) => {
        set({ hasAwardedFreeBuyBonuses })
    },
    styles: {} as BBModalStyles,
    setStyles: (styles: BBModalStylesConfig) => {
        set({
            styles: {
                footerAndHeaderBackground: buildGradientStyle(...styles.footerAndHeaderBackground),
                bodyBackground: buildGradientStyle(...styles.bodyBackground),
                bundleBackground: buildGradientStyle(...styles.bundleBackground),
                primaryTextColor: styles.primaryTextColor,
                secondaryTextColor: styles.secondaryTextColor,
                playBtnColor: styles.playBtnColor,
                declineBtnColor: styles.declineBtnColor,
                imageName: styles.imageName,
            } as BBModalStyles,
        })
    },
    hasActivatedBonus: false,
    setHasActivatedBonus: (hasActivatedBonus: boolean) => {
        set({ hasActivatedBonus })
    },
    featureTypes: [],
    setFeatureTypes: (featureTypes: FeatureType[]) => {
        set({ featureTypes })
    },
    bundleImageName: BonusImages.FREE_BUY_BONUS_MAIN,
    setBundleImageName: (bundleImageName: string) => {
        set({ bundleImageName })
    },
    ...createBonusesSlice(set),
}))
