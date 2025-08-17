import React, { useState, useEffect } from 'react'
import clsx from 'clsx'

import { BonusModal, BonusModalHeader, BonusModalBody, BonusModalFooter } from '@components'
import { buildGradientStyle } from '@utils/buildGradientStyle'
import { buildGradientBorderStyle } from '@utils/buildGradientBorderStyle'

import { useConfigurationStore, useBetSliderStore, usePlayerInfoStore, useBuyBonusStore } from '@stores'

import buyButton from '@assets/buy-bonus/button-buy-enabled.svg'
import toggleCircle from '@assets/buy-bonus/toggle-circle.svg'
import {
    BuyBonusAtlasMapMessage,
    BuyBonusConfirmButtonClickedMessage,
    BuyBonusDecreaseButtonClickedMessage,
    BuyBonusFeature,
    BuyBonusIncreaseButtonClickedMessage,
    BuyBonusMessages,
    BuyBonusRejectedMessage,
    EngineBetSliderSetScrollingIndexMessage,
    GameUIMessageScope,
    GameUIMessageType,
    ViewportType,
} from 'game-ui-types'
import { ArrowButtonState, ArrowButtonType } from '@constants/buyBonus.ts'
import { buildAtlasImageStyles } from '@utils/buildAtlasImageStyles'
import { useScaleToFit } from '@hooks'
import { formatMoney } from '@utils/money'

interface BuyBonusModalProps {
    isOpen: boolean
    onClose: () => void
}

const BuyBonusModal: React.FC<BuyBonusModalProps> = ({ isOpen, onClose }) => {
    const { betsList, activeIndex, updateScrollToIndex } = useBetSliderStore()
    const {
        currency,
        localization,
        viewport,
        currencyHideCents,
        buyBonusConfig: { shouldTheFeatureStayActive },
    } = useConfigurationStore()
    const { balance } = usePlayerInfoStore()
    const {
        findElementByImageName,
        buyBonusConfig: { maxBet, layout, choiceCount, features },
        setSelectedFeature,
        toggleMultiChoice,
        updateCurrentFeatureMultiplier,
        hasGuaranteedWin,
        selectedFeatureIndex,
        preloadImages,
        addAtlasMap,
        setSelectedFeatureIndex,
    } = useBuyBonusStore()

    const [isGuaranteedWinEnabled, setIsGuaranteedWinEnabled] = useState(false)
    const [isForceGuaranteedWinEnabled, setIsForceGuaranteedWinEnabled] = useState(false) // when click on the last option
    const [activeBetIndex, setActiveBetIndex] = useState(activeIndex)

    const [rightArrowState, setRightArrowState] = useState(ArrowButtonState.ENABLED)
    const [leftArrowState, setLeftArrowState] = useState(ArrowButtonState.ENABLED)
    const [isRightArrowDisabled, setIsRightArrowDisabled] = useState(false)
    const [isLeftArrowDisabled, setIsLeftArrowDisabled] = useState(false)
    const [confirmButtonDisabled, setConfirmButtonDisabled] = useState(false)

    const activeBet = betsList[activeBetIndex]

    const featureOptionRef = React.useRef<HTMLDivElement>(null)
    const featureOptionPortraitRef = React.useRef<HTMLDivElement>(null)
    const featureAmountRef = React.useRef<HTMLDivElement>(null)

    const scrollRef = React.useRef<HTMLDivElement | null>(null)

    const isMultiChoice = choiceCount > 1
    const shouldAddScroll = features.length > 3

    const portraitViewport = viewport === ViewportType.MOBILE_PORTRAIT

    const allSymbolStyles = buildGradientStyle(layout.allSymbolsBackgroundColors)
    const isGuaranteed = isGuaranteedWinEnabled || isForceGuaranteedWinEnabled

    const guaranteedWinBgStyle = buildGradientStyle(layout.guaranteedWinBackgroundColors, 'to bottom')
    const guaranteedWinActiveBgStyle = buildGradientStyle(layout.activeGuaranteedWinBackgroundColors, 'to bottom')
    const guaranteedWinBaseClasses =
        'bg-gradient-to-b rounded-[10px] text-center p-1 transition-all ease-in-out duration-350 mt-[20px]'
    const guaranteedWinBorderStyles = buildGradientBorderStyle(['#FFA146', '#FFF089', '#FFA146'], 2, 50)
    const togglePositionClasses = clsx(
        'absolute top-[6px] left-[6px] transition-all ease-in-out duration-200',
        isGuaranteed ? 'left-[calc(100%-6px)] -translate-x-full' : 'translate-x-0'
    )
    const toggleBgStyle = buildGradientStyle(
        isGuaranteed ? ['#306611', '#52AF1C'] : layout.guaranteedWinToggleBackgroundColors
    )

    const symbolBorderColors = ['#FFA146', '#FFF089', '#FFA146']
    const symbolOptionWidth = portraitViewport ? '100%' : '240px'
    const symbolOptionHeight = portraitViewport ? '180px' : '290px'

    const betAmountBgStyle = buildGradientStyle(layout.amountInputBackgroundColors)

    const modalBodyPadding = !isMultiChoice ? '0 0 24px' : portraitViewport ? '20px 40px' : '14px 20px'

    const handleMessage = (event: MessageEvent) => {
        const { scope, type } = event.data

        if (scope !== GameUIMessageScope.BUY_BONUS) {
            return
        }

        if (type === GameUIMessageType.BUY_BONUS_SEND_BUY_BONUS_ATLAS_MAP) {
            const data: BuyBonusAtlasMapMessage = event.data

            addAtlasMap(data.atlasMap)
            preloadImages(Object.keys(data.atlasMap))
        }
    }

    const ref = viewport === ViewportType.MOBILE_PORTRAIT ? featureOptionPortraitRef : featureOptionRef
    const scale = useScaleToFit(ref, featureAmountRef, [activeBet, viewport, isOpen])

    useEffect(() => {
        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    }, [])

    const isBetAllowed = (bet: number) => {
        return balance >= bet && bet <= maxBet
    }

    useEffect(() => {
        setActiveBetIndex(activeIndex)
    }, [activeIndex])

    useEffect(() => {
        if (betsList.length <= 0) return

        const feature = features[selectedFeatureIndex]
        const multiplier = isGuaranteedWinEnabled
            ? (feature.guaranteedMultiplier ?? feature.multiplier)
            : feature.multiplier

        const bet = betsList[activeBetIndex] * multiplier

        setConfirmButtonDisabled(!isBetAllowed(bet))

        if (activeBetIndex <= 0) {
            setIsLeftArrowDisabled(true)
            setLeftArrowState(ArrowButtonState.DISABLED)
        } else {
            setIsLeftArrowDisabled(false)
            setLeftArrowState(ArrowButtonState.ENABLED)
        }

        if (activeBetIndex >= betsList.length - 1) {
            setIsRightArrowDisabled(true)
            setRightArrowState(ArrowButtonState.DISABLED)

            setIsLeftArrowDisabled(false)
            setLeftArrowState(ArrowButtonState.ENABLED)
        } else {
            setIsRightArrowDisabled(false)
            setRightArrowState(ArrowButtonState.ENABLED)
        }
    }, [balance, betsList, activeBetIndex, selectedFeatureIndex, isGuaranteed])

    useEffect(() => {
        if (!isOpen || viewport !== ViewportType.DESKTOP || !scrollRef.current) return

        const scrollContainer = scrollRef.current

        const handleWheel = (e: Event) => {
            const wheelEvent = e as WheelEvent

            if (wheelEvent.deltaY !== 0) {
                e.preventDefault()
                scrollContainer.scrollLeft += wheelEvent.deltaY
            }
        }

        scrollContainer.addEventListener('wheel', handleWheel, { passive: false })

        return () => {
            scrollContainer.removeEventListener('wheel', handleWheel)
        }
    }, [isOpen, viewport])

    const handleConfirmButtonClicked = () => {
        const selectedFeatureName = isGuaranteedWinEnabled
            ? (features[selectedFeatureIndex].guaranteedName ?? features[selectedFeatureIndex].name)
            : features[selectedFeatureIndex].name

        const setScrollingIndexMessage: EngineBetSliderSetScrollingIndexMessage = {
            type: GameUIMessageType.BET_SLIDER_SET_SCROLLING_INDEX, // TODO: rename engine message to separate from game ui message
            currentBetIndex: activeBetIndex,
            shouldPositionList: true,
        }

        window.postMessage(setScrollingIndexMessage)
        updateScrollToIndex(activeBetIndex)

        if (isMultiChoice && shouldTheFeatureStayActive) {
            const multiplier = isGuaranteedWinEnabled
                ? (features[selectedFeatureIndex].guaranteedMultiplier ?? features[selectedFeatureIndex].multiplier)
                : features[selectedFeatureIndex].multiplier

            toggleMultiChoice()

            updateCurrentFeatureMultiplier(multiplier)
        }

        const confirmButtonClickedMessage: BuyBonusConfirmButtonClickedMessage = {
            type: GameUIMessageType.BUY_BONUS_CONFIRM_BUTTON_CLICKED,
            selectedFeatureIndex,
            betIndex: activeBetIndex,
            selectedFeatureName,
            scope: GameUIMessageScope.BUY_BONUS,
        }

        window.postMessage(confirmButtonClickedMessage)

        setActiveBetIndex(activeIndex)

        onClose()
    }

    const handleGuaranteedButtonClicked = () => {
        setIsGuaranteedWinEnabled(!isGuaranteedWinEnabled)
    }

    const handleBuyBonusRejected = () => {
        const buyBonusRejectedMessage: BuyBonusRejectedMessage = { type: BuyBonusMessages.BUY_BONUS_REJECTED }

        window.postMessage(buyBonusRejectedMessage)

        setActiveBetIndex(activeIndex)

        onClose()
    }

    const handleRightArrowPointerUp = () => {
        if (isRightArrowDisabled) return

        setRightArrowState(ArrowButtonState.ENABLED)

        setLeftArrowState(ArrowButtonState.ENABLED)
        setIsLeftArrowDisabled(false)
        setActiveBetIndex((prevIndex) => prevIndex + 1)

        const increaseButtonClickedMessage: BuyBonusIncreaseButtonClickedMessage = {
            type: GameUIMessageType.BUY_BONUS_INCREASE_BUTTON_CLICKED,
        }

        window.postMessage(increaseButtonClickedMessage)
    }

    const handleRightArrowPointerDown = () => {
        if (isRightArrowDisabled) return

        setRightArrowState(ArrowButtonState.PRESSED)
    }

    const handleRightArrowPointerEnter = () => {
        if (isRightArrowDisabled) return

        setRightArrowState(ArrowButtonState.HOVER)
    }

    const handleRightArrowPointerOut = () => {
        if (viewport !== ViewportType.DESKTOP) return

        setRightArrowState(isRightArrowDisabled ? ArrowButtonState.DISABLED : ArrowButtonState.ENABLED)
    }

    const handleLeftArrowPointerUp = () => {
        if (isLeftArrowDisabled) return

        setLeftArrowState(ArrowButtonState.ENABLED)
        setRightArrowState(ArrowButtonState.ENABLED)
        setIsRightArrowDisabled(false)

        setActiveBetIndex((prevIndex) => prevIndex - 1)

        const decreaseButtonClickedMessage: BuyBonusDecreaseButtonClickedMessage = {
            type: GameUIMessageType.BUY_BONUS_DECREASE_BUTTON_CLICKED,
        }

        window.postMessage(decreaseButtonClickedMessage)
    }

    const handleLeftArrowPointerDown = () => {
        if (isLeftArrowDisabled) return

        setLeftArrowState(ArrowButtonState.PRESSED)
    }

    const handleLeftArrowPointerEnter = () => {
        if (isLeftArrowDisabled) return

        setLeftArrowState(ArrowButtonState.HOVER)
    }

    const handleLeftArrowPointerOut = () => {
        if (viewport !== ViewportType.DESKTOP) return

        setLeftArrowState(isLeftArrowDisabled ? ArrowButtonState.DISABLED : ArrowButtonState.ENABLED)
    }

    const handleSelectedFeatureIndexClick = (index: number) => {
        setSelectedFeatureIndex(index)

        setSelectedFeature(features[index])

        setIsForceGuaranteedWinEnabled(features[index].guaranteedName === undefined)
    }

    const renderFeatureOption = (feature: BuyBonusFeature, index: number) => {
        const isSelected = index === selectedFeatureIndex
        const symbolBackgroundStyles = buildGradientStyle(
            isSelected ? layout.activeSymbolBackgroundColors : layout.symbolBackgroundColors,
            'to bottom'
        )
        const imageData = findElementByImageName(`buy-bonus-image-card-0${index + 1}.png`)

        const multiplier = isGuaranteedWinEnabled
            ? (feature.guaranteedMultiplier ?? feature.multiplier)
            : feature.multiplier
        const amount = activeBet * multiplier
        const isDisabled = amount > balance || amount > maxBet

        return (
            <div
                ref={featureOptionRef}
                key={index}
                style={{
                    ...buildGradientBorderStyle(symbolBorderColors, isSelected ? 5 : 2),
                    width: symbolOptionWidth,
                    height: symbolOptionHeight,
                    pointerEvents: isDisabled ? 'none' : 'auto',
                }}
                onClick={() => handleSelectedFeatureIndexClick(index)}
                className={clsx(
                    'cursor-pointer box-border rounded-[10px] w-full touch-manipulation',
                    portraitViewport && 'mb-5 last:mb-0'
                )}
            >
                {isDisabled && (
                    <div
                        style={{
                            position: 'absolute',
                            width: '100%',
                            top: '0px',
                            left: '0px',
                            height: '100%',
                            backgroundColor: '#7F7F7F',
                            opacity: 0.4,
                            borderRadius: '10px',
                            touchAction: 'manipulation',
                        }}
                    ></div>
                )}
                <div
                    style={{
                        ...symbolBackgroundStyles,
                        flexDirection: portraitViewport ? 'row' : 'column',
                    }}
                    className={clsx(
                        'h-full bg-gradient-to-b rounded-[8px] flex overflow-hidden items-center touch-manipulation'
                    )}
                >
                    <div
                        className={clsx(
                            'mb-[6px] flex items-center justify-center w-[240px] touch-manipulation',
                            portraitViewport ? 'mr-[20px] h-full' : 'h-[180px]'
                        )}
                    >
                        <div
                            style={{
                                ...(imageData ? buildAtlasImageStyles(imageData.atlasName, imageData.value) : {}),
                                backgroundSize: 'auto',
                                touchAction: 'manipulation',
                            }}
                            className="w-full h-full object-cover rounded-t-[8px]"
                        />
                    </div>
                    <div
                        ref={featureOptionPortraitRef}
                        className={clsx(
                            'leading-[100%] font-medium text-center uppercase touch-manipulation flex flex-col justify-between',
                            portraitViewport
                                ? 'h-full w-[380px] flex flex-col items-start justify-between pt-5 pb-4 text-[36px]'
                                : 'h-[96px] text-[24px]'
                        )}
                    >
                        <div
                            style={{
                                color: isSelected
                                    ? (layout.selectedSymbolLabelColor ?? layout.symbolLabelColor)
                                    : layout.symbolLabelColor,
                            }}
                            className={clsx(
                                'font-semibold touch-manipulation',
                                !portraitViewport && 'h-[56px] flex items-center justify-center'
                            )}
                        >
                            {feature.label}
                        </div>
                        <div
                            ref={featureAmountRef}
                            style={{
                                zoom: scale,
                            }}
                            className="font-medium touch-manipulation overflow-hidden whitespace-nowrap"
                        >
                            <span
                                className={clsx(
                                    'leading-none font-black touch-manipulation',
                                    portraitViewport ? 'text-[60px]' : 'text-[40px]'
                                )}
                            >
                                {formatMoney(amount, currencyHideCents)}
                            </span>
                            {currency}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const setArrowButtonBackgroundByState = (state: ArrowButtonState, type: ArrowButtonType) => {
        const buttonSourceData =
            findElementByImageName(`button-${type}-${state}.svg`) ||
            findElementByImageName(`button-${type}-${state}.png`)

        if (!buttonSourceData) {
            return
        }

        return buildAtlasImageStyles(buttonSourceData.atlasName, buttonSourceData.value)
    }

    const renderGuaranteedWinSection = () => {
        const isGuaranteedWinActive = features[selectedFeatureIndex].guaranteedName !== undefined

        return (
            <div
                style={{
                    ...(isGuaranteed ? guaranteedWinActiveBgStyle : guaranteedWinBgStyle),
                    pointerEvents: isGuaranteedWinActive ? 'auto' : 'none',
                    opacity: isGuaranteedWinActive ? 1 : 0.5,
                }}
                className={guaranteedWinBaseClasses}
            >
                <div className="inline-flex items-center">
                    <span
                        className={clsx(
                            'mr-6 text-[38px] leading-[48px] font-bold',
                            isGuaranteed ? 'text-[#FFE365]' : 'text-[#FFC865]'
                        )}
                    >
                        {localization.bonusSystem.guaranteedWin}
                    </span>
                    <div style={guaranteedWinBorderStyles} className="box-border rounded-[50px]">
                        <div
                            style={toggleBgStyle}
                            className="relative w-[132px] h-[62px] bg-gradient-to-r rounded-[50px] transition-all ease-in-out duration-350 cursor-pointer"
                            onClick={handleGuaranteedButtonClicked}
                        >
                            <img src={toggleCircle} className={togglePositionClasses} alt="GUARANTEED WIN toggle" />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const renderMultiChoiceSection = () => {
        return (
            <div className={'flex justify-center'}>
                <div
                    style={{
                        ...allSymbolStyles,
                        padding: portraitViewport ? '18px' : '10px',
                    }}
                    className={clsx(
                        'flex flex-col rounded-[16px] touch-manipulation',
                        portraitViewport ? 'mb-[20px] w-full' : 'mb-[14px]',
                        shouldAddScroll && portraitViewport && 'h-[666px]',
                        !portraitViewport && shouldAddScroll && 'w-[836px]'
                    )}
                >
                    <div
                        ref={scrollRef}
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                        }}
                        className={clsx(
                            'flex justify-between gap-x-[14px] touch-manipulation overflow-scroll',
                            portraitViewport ? 'flex-col' : 'mb-[0px]',
                            !portraitViewport && shouldAddScroll && 'w-[808px]'
                        )}
                    >
                        {features.map((feature, index) => renderFeatureOption(feature, index))}
                    </div>
                    {hasGuaranteedWin && renderGuaranteedWinSection()}
                </div>
            </div>
        )
    }

    // TODO: should the feature name translations come from the buy bonus configuration or from localization
    const renderSingleChoiceSection = () => {
        const imageData = findElementByImageName('buy-bonus-image-card.png')
        const { labelColor, moneyColor } = layout
        const amount = activeBet * features[selectedFeatureIndex].multiplier

        return (
            <div className="pb-2.5">
                {imageData && (
                    <div className="mb-2.5">
                        <div style={buildAtlasImageStyles(imageData.atlasName, imageData.value)} />
                    </div>
                )}
                <div className="text-4xl leading-none uppercase text-center">
                    <div
                        className="mb-1 font-semibold [text-shadow:0_2px_2px_rgba(0,0,0,0.8)]"
                        style={{ color: labelColor }}
                    >
                        {features[selectedFeatureIndex].label}
                    </div>
                    <div
                        className="text-6xl font-black flex items-baseline justify-center"
                        style={{ color: moneyColor }}
                    >
                        <div>{formatMoney(amount, currencyHideCents)}</div>
                        <div className="font-medium ml-[5px] text-[36px]">{currency}</div>
                    </div>
                </div>
            </div>
        )
    }

    const headerGradientStyle = buildGradientStyle(layout.headerColors)
    const bodyGradientStyle = buildGradientStyle(layout.bodyColors, 'to bottom')
    const footerGradientStyle = buildGradientStyle(layout.footerColors)

    return (
        <BonusModal isOpen={isOpen} onClose={handleBuyBonusRejected} showCloseIcon={true} width={layout.modalWidth}>
            <BonusModalHeader gradientStyle={headerGradientStyle}>
                <span className="text-[40px] font-bold uppercase" style={{ color: layout.headerLabelColor }}>
                    {localization.bonusSystem.buyBonus}
                </span>
            </BonusModalHeader>

            <BonusModalBody gradientStyle={bodyGradientStyle}>
                <div style={{ padding: modalBodyPadding }}>
                    {isMultiChoice ? renderMultiChoiceSection() : renderSingleChoiceSection()}
                    <div className={clsx('flex items-center justify-center')}>
                        <button
                            disabled={isLeftArrowDisabled}
                            onPointerDown={handleLeftArrowPointerDown}
                            onPointerUp={handleLeftArrowPointerUp}
                            onPointerEnter={handleLeftArrowPointerEnter}
                            onPointerOut={handleLeftArrowPointerOut}
                            style={{
                                ...setArrowButtonBackgroundByState(leftArrowState, ArrowButtonType.DECREASE),
                                marginRight: '10px',
                            }}
                        ></button>
                        <div className="p-[4px] rounded-[18px] bg-gradient-to-r from-[#AB540C] via-[#FFF2B4] to-[#AB540C] inline-block">
                            <div
                                style={{ ...betAmountBgStyle }}
                                className="w-[300px] h-[115px] flex flex-col items-center justify-center rounded-[18px] uppercase"
                            >
                                <span className="mb-[10px] text-[18px] leading-[16px] font-bold text-[#FFD100]">
                                    {currency}
                                </span>
                                <span className="mb-2 text-[46px] leading-none font-black">
                                    {formatMoney(activeBet, currencyHideCents)}
                                </span>
                                <span className="text-[24px] leading-[24px] font-bold text-[#FFD100]">
                                    {localization.bet}
                                </span>
                            </div>
                        </div>
                        <button
                            disabled={isRightArrowDisabled}
                            onPointerDown={handleRightArrowPointerDown}
                            onPointerUp={handleRightArrowPointerUp}
                            onPointerEnter={handleRightArrowPointerEnter}
                            onPointerOut={handleRightArrowPointerOut}
                            style={{
                                ...setArrowButtonBackgroundByState(rightArrowState, ArrowButtonType.INCREASE),
                                marginLeft: '10px',
                            }}
                        ></button>
                    </div>
                </div>
            </BonusModalBody>

            <BonusModalFooter gradientStyle={footerGradientStyle}>
                <button className="mt-[10px]" disabled={confirmButtonDisabled} onClick={handleConfirmButtonClicked}>
                    <div className={`relative  ${confirmButtonDisabled && 'opacity-50'}`}>
                        <img src={buyButton} alt="Buy Bonus button" className="mx-auto" />
                        <div
                            className="absolute top-[50%] left-[50%] text-white font-bold text-3xl w-full"
                            style={{
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            {localization.bonusSystem.buy}
                        </div>
                    </div>
                </button>
                <div
                    className="text-[24px] leading-none font-bold mb-[8px] flex items-baseline justify-center"
                    style={{ color: layout.balanceColor }}
                >
                    {`${localization.balance}: `}
                    <span className="text-[40px] leading-1 font-black mx-[8px]">
                        {formatMoney(balance, currencyHideCents)}
                    </span>
                    {currency}
                </div>
            </BonusModalFooter>
        </BonusModal>
    )
}

export default BuyBonusModal
