import React from 'react'

import { useFreeBuyBonusStore } from '@stores'

import { FBBDeclineButtons, FBBMainButtons } from '@components'
import { Bonus, BonusSystemState, BonusSystemDeclineState } from 'game-ui-types'

interface FBBFooterProps {
    bonus?: Bonus
}

const FBBFooter: React.FC<FBBFooterProps> = ({ bonus }: FBBFooterProps) => {
    const { bonusSystemState, bonusSystemDeclineState } = useFreeBuyBonusStore()

    const isInMainState =
        bonusSystemState === BonusSystemState.SINGLE_BONUS_INITIAL ||
        bonusSystemState === BonusSystemState.MULTIPLE_BONUSES_INITIAL
    const isInDeclineState =
        bonusSystemDeclineState === BonusSystemDeclineState.SINGLE_BONUS_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.BUNDLE_DECLINE
    const isInEndState = bonusSystemState === BonusSystemState.END

    if (isInMainState && !isInDeclineState) {
        return <FBBMainButtons bonus={bonus} />
    } else if (isInDeclineState) {
        return <FBBDeclineButtons bonus={bonus} />
    } else if (isInEndState) {
        // return <EndButtons /> // TODO: leaving this because we'll show end modal in some cases
    }
}

export default FBBFooter
