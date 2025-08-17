import React, { useState, useEffect } from 'react'

import { useConfigurationStore, useFreeSpinsBonusesStore } from '@stores'
import { BSModalButton } from '@components'
import {
    BonusSystemState,
    BonusSystemDeclineState,
    Bonus,
    SingleBonusMessages,
    GameUIMessageType,
    PlayLaterMultipleBonusesMessage,
    PlayNowSingleBonusMessage,
    PlayLaterSingleBonusMessage,
    DeclineSingleBonusMessage,
    PlayNowMultipleBonusesMessage,
} from 'game-ui-types'

interface FSMainButtonsProps {
    bonus?: Bonus
}

const FSMainButtons: React.FC<FSMainButtonsProps> = ({ bonus }: FSMainButtonsProps) => {
    const { bonusSystemState, setBonusSystemState, setBonusSystemDeclineState } = useFreeSpinsBonusesStore()
    const { localization } = useConfigurationStore()

    const [primaryButtonText, setPrimaryButtonText] = useState('')
    const [secondaryButtonText, setSecondaryButtonText] = useState('')
    const [declineButtonText, setDeclineButtonText] = useState('')

    const isInSingleBonusState = bonusSystemState === BonusSystemState.SINGLE_BONUS_INITIAL
    const isInMultipleBonusesState = bonusSystemState === BonusSystemState.MULTIPLE_BONUSES_INITIAL

    useEffect(() => {
        switch (bonusSystemState) {
            case BonusSystemState.SINGLE_BONUS_INITIAL: {
                setPrimaryButtonText(localization.bonusSystem.playNow)
                setSecondaryButtonText(localization.bonusSystem.playLater)
                setDeclineButtonText(localization.bonusSystem.decline)
                break
            }
            case BonusSystemState.MULTIPLE_BONUSES_INITIAL: {
                setPrimaryButtonText(localization.bonusSystem.playAllNow)
                setSecondaryButtonText(localization.bonusSystem.playAllLater)
                setDeclineButtonText(localization.bonusSystem.declineAll)
                break
            }
        }
    }, [bonusSystemState])

    const postMessage = (type: (typeof SingleBonusMessages)[keyof typeof SingleBonusMessages]) => {
        if (!bonus) {
            return
        }

        const message: PlayNowSingleBonusMessage | PlayLaterSingleBonusMessage | DeclineSingleBonusMessage = {
            type,
            payload: { bonusId: bonus.id },
        }

        window.postMessage(message)
    }

    const playNowHandler = () => {
        if (isInSingleBonusState) {
            postMessage(SingleBonusMessages.SINGLE_BONUS_PLAY_NOW)
            setBonusSystemState(BonusSystemState.IN_PLAY)
        } else if (isInMultipleBonusesState) {
            const playNowMessage: PlayNowMultipleBonusesMessage = {
                type: GameUIMessageType.MULTIPLE_BONUSES_PLAY_NOW,
            }

            window.postMessage(playNowMessage)
            setBonusSystemState(BonusSystemState.IN_PLAY)
        }
    }

    const playLaterHandler = () => {
        if (isInSingleBonusState) {
            postMessage(SingleBonusMessages.SINGLE_BONUS_PLAY_LATER)
            setBonusSystemState(BonusSystemState.INACTIVE)
        } else if (isInMultipleBonusesState) {
            const playLaterMultipleBonusesMessage: PlayLaterMultipleBonusesMessage = {
                type: GameUIMessageType.MULTIPLE_BONUSES_PLAY_LATER,
            }

            window.postMessage(playLaterMultipleBonusesMessage)
            setBonusSystemState(BonusSystemState.INACTIVE)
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
        <>
            <div className="flex justify-between gap-[20px] w-full px-[77px] pt-[10px]">
                <BSModalButton text={secondaryButtonText} isPrimary={false} onClick={playLaterHandler} />
                <BSModalButton text={primaryButtonText} onClick={playNowHandler} />
            </div>

            <div className="w-full mt-[10px]">
                <button className="text-[30px] text-black font-bold" onClick={declineHandler}>
                    {declineButtonText}
                </button>
            </div>
        </>
    )
}

export default FSMainButtons
