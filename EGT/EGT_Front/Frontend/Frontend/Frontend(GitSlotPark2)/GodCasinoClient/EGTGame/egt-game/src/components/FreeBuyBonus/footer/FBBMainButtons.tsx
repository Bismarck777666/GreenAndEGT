import React, { useState, useEffect } from 'react'

import { useFreeBuyBonusStore, useConfigurationStore } from '@stores'

import { BSModalButton } from '@components'
import {
    Bonus,
    BonusSystemState,
    BonusSystemDeclineState,
    GameUIMessageType,
    PlayNowSingleBonusMessage,
    PlayNowMultipleBonusesMessage,
} from 'game-ui-types'

interface FBBMainButtonsProps {
    bonus?: Bonus
}

const FBBMainButtons: React.FC<FBBMainButtonsProps> = ({ bonus }: FBBMainButtonsProps) => {
    const { bonusSystemState, setBonusSystemState, setBonusSystemDeclineState, setHasActivatedBonus } =
        useFreeBuyBonusStore()
    const { localization } = useConfigurationStore()

    const [primaryButtonText, setPrimaryButtonText] = useState('')
    const [secondaryButtonText, setSecondaryButtonText] = useState('')

    const isInSingleBonusState = bonusSystemState === BonusSystemState.SINGLE_BONUS_INITIAL
    const isInMultipleBonusesState = bonusSystemState === BonusSystemState.MULTIPLE_BONUSES_INITIAL

    useEffect(() => {
        switch (bonusSystemState) {
            case BonusSystemState.SINGLE_BONUS_INITIAL: {
                setPrimaryButtonText(localization.bonusSystem.playNow)
                setSecondaryButtonText(localization.bonusSystem.decline)
                break
            }
            case BonusSystemState.MULTIPLE_BONUSES_INITIAL: {
                setPrimaryButtonText(localization.bonusSystem.playAllNow)
                setSecondaryButtonText(localization.bonusSystem.declineAll)
                break
            }
        }
    }, [bonusSystemState])

    const playNowHandler = () => {
        setHasActivatedBonus(true)

        if (isInSingleBonusState) {
            if (bonus) {
                const playNowSingleBonusMessage: PlayNowSingleBonusMessage = {
                    type: GameUIMessageType.SINGLE_BONUS_PLAY_NOW,
                    payload: { bonusId: bonus.id },
                }

                window.postMessage(playNowSingleBonusMessage)
            }

            setBonusSystemState(BonusSystemState.IN_PLAY)
        } else if (isInMultipleBonusesState) {
            const playNowMultipleBonusMessage: PlayNowMultipleBonusesMessage = {
                type: GameUIMessageType.MULTIPLE_BONUSES_PLAY_NOW,
            }

            window.postMessage(playNowMultipleBonusMessage)
            setBonusSystemState(BonusSystemState.IN_PLAY)
        }
    }

    const declineHandler = () => {
        if (isInSingleBonusState) {
            setBonusSystemDeclineState(BonusSystemDeclineState.SINGLE_BONUS_DECLINE)
        } else if (isInMultipleBonusesState) {
            setBonusSystemDeclineState(BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE)
        }
    }

    return (
        <div className="flex justify-between gap-[20px] w-full px-[77px] py-[20px]">
            <BSModalButton text={secondaryButtonText} isPrimary={false} onClick={declineHandler} />
            <BSModalButton text={primaryButtonText} onClick={playNowHandler} />
        </div>
    )
}

export default FBBMainButtons
