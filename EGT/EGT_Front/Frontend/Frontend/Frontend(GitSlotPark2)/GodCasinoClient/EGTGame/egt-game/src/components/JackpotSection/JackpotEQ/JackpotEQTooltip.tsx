import backgroundBronze from '@assets/jackpot-eq/dropdown-bronze.png'
import backgroundSilver from '@assets/jackpot-eq/dropdown-silver.png'
import backgroundGold from '@assets/jackpot-eq/dropdown-gold.png'
import backgroundPlatinum from '@assets/jackpot-eq/dropdown-platinum.png'
import { useShrinkTextToFit } from '@hooks'
import { useConfigurationStore } from '@stores/configurationStore'
import { useJackpotStore } from '@stores/jackpotStore'
import { formatDate } from '@utils/misc'
import { formatMoney } from '@utils/money'
import clsx from 'clsx'
import { JackpotEQLevels, JackpotLevelRomanNumberMap, ViewportType } from 'game-ui-types'
import React, { useEffect, useRef, useState } from 'react'

const backgrounds = {
    [JackpotEQLevels.BRONZE]: backgroundBronze,
    [JackpotEQLevels.SILVER]: backgroundSilver,
    [JackpotEQLevels.GOLD]: backgroundGold,
    [JackpotEQLevels.PLATINUM]: backgroundPlatinum,
}

interface JackpotEQTooltipProps {
    level: JackpotEQLevels
    isActive: boolean
}

/**
 * JackpotEQTooltip Component
 *
 * Also known as JackpotEQDropdown handles the information of last and recent wins by level.
 * Shown only when isActive is true and the tooltip has data.
 */
const JackpotEQTooltip: React.FC<JackpotEQTooltipProps> = ({ level, isActive }) => {
    const toolTipDateSeparator = useJackpotStore((state) => state.toolTipDateSeparator)

    const { currency, viewport, currencyHideCents, localization } = useConfigurationStore()
    const [shouldShow, setShouldShow] = useState(false)

    // Get formatted data
    const jackpotEQStatistics = useJackpotStore((state) => state.jackpotEQStatistics)
    const romanNumber = JackpotLevelRomanNumberMap[level]
    const largestWinnerDate = formatDate(jackpotEQStatistics[`largestWinDateLevel${romanNumber}`], toolTipDateSeparator)
    const winAmountLargestWinner = Number(jackpotEQStatistics[`largestWinLevel${romanNumber}`])
    const lastWinnerDate = formatDate(jackpotEQStatistics[`lastWinDateLevel${romanNumber}`], toolTipDateSeparator)
    let usernameLastWinner = jackpotEQStatistics[`lastWinUserLevel${romanNumber}`]
    const winAmountLastWinner = Number(jackpotEQStatistics[`lastWinLevel${romanNumber}`])
    const numberOfWinners = jackpotEQStatistics[`winsLevel${romanNumber}`]
    const largestWinnerAmountRef = useRef<HTMLSpanElement | null>(null)
    const lastWinAmountRef = useRef<HTMLSpanElement | null>(null)
    const width = viewport === ViewportType.DESKTOP ? 305 : 330

    useEffect(() => {
        setShouldShow(isActive && numberOfWinners > 0)

        // If username is too long use an abbreviated version
        if (usernameLastWinner.length > 25) {
            usernameLastWinner = `${usernameLastWinner.slice(0, 25)}...`
        }
    }, [isActive, jackpotEQStatistics])

    // Use pointer events none when not active so "invisible areas" of the component trigger any toggling of it
    // When active enable pointer events for better user experience to toggle them
    const jackpotTooltipClasses = clsx(
        `jackpot-tooltip-${level.toLowerCase()}`,
        `absolute h-[400px] top-full text-[20px] leading-[24px] whitespace-break-spaces overflow-hidden visibility-hidden opacity-[0] pointer-events-none 
         ${viewport === ViewportType.DESKTOP ? 'left-1/2 -translate-x-1/2' : 'right-0'}`,
        {
            'left-0':
                (viewport === ViewportType.MOBILE_PORTRAIT &&
                    (level === JackpotEQLevels.PLATINUM || level === JackpotEQLevels.SILVER)) ||
                (viewport === ViewportType.MOBILE_LANDSCAPE && level === JackpotEQLevels.PLATINUM),
            'left-[50%] -translate-x-[50%]':
                viewport === ViewportType.MOBILE_LANDSCAPE &&
                (level === JackpotEQLevels.GOLD || level === JackpotEQLevels.SILVER),
            'visibility-visible opacity-[1] pointer-events-auto': shouldShow,
        }
    )

    const contentClasses = clsx('-translate-y-full position-relative w-full h-[348px]', {
        'translate-y-[0]': shouldShow,
    })

    useShrinkTextToFit({
        refresh: [winAmountLargestWinner, shouldShow],
        designFontSize: 24,
        bounds: { width: width * 0.7 },
        textRef: largestWinnerAmountRef,
    })

    useShrinkTextToFit({
        refresh: [winAmountLastWinner, shouldShow],
        designFontSize: 24,
        bounds: { width: width * 0.7 },
        textRef: lastWinAmountRef,
    })

    return (
        <div className={jackpotTooltipClasses} style={{ transition: 'visibility .3s linear,opacity .3s', width }}>
            {/* Make the outer container of the tooltip visible on active, but translate the content of the tooltip to make use of overflow hidden on the parent as a "mask" */}
            <div
                className={contentClasses}
                style={{
                    transition: 'transform 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28)',
                }}
            >
                {/* Background image for the tooltip */}
                <img
                    src={backgrounds[level]}
                    alt={`${level} Tooltip Background`}
                    className="absolute inset-0 w-full h-full object-fill"
                />

                <div className="absolute w-full h-full text-white font-bold pt-[29px] pb-[24px]">
                    {/* Largest Winner Section */}
                    <div className="absolutetop-[24px] w-full px-[12px] flex align-start justify-between">
                        <div className="text-[#B6B6B6]">{localization.largestWinner}</div>
                        <div>{largestWinnerDate}</div>
                    </div>
                    <div className="absolute top-[95px] w-full px-[12px] text-center">
                        <span
                            ref={largestWinnerAmountRef}
                            className="font-black text-[24px] text-nowrap whitespace-nowrap"
                        >
                            {formatMoney(winAmountLargestWinner, currencyHideCents)}
                        </span>
                        <span className="ml-[5px] text-[#B6B6B6]">{currency}</span>
                    </div>
                    {/* Number of Winners Section */}
                    <div className="absolute top-[142px] w-full px-[12px] flex align-start justify-between">
                        <div className="text-[#B6B6B6]">{localization.numberOfWinners}</div>
                        <div>{numberOfWinners}</div>
                    </div>
                    {/* Last Winner Section */}
                    <div className="absolute top-[206px] w-full px-[12px] flex align-start justify-between">
                        <div className="text-[#B6B6B6]">{localization.lastWinner}</div>
                        <div>{lastWinnerDate}</div>
                    </div>
                    <div className="absolute top-[276px] w-full px-[12px] text-[#B6B6B6] text-center">
                        {usernameLastWinner.length > 20
                            ? `${usernameLastWinner.substring(0, 20)}...`
                            : usernameLastWinner}
                    </div>
                    <div className="absolute top-[311px] w-full px-[12px] text-center">
                        <span ref={lastWinAmountRef} className="font-black text-[24px] text-nowrap whitespace-nowrap">
                            {formatMoney(winAmountLastWinner, currencyHideCents)}
                        </span>
                        <span className="ml-[5px] text-[#B6B6B6]">{currency}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JackpotEQTooltip
