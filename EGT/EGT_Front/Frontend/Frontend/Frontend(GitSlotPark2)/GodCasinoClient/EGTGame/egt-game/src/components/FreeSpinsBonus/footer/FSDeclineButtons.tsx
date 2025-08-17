import React from 'react'

import { useFreeSpinsBonusesStore } from '@stores'

import { DeclineButtonsTemplate } from '@components/BonusSystemCommon'
import { Bonus } from 'game-ui-types'

interface FSDeclineButtonsProps {
    bonus?: Bonus
}

const FSDeclineButtons: React.FC<FSDeclineButtonsProps> = ({ bonus }: FSDeclineButtonsProps) => {
    const { bonusSystemDeclineState, setBonusSystemState, setBonusSystemDeclineState, setDeclinedBonusesIds } =
        useFreeSpinsBonusesStore()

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

export default FSDeclineButtons
