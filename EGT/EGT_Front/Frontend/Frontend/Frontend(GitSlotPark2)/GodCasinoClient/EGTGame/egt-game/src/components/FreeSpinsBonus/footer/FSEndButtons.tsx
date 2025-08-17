import React from 'react'

import { useConfigurationStore, useFreeSpinsBonusesStore } from '@stores'
import { BSModalButton } from '@components'
import { BonusSystemState } from 'game-ui-types'

const FSEndButtons: React.FC = () => {
    const { setBonusSystemState, hasActiveBonusesLeft, setShowRemainingSpinsBanner } = useFreeSpinsBonusesStore()
    const { localization } = useConfigurationStore()

    const okButtonHandler = () => {
        setShowRemainingSpinsBanner(hasActiveBonusesLeft)
        setBonusSystemState(hasActiveBonusesLeft ? BonusSystemState.IN_PLAY : BonusSystemState.INACTIVE)
    }

    return (
        <div className="flex flex-col items-center w-full py-[10px]">
            <BSModalButton text={localization.bonusSystem.ok} onClick={okButtonHandler} />
        </div>
    )
}

export default FSEndButtons
