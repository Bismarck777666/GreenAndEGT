import React, { useRef } from 'react'

import betOptionButton from '@assets/side-button-2.svg'
import { useBetSliderStore, useBuyBonusStore, useConfigurationStore, useSpinButtonSectionStore } from '@stores'

import closeButton from '@assets/close-button.svg'
import useOpacityToggle from '@hooks/useOpacityToggle'
import { formatMoney } from '@utils/money'
import clsx from 'clsx'
import { SideButton } from '../'
import { BetButton } from '../../'
import styles from '../SpinButtonSection.module.css'
import {
    BetChooserOptionClickedMessage,
    BetChooserStartsClosingMessage,
    BetChooserStartsOpeningMessage,
    ChangeOpacityComponents,
    GameUIMessageType,
    OpenBetChooserClickedMessage,
    ViewportType,
} from 'game-ui-types'

interface BetOptionButtonProps {
    isActive: boolean
    isInteractive: boolean
    shouldUpdateOpacityWhenInactive?: boolean
}

const BetOptionButton: React.FC<BetOptionButtonProps> = ({
    isActive,
    isInteractive,
    shouldUpdateOpacityWhenInactive,
}) => {
    const buttonConfig = useConfigurationStore().getComponentConfig('BetOptionButton')
    const sectionConfig = useConfigurationStore().getComponentConfig('BetOptionSection')

    const {
        viewport,
        localization,
        currencyHideCents,
        betOptions,
        centsVisibilityMoneyLimit,
        shouldShowCentsOnMoneyLimit,
    } = useConfigurationStore()
    const { isBetSectionOpened, toggleBetSection, close } = useSpinButtonSectionStore()
    const { activeIndex, updateScrollToIndex } = useBetSliderStore()
    const { currentFeatureMultiplier } = useBuyBonusStore()

    const betOptionButtonComponent = useRef<HTMLDivElement | null>(null)

    const maxColumns = viewport === ViewportType.MOBILE_PORTRAIT ? 5 : 7

    useOpacityToggle(ChangeOpacityComponents.BET_OPTION_BUTTON, betOptionButtonComponent)

    const layoutClass =
        betOptions.length >= maxColumns ? `grid grid-cols-${maxColumns}` : 'flex justify-center flex-wrap gap-[12px]'

    const handleButtonClick = (index: number) => {
        close()

        const betChooserOptionClickedMessage: BetChooserOptionClickedMessage = {
            type: GameUIMessageType.BET_CHOOSER_OPTION_CLICKED,
        }

        window.postMessage(betChooserOptionClickedMessage)
        updateScrollToIndex(index)
    }

    const renderBetButtons = () => {
        return betOptions.map((betValue, index) => {
            const amount = betValue * currentFeatureMultiplier
            const shouldHideCents =
                (amount > centsVisibilityMoneyLimit && !shouldShowCentsOnMoneyLimit) || currencyHideCents

            return (
                <div className="m-[5px]" key={index}>
                    <BetButton
                        key={index}
                        label=""
                        amount={formatMoney(amount, shouldHideCents)}
                        isActive={index === activeIndex}
                        onClick={() => handleButtonClick(index)}
                        id={`bet-option-${amount}`}
                        className="relative flex flex-col items-center justify-start text-white uppercase focus:outline-none px-8"
                    />
                </div>
            )
        })
    }

    const onSideButtonClicked = () => {
        const openChooserClickedMessage: OpenBetChooserClickedMessage = {
            type: GameUIMessageType.OPEN_BET_CHOOSER_CLICKED,
        }

        window.postMessage(openChooserClickedMessage, '*')

        if (isBetSectionOpened) {
            const chooserStartsClosingMessage: BetChooserStartsClosingMessage = {
                type: GameUIMessageType.BET_CHOOSER_STARTS_CLOSING,
            }

            window.postMessage(chooserStartsClosingMessage, '*')
        } else {
            const chooserStartsOpeningMessage: BetChooserStartsOpeningMessage = {
                type: GameUIMessageType.BET_CHOOSER_STARTS_OPENING,
            }

            window.postMessage(chooserStartsOpeningMessage, '*')
        }

        toggleBetSection()
    }

    return (
        <div ref={betOptionButtonComponent} className="flex">
            <SideButton
                id="bet-option-button"
                isActive={isActive}
                isInteractive={isInteractive}
                onClick={onSideButtonClicked}
                texture={betOptionButton}
                className={`${isBetSectionOpened ? 'z-[101]' : 'z-[50]'} ${buttonConfig.styles}`}
                shouldUpdateOpacityWhenInactive={shouldUpdateOpacityWhenInactive}
            />
            <div
                className={clsx(
                    styles.modalGradientBorder,
                    'fixed flex flex-col justify-center items-center h-auto w-max',
                    sectionConfig.styles,
                    isBetSectionOpened ? 'z-[101]' : 'hidden'
                )}
                style={{
                    ...sectionConfig.position,
                }}
            >
                <div className="flex w-full my-[12px] items-center">
                    <div className="w-[58px] h-[58px]" />
                    <div className="grow text-white uppercase text-[30px] font-bold text-center">
                        {localization.betOptions}
                    </div>
                    <button onClick={onSideButtonClicked} className="w-[58px] h-[58px]">
                        <img
                            src={closeButton}
                            alt="Close Bet Options Button"
                            className="w-full h-full object-contain"
                        />
                    </button>
                </div>
                <div className={`px-[24px] pb-[24px] ${layoutClass}`}>{renderBetButtons()}</div>
            </div>
        </div>
    )
}

export default BetOptionButton
