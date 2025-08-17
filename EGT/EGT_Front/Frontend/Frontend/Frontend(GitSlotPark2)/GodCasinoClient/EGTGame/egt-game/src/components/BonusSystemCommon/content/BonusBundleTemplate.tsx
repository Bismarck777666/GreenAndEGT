import React from 'react'

import { useConfigurationStore } from '@stores'
import { formatMoney } from '@utils/money'

import declineIcon from '@assets/bonus-system/icon-cancel.svg'
import {
    Bonus,
    BonusSystemDeclineState,
    BonusSystemState,
    BonusTypes,
    GameUIMessageType,
    PlayNowSingleBonusMessage,
} from 'game-ui-types'

export type BonusBundleStyles = {
    primaryTextColor: string
    secondaryTextColor: string
    playBtnColor: string
    declineBtnColor: string
    border: string
    background: string
}

interface BonusBundleTemplateProps {
    bonus: Bonus
    bundleName?: string
    styles: BonusBundleStyles
    declinedBonusesIds: string[]
    setActiveBonus: (bonus: Bonus) => void
    setSelectedBonus: (bonus: Bonus) => void
    setBonusSystemState: (state: string) => void
    setBonusSystemDeclineState: (state: string) => void
}

const BonusBundleTemplate: React.FC<BonusBundleTemplateProps> = ({
    bonus,
    bundleName,
    styles,
    declinedBonusesIds,
    setActiveBonus,
    setSelectedBonus,
    setBonusSystemState,
    setBonusSystemDeclineState,
}: BonusBundleTemplateProps) => {
    const { localization, currencyHideCents } = useConfigurationStore()
    const betValue = formatMoney(Number(bonus.betValue), currencyHideCents)

    const isBundleDeclined = !!declinedBonusesIds.find((id: string) => bonus.id === id)

    const handlePlayNow = () => {
        const playNowMessage: PlayNowSingleBonusMessage = {
            type: GameUIMessageType.SINGLE_BONUS_PLAY_NOW,
            payload: { bonusId: bonus.id },
        }

        window.postMessage(playNowMessage)

        setActiveBonus(bonus)
        setBonusSystemState(BonusSystemState.IN_PLAY)
    }

    const handleDecline = () => {
        setSelectedBonus(bonus)
        setBonusSystemDeclineState(BonusSystemDeclineState.BUNDLE_DECLINE)
    }
    const isFs = bonus.type === BonusTypes.FREE_SPIN
    const fsBundleType =
        bonus && Number(bonus.remainingAmount) > 1
            ? localization.bonusSystem.freeSpins
            : localization.bonusSystem.freeSpin

    return (
        <div
            style={{ border: styles.border, background: styles.background }}
            className={`flex flex-row justify-between items-start h-[100px] w-[630px] mb-[8px] rounded-[8px] relative`}
        >
            {isBundleDeclined && (
                <div className="absolute inset-0 flex flex-row items-center justify-center bg-black/75">
                    <img src={declineIcon} alt="Decline icon" className="w-8 h-8" />
                    <p className="text-3xl font-bold text-white pl-3">{localization.bonusSystem.declined}</p>
                </div>
            )}

            {isFs && (
                <div className="w-fit text-left mx-4">
                    <p style={{ color: styles.primaryTextColor }} className="text-8xl font-bold leading-none pt-1">
                        {bonus.remainingAmount}
                    </p>
                </div>
            )}

            <div className={`${isFs ? 'flex-1' : 'flex-2 pl-4'} text-left`}>
                <p style={{ color: styles.primaryTextColor }} className="text-3xl font-bold leading-none pt-3">
                    {isFs ? fsBundleType : bundleName}
                </p>
                <button
                    style={{ color: styles.declineBtnColor }}
                    className="text-3xl font-bold py-0 leading-none pt-3 rounded cursor-pointer transition-colors duration-300"
                    onClick={handleDecline}
                    disabled={isBundleDeclined}
                >
                    {localization.bonusSystem.decline}
                </button>
            </div>

            <div className="flex-1 text-right mr-4">
                <p
                    style={{ color: styles.secondaryTextColor }}
                    className="text-3xl text-white font-black leading-none pt-3"
                >
                    x {betValue} {bonus.currency}
                </p>
                <button
                    style={{ color: styles.playBtnColor }}
                    className="col-start-2 col-end-3 text-3xl leading-none pt-3 font-bold border-none rounded cursor-pointer"
                    onClick={handlePlayNow}
                    disabled={isBundleDeclined}
                >
                    {localization.bonusSystem.playNow}
                </button>
            </div>
        </div>
    )
}

export default BonusBundleTemplate
