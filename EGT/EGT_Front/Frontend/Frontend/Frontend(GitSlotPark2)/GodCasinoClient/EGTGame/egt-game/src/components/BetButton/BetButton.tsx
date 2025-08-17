import React, { useRef } from 'react'

import betButtonDefaultBg from '@assets/button-betdefault-enabled.svg'
import betButtonActiveBg from '@assets/button-betselected-enabled.svg'

import { useShrinkTextToFit } from '@hooks'
import { SpinButtonSectionStore, useConfigurationStore, useSpinButtonSectionStore } from '@stores'
import clsx from 'clsx'

type ButtonSize = {
    width: string
    height: string
}

interface BetButtonProps {
    label: string
    amount: string
    isActive?: boolean
    onClick?: () => void
    shouldShowCurrency?: boolean
    size?: ButtonSize
    id: string
    className: string
}

const BetButton: React.FC<BetButtonProps> = ({
    label,
    amount,
    isActive,
    onClick,
    shouldShowCurrency = true,
    size = { width: '136px', height: '96px' },
    className,
    id,
}) => {
    const { currency } = useConfigurationStore()
    const textRef = useRef<HTMLButtonElement>(null)
    const { width, height } = size
    const isBetSectionOpened = useSpinButtonSectionStore((state: SpinButtonSectionStore) => state.isBetSectionOpened)

    useShrinkTextToFit({
        refresh: [amount, isBetSectionOpened],
        designFontSize: 46,
        bounds: { width: Number(width.replace('px', '')) - 4 },
        textRef,
    })

    return (
        <button id={id} onClick={onClick} className={className} style={{ width, height }}>
            {/* Background Image */}
            <img
                src={isActive ? betButtonActiveBg : betButtonDefaultBg} // Show active or default background
                alt="Bet Button Background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Currency */}
            {shouldShowCurrency && (
                <span
                    className={clsx(
                        isActive ? 'text-[#FFD100]' : 'text-[#cacaca]',
                        'font-bold text-[18px] leading-[16px] mt-[7px] z-10'
                    )}
                >
                    {currency}
                </span>
            )}

            {/* Amount */}
            <span
                ref={textRef}
                className={clsx(
                    amount === '∞' ? 'mt-[-3px]' : 'mt-[1px]',
                    'font-black text-[46px] leading-[44px] z-10 whitespace-nowrap'
                )}
            >
                {amount}
            </span>

            {/* Label */}
            <span className="text-[#FFD100] font-bold text-[24px] uppercase leading-none mt-0 z-10">{label}</span>
        </button>
    )
}

export default BetButton
