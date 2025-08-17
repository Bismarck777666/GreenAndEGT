import React from 'react'

import { useFreeBuyBonusStore } from '@stores'
import { DeclineButtonsTemplate } from '@components/BonusSystemCommon'
import { Bonus } from 'game-ui-types'

interface FBBDeclineButtonsProps {
    bonus?: Bonus
}

const FBBDeclineButtons: React.FC<FBBDeclineButtonsProps> = ({ bonus }: FBBDeclineButtonsProps) => {
    const { bonusSystemDeclineState, setBonusSystemState, setBonusSystemDeclineState, setDeclinedBonusesIds } =
        useFreeBuyBonusStore()

    return (
        <DeclineButtonsTemplate
            bonus={bonus}
            bonusSystemDeclineState={bonusSystemDeclineState}
            setBonusSystemState={setBonusSystemState}
            setBonusSystemDeclineState={setBonusSystemDeclineState}
            setDeclinedBonusesIds={setDeclinedBonusesIds}
        />
    )
}

export default FBBDeclineButtons
