import React, { useEffect } from 'react'

import { useConfigurationStore, useFreeSpinsBonusesStore } from '@stores'

import singleBonusImage from '@assets/bonus-system/Single_Bonus_image.png'
import { formatMoney } from '@utils/money'

const FSEndBonus: React.FC = () => {
    const { totalWin, setTotalWin, hasActiveBonusesLeft } = useFreeSpinsBonusesStore()
    const { localization, currency, currencyHideCents } = useConfigurationStore()
    const formattedTotalWin = formatMoney(Number(totalWin), currencyHideCents)

    const text = hasActiveBonusesLeft
        ? localization.bonusSystem.goodLuck
        : localization.bonusSystem.playingWithRealMoney

    useEffect(() => {
        return () => setTotalWin('0')
    }, [])

    return (
        <div className="flex flex-col items-center justify-between">
            <div className="flex flex-col w-full">
                <img src={singleBonusImage} alt="Single bonus image" className="w-full h-full" />

                <div className="flex flex-col items-center mt-[-3px] w-full h-[273px] bg-[linear-gradient(180deg,#19191C_19.44%,#793F06_100%)]">
                    <p className="text-4xl font-bold text-white">{localization.bonusSystem.hasEnded}</p>
                    <p className="text-4xl font-black text-yellow-400 leading-tight">
                        {localization.bonusSystem.youHaveWon}
                    </p>

                    <div className="flex flex-col items-center leading-tight">
                        <p className="text-9xl font-black text-yellow-400">
                            {formattedTotalWin}
                            <span className="text-5xl font-black text-yellow-400 pl-2">{currency}</span>
                        </p>
                    </div>

                    <p className="text-4xl font-bold text-white">{text}</p>
                </div>
            </div>
        </div>
    )
}

export default FSEndBonus
