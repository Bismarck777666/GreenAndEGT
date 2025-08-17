import React from 'react'

import { BSModalButton } from '@components'
import { useConfigurationStore } from '@stores'
import {
    Bonus,
    BonusSystemDeclineState,
    BonusSystemState,
    DeclineMultipleBonusesMessage,
    DeclineSingleBonusMessage,
    MultipleBonusesEvents,
    SingleBonusEvents,
} from 'game-ui-types'

interface DeclineButtonsTemplateProps {
    bonus?: Bonus
    bonusSystemDeclineState: string
    setBonusSystemState: (state: string) => void
    setBonusSystemDeclineState: (state: string) => void
    setDeclinedBonusesIds: (id: string) => void
}

const DeclineButtonsTemplate: React.FC<DeclineButtonsTemplateProps> = ({
    bonus,
    bonusSystemDeclineState,
    setBonusSystemState,
    setBonusSystemDeclineState,
    setDeclinedBonusesIds,
}: DeclineButtonsTemplateProps) => {
    const { localization } = useConfigurationStore()

    const isInSingleBonusDeclineState = bonusSystemDeclineState === BonusSystemDeclineState.SINGLE_BONUS_DECLINE
    const isInMultipleBonusesDeclineState = bonusSystemDeclineState === BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE
    const isInBundleDeclineState = bonusSystemDeclineState === BonusSystemDeclineState.BUNDLE_DECLINE

    const noClickHandler = (): void => {
        setBonusSystemState(
            isInSingleBonusDeclineState
                ? BonusSystemState.SINGLE_BONUS_INITIAL
                : BonusSystemState.MULTIPLE_BONUSES_INITIAL
        )
        setBonusSystemDeclineState('')
    }

    const yesClickHandler = (): void => {
        setBonusSystemDeclineState('')

        if (isInMultipleBonusesDeclineState) {
            const declineMultipleBonusesMessage: DeclineMultipleBonusesMessage = { type: MultipleBonusesEvents.DECLINE }

            window.postMessage(declineMultipleBonusesMessage)
            setBonusSystemState(BonusSystemState.INACTIVE)
        } else if (isInSingleBonusDeclineState && bonus) {
            const declineSingleBonusMessage: DeclineSingleBonusMessage = {
                type: SingleBonusEvents.DECLINE,
                payload: { bonusId: bonus.id },
            }

            window.postMessage(declineSingleBonusMessage)

            setDeclinedBonusesIds(bonus.id)
            setBonusSystemState(BonusSystemState.INACTIVE)
        } else if (isInBundleDeclineState && bonus) {
            const declineSingleBonusMessage: DeclineSingleBonusMessage = {
                type: SingleBonusEvents.DECLINE,
                payload: { bonusId: bonus.id },
            }

            window.postMessage(declineSingleBonusMessage)

            setDeclinedBonusesIds(bonus.id)
            setBonusSystemState(BonusSystemState.MULTIPLE_BONUSES_INITIAL)
        }
    }

    return (
        <div className="flex justify-between gap-[20px] py-[27px] w-full px-[85px]">
            <BSModalButton text={localization.bonusSystem.yes} isPrimary={false} onClick={yesClickHandler} />
            <BSModalButton text={localization.bonusSystem.no} onClick={noClickHandler} />
        </div>
    )
}

export default DeclineButtonsTemplate
