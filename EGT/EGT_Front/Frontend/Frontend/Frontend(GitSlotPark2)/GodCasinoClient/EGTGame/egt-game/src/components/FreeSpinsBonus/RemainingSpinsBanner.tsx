import React from 'react'

import { useFreeSpinsBonusesStore, useConfigurationStore, useFreeBuyBonusStore } from '@stores'

import infoLineIcon from '@assets/bonus-system/icon_InfoLine.png'
import { formatMoney } from '@utils/money'
import { ViewportType } from 'game-ui-types'

const RemainingSpinsBanner: React.FC = () => {
    const { remainingSpins, totalWin, showRemainingSpinsBanner, activeBet } = useFreeSpinsBonusesStore()
    const { hasAwardedFreeBuyBonuses } = useFreeBuyBonusStore()
    const { localization, currency, viewport, currencyHideCents } = useConfigurationStore()

    const isInPortraitMode = viewport === ViewportType.MOBILE_PORTRAIT
    const isInDesktopMode = viewport === ViewportType.DESKTOP

    const bannerStyles = {
        marginLeft: isInDesktopMode ? '600px' : isInPortraitMode ? '35px' : '360px',
        bottom: isInDesktopMode ? '35px' : isInPortraitMode ? '488px' : '27px',
    }

    const bet = formatMoney(Number(activeBet), currencyHideCents)
    const formattedTotalWin = formatMoney(Number(totalWin), currencyHideCents)

    return (
        <>
            {!hasAwardedFreeBuyBonuses && showRemainingSpinsBanner && (
                <div style={bannerStyles} className="absolute left-0 w-[50%] left-0 right-0 z-50">
                    <div className="flex flex-row items-center justify-start w-[740px] h-[96px] p-4 text-white transform origin-bottom bg-[url('/src/assets/bonus-system/background-infoline.svg')] bg-no-repeat bg-center">
                        <div className="w-auto ml-2">
                            <p className="text-lg text-center font-bold text-yellow-400 leading-none">{currency}</p>
                            <p className="text-[46px] text-center font-bold text-white leading-none">{bet}</p>
                            <p className="text-2xl text-center font-bold text-yellow-400 leading-none">
                                {localization.bet}
                            </p>
                        </div>

                        <div className="w-auto mx-[35px]">
                            <img src={infoLineIcon} alt="Info line icon" />
                        </div>

                        <div className="w-auto">
                            <p className="text-3xl font-bold mb-2">
                                <span className="text-gray-300">{localization.bonusSystem.freeSpinsLeft}:</span>
                                <span className="text-yellow-400 pl-2">{remainingSpins}</span>
                            </p>
                            <p className="text-3xl font-bold">
                                <span className="text-gray-300">{localization.totalWin}:</span>
                                <span className="text-yellow-400 px-2">{formattedTotalWin}</span>
                                <span className="text-gray-300"> {currency}</span>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default RemainingSpinsBanner
