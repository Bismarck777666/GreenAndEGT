import React, { useEffect, useState } from 'react'

import { useConfigurationStore, useFreeSpinsBonusesStore } from '@stores'
import { formatMoney } from '@utils/money'

import singleBonusImage from '@assets/bonus-system/Single_Bonus_image.png'
import { Bonus } from 'game-ui-types'

interface FSSingleBonusProps {
    updateSelectedBonus: (bonus: Bonus) => void
}

const FSSingleBonus: React.FC<FSSingleBonusProps> = ({ updateSelectedBonus }: FSSingleBonusProps) => {
    const { bonuses } = useFreeSpinsBonusesStore()
    const { localization, currencyHideCents } = useConfigurationStore()

    const [betValue, setBetValue] = useState('')
    const [bundleType, setBundleType] = useState('')

    useEffect(() => {
        if (bonuses.length === 1) {
            const newBundleType =
                Number(bonuses[0].remainingAmount) > 1
                    ? localization.bonusSystem.freeSpins
                    : localization.bonusSystem.freeSpin

            updateSelectedBonus(bonuses[0])
            setBundleType(newBundleType)
            setBetValue(formatMoney(Number(bonuses[0].betValue), currencyHideCents))
        }
    }, [bonuses])

    return (
        <div className="flex flex-col items-center justify-between">
            <div className="flex flex-col w-full">
                <img src={singleBonusImage} alt="Single bonus image" className="w-full h-full" />

                <div className="flex flex-col items-center w-full mt-[-39px] pb-4 bg-[linear-gradient(180deg,#19191C_19.44%,#793F06_100%)]">
                    <p className="text-4xl font-bold text-white">{localization.bonusSystem.congratulations}</p>
                    <p className="text-4xl font-bold text-white">{localization.bonusSystem.youGet}</p>
                    <p className="text-9xl font-black text-yellow-400 leading-tight">{bonuses[0].remainingAmount}</p>
                    <p className="text-4xl font-black text-yellow-400 leading-snug">{bundleType}</p>
                    <p className="text-4xl font-bold text-white">
                        x {betValue} {bonuses[0].currency}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default FSSingleBonus
