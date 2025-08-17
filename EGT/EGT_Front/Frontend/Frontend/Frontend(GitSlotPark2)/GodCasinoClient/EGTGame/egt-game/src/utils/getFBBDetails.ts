import { BonusImages } from '@constants/bonusSystem'
import { Bonus, BuyBonusFeature } from 'game-ui-types'

const getLabel = (bonus: Bonus, features: BuyBonusFeature[]) => {
    const bonusLabel = bonus.freeBuyBonusConfiguration?.featureId

    if (!bonusLabel) {
        return ''
    }

    const feature = features.find((f) => f.guaranteedName === bonusLabel || f.name === bonusLabel)

    return feature ? feature.label : ''
}

export const getFBBDetails = (
    bonus: Bonus,
    features: BuyBonusFeature[]
): { label: string; imageName: string } | undefined => {
    if (!bonus.freeBuyBonusConfiguration) {
        return
    }

    const label = getLabel(bonus, features)
    const featureIndex = label.match(/[0-9]/)?.[0]

    const imageName =
        features.length > 1 ? `free-buy-bonus-image-card-0${featureIndex}.png` : BonusImages.FREE_BUY_BONUS_MAIN

    return {
        label,
        imageName,
    }
}
