import { useBetSliderStore, useConfigurationStore, useJackpotStore, usePlayerInfoStore } from '@stores'
import React, { useEffect, useRef, useState } from 'react'

import { useGSAP } from '@gsap/react'
import { useOpacityToggle, useScaleToFit, useShrinkTextToFit } from '@hooks'
import gsap from 'gsap'
import { formatMoney } from '@utils/money'
import {
    ChangeOpacityComponents,
    GameUIMessageType,
    PlayerInfoAdditionalWinMoneyMessage,
    PlayerInfoUpdateBalanceMessage,
    PlayerInfoUpdateMoneyColorMessage,
    PlayerInfoUpdateWinAmountAndBalanceMessage,
    PlayerInfoUpdateWinAmountMessage,
    PlayerInfoUpdateWinLabelMessage,
    ViewportType,
} from 'game-ui-types'
import styles from './PlayerInfo.module.css'

const PlayerInfo: React.FC = () => {
    const [shouldApplyMysteryColor, setShouldApplyMysteryColor] = useState(false)
    const [canShowAdditionalWin, setCanShowAdditionalWin] = useState(false)
    const [additionalWinMoney, setAdditionalWinMoney] = useState(0)
    const [isGambleActive, setIsGambleActive] = useState(false)
    const {
        viewport,
        localization,
        currency,
        currencyHideCents,
        getComponentConfig,
        hasExternalBetAmountPlayerInfo,
        hasLastWinPlayerInfoPortrait,
    } = useConfigurationStore()
    const { betsList, activeIndex } = useBetSliderStore()
    const isJackpotStarted = useJackpotStore((state) => state.isJackpotStarted)
    const isJackpotRoundRunning = useJackpotStore((state) => state.isJackpotRoundRunning)
    const hideLastWin = viewport === ViewportType.MOBILE_PORTRAIT && (isJackpotStarted || isJackpotRoundRunning)

    const playerInfoBalanceConfig = getComponentConfig('PlayerInfoBalance')
    const playerInfoBalanceJackpotConfig = getComponentConfig('PlayerInfoBalanceJackpot')
    const playerInfoBalanceGambleConfig = getComponentConfig('PlayerInfoBalanceGamble')

    const playerInfoLastWinConfig = getComponentConfig('PlayerInfoLastWin')
    const playerInfoLastWinGambleConfig = getComponentConfig('PlayerInfoLastWinGamble')
    const playerInfoWrapperClassConfig = getComponentConfig('PlayerInfoWrapperClass')
    const playerInfoLastWinMoneyWrapperConfig = getComponentConfig('PlayerInfoLastWinMoneyWrapper')
    const playerInfoWinLabel = getComponentConfig('PlayerInfoWinLabel')
    const playerInfoCurrencyLabel = getComponentConfig('PlayerInfoCurrencyLabel')

    const shouldUseMobileGambleStyles =
        viewport === ViewportType.MOBILE_PORTRAIT && isGambleActive && !!window.useRedesignedGamble

    const playerInfoExternalBetAmountConfig = getComponentConfig('PlayerInfoExternalBetAmount')
    const playerInfoBalancePosition =
        (isJackpotStarted || isJackpotRoundRunning) && playerInfoBalanceJackpotConfig.position
            ? playerInfoBalanceJackpotConfig.position
            : playerInfoBalanceConfig.position

    const playerInfoBalanceDimensions =
        (isJackpotStarted || isJackpotRoundRunning) && playerInfoBalanceJackpotConfig.dimensions
            ? playerInfoBalanceJackpotConfig.dimensions
            : playerInfoBalanceConfig.dimensions

    const playerInfoBalanceStyle =
        (isJackpotStarted || isJackpotRoundRunning) && playerInfoBalanceJackpotConfig.styles
            ? playerInfoBalanceJackpotConfig.styles
            : playerInfoBalanceConfig.styles

    const {
        balance,
        winAmount,
        winLabel,
        isLastWin,
        updateBalance,
        updateWinAmount,
        updateWinLabel,
        updateIsWinAmountAnimating,
    } = usePlayerInfoStore()
    const winAnimationTimeline = useRef<gsap.core.Timeline | null>(null)
    const balanceAnimationTimeline = useRef<gsap.core.Timeline | null>(null)

    const mysteryColor = 'text-red-600'
    const playerInfoComponent = useRef<HTMLDivElement | null>(null)
    const balanceComponent = useRef<HTMLDivElement | null>(null)
    const balanceContentRef = useRef<HTMLDivElement | null>(null)
    const balanceLabelRef = useRef<HTMLSpanElement | null>(null)
    const balanceAmountRef = useRef<HTMLDivElement | null>(null)

    const winComponent = useRef<HTMLDivElement | null>(null)
    const winContentRef = useRef<HTMLDivElement | null>(null)
    const winLabelRef = useRef<HTMLSpanElement | null>(null)
    const winAmountRef = useRef<HTMLDivElement | null>(null)
    const externalBetAmountComponent = useRef<HTMLDivElement | null>(null)
    const externalBetAmountLabelRef = useRef<HTMLSpanElement | null>(null)
    const externalBetAmountRef = useRef<HTMLDivElement | null>(null)

    useOpacityToggle(ChangeOpacityComponents.PLAYER_INFO, playerInfoComponent)
    useOpacityToggle(ChangeOpacityComponents.LAST_WIN, winComponent)
    useOpacityToggle(ChangeOpacityComponents.BALANCE, balanceComponent)
    useOpacityToggle(ChangeOpacityComponents.EXTERNAL_BET_AMOUNT, externalBetAmountComponent)

    const handleAmountUpdate = (
        timeline: React.MutableRefObject<gsap.core.Timeline | null>,
        {
            isAnimating,
            money,
            shouldAnimate = false,
            startingAmount = 0,
            time = 0,
        }: { isAnimating?: boolean; money: number; shouldAnimate?: boolean; startingAmount?: number; time?: number }
    ) => {
        const isBalanceAmountUpdate = balanceAnimationTimeline === timeline
        const setAmount = isBalanceAmountUpdate ? updateBalance : updateWinAmount

        if (isAnimating) {
            const moneyTween = timeline.current?.getById('moneyTween') || undefined

            if (moneyTween) {
                if (money < moneyTween?.vars.value) {
                    updateIsWinAmountAnimating(false)
                    timeline.current?.progress(1).kill()
                    setAmount(money)
                } else {
                    // replaces the old updateTo() method which is deprecated in gsap3
                    moneyTween!.duration(moneyTween!.duration() - moneyTween!.time()).invalidate()
                    moneyTween!.vars.value = money
                    moneyTween!.restart()
                }
            }
        } else if (shouldAnimate) {
            updateIsWinAmountAnimating(!isBalanceAmountUpdate)
            timeline.current?.clear()
            timeline.current
                ?.to(
                    { value: startingAmount },
                    {
                        id: 'moneyTween',
                        value: money,
                        onUpdate() {
                            setAmount(this.targets()[0].value)
                        },
                    }
                )
                .duration(time)
                .restart()
            timeline.current?.play()
        } else {
            updateIsWinAmountAnimating(false)
            timeline.current?.progress(1).kill()
            setAmount(money)
        }
    }

    const handleBalanceAndWinAmountUpdate = ({
        shouldAnimate,
        balanceMoney,
        startingBalanceAmount = 0,
        startingWinAmount = 0,
        winAmountMoney,
        time = 0,
    }: {
        shouldAnimate?: boolean
        balanceMoney: number
        startingBalanceAmount: number
        startingWinAmount: number
        winAmountMoney: number
        time?: number
    }) => {
        if (!shouldAnimate) {
            updateIsWinAmountAnimating(false)
            updateBalance(balanceMoney)
            updateWinAmount(winAmountMoney)

            return
        }

        updateIsWinAmountAnimating(true)

        winAnimationTimeline.current?.clear()
        balanceAnimationTimeline.current?.clear()

        const balanceAndWinAmounts = {
            balance: startingBalanceAmount,
            win: startingWinAmount,
        }

        const timeline = gsap.timeline({ defaults: { ease: 'none' } })

        timeline.to(balanceAndWinAmounts, {
            duration: time,
            ease: 'none',
            balance: balanceMoney,
            win: winAmountMoney,
            onUpdate: () => {
                updateBalance(balanceAndWinAmounts.balance)
                updateWinAmount(balanceAndWinAmounts.win)
            },
            onComplete: () => {
                timeline.progress(1).kill()
                updateIsWinAmountAnimating(false)
            },
        })

        winAnimationTimeline.current = timeline
        balanceAnimationTimeline.current = timeline
    }

    useGSAP(() => {
        winAnimationTimeline.current = gsap.timeline({ defaults: { ease: 'none' } })
        balanceAnimationTimeline.current = gsap.timeline({ defaults: { ease: 'none' } })

        return () => {
            winAnimationTimeline.current?.kill()
            balanceAnimationTimeline.current?.kill()
        }
    }, [])

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            const rawData = event.data
            const { type } = rawData

            switch (type) {
                case GameUIMessageType.PLAYER_INFO_UPDATE_BALANCE: {
                    const data = rawData as PlayerInfoUpdateBalanceMessage

                    handleAmountUpdate(balanceAnimationTimeline, data)
                    break
                }
                case GameUIMessageType.PLAYER_INFO_UPDATE_WIN_AMOUNT: {
                    const data = rawData as PlayerInfoUpdateWinAmountMessage

                    handleAmountUpdate(winAnimationTimeline, data)
                    break
                }
                case GameUIMessageType.PLAYER_INFO_UPDATE_WIN_AMOUNT_AND_BALANCE: {
                    const data = rawData as PlayerInfoUpdateWinAmountAndBalanceMessage

                    handleBalanceAndWinAmountUpdate(data)
                    break
                }
                case GameUIMessageType.PLAYER_INFO_UPDATE_WIN_LABEL: {
                    const data = rawData as PlayerInfoUpdateWinLabelMessage

                    updateWinLabel(data.value, data.isLastWin ?? false)
                    break
                }
                case GameUIMessageType.PLAYER_INFO_COMPLETE_ANIMATIONS: {
                    // TODO: check for scope
                    // const data = rawData as PlayerInfoCompleteAnimationsMessage
                    // if (data.scope !== GameUIMessageScope.PLAYER_INFO) return

                    winAnimationTimeline.current?.progress(1).kill()
                    balanceAnimationTimeline.current?.progress(1).kill()
                    break
                }
                case GameUIMessageType.PLAYER_INFO_UPDATE_MONEY_COLOR: {
                    const data = rawData as PlayerInfoUpdateMoneyColorMessage

                    setShouldApplyMysteryColor(data.payload.isRed)
                    break
                }
                case GameUIMessageType.PLAYER_INFO_ADDITIONAL_WIN_MONEY: {
                    const data = rawData as PlayerInfoAdditionalWinMoneyMessage

                    setAdditionalWinMoney(data.winAmount)
                    break
                }
                case GameUIMessageType.EQ_FREESPINS_INTRO_ENDED: {
                    setCanShowAdditionalWin(true)
                    break
                }
                case GameUIMessageType.JACKPOT_EQ_ENDED: {
                    setCanShowAdditionalWin(false)
                    break
                }
                case GameUIMessageType.SPIN_BUTTON_SEND_GAMBLE_STATE: {
                    setIsGambleActive(true)
                    break
                }
                case GameUIMessageType.CHANGE_OPACITY_PLAYER_INFO: {
                    setIsGambleActive(false)
                    break
                }
                default:
                    break
            }
        }

        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    }, [])

    const balanceBounds = {
        width: parseInt(playerInfoBalanceDimensions!.width!, 10),
    }

    useShrinkTextToFit({
        refresh: [localization.balance, shouldUseMobileGambleStyles],
        designFontSize: 24,
        bounds: { ...balanceBounds },
        textRef: balanceLabelRef,
        disabled: shouldUseMobileGambleStyles,
    })

    useShrinkTextToFit({
        refresh: [balance, shouldUseMobileGambleStyles],
        designFontSize: 40,
        bounds: { ...balanceBounds },
        textRef: balanceAmountRef,
        disabled: shouldUseMobileGambleStyles,
    })

    const winBounds = {
        width: parseInt(playerInfoLastWinConfig.dimensions!.width!, 10),
    }

    useShrinkTextToFit({
        refresh: [winLabel, shouldUseMobileGambleStyles],
        designFontSize: 24,
        bounds: { ...winBounds },
        textRef: winLabelRef,
        disabled: shouldUseMobileGambleStyles,
    })

    useShrinkTextToFit({
        refresh: [winAmount, shouldUseMobileGambleStyles],
        designFontSize: 60,
        bounds: { ...winBounds },
        textRef: winAmountRef,
        disabled: shouldUseMobileGambleStyles,
    })

    const externalBetAmountBounds = {
        width: parseInt(playerInfoExternalBetAmountConfig.dimensions!.width!, 10) * 0.95, // Allow 5% padding on the sides
    }

    useShrinkTextToFit({
        refresh: [localization.bet],
        designFontSize: 18,
        bounds: { ...externalBetAmountBounds },
        textRef: externalBetAmountLabelRef,
    })

    useShrinkTextToFit({
        refresh: [betsList[activeIndex]],
        designFontSize: 40,
        bounds: { ...externalBetAmountBounds },
        textRef: externalBetAmountRef,
    })

    const balanceScale = useScaleToFit(balanceComponent, balanceContentRef, [balance, shouldUseMobileGambleStyles])
    const lastWinScale = useScaleToFit(winComponent, winContentRef, [winAmount, winLabel, shouldUseMobileGambleStyles])

    const renderBalance = () => {
        return (
            <div
                ref={balanceComponent}
                className={`absolute flex flex-col items-center uppercase font-bold text-nowrap whitespace-nowrap text-center ${playerInfoBalanceStyle}`}
                style={{
                    ...playerInfoBalancePosition,
                    ...playerInfoBalanceDimensions,
                }}
            >
                <span id="balance-label" ref={balanceLabelRef} className="text-[#cacaca] text-[24px] leading-none">
                    {localization.balance}:
                </span>
                <div className={`flex flex-col items-center ${shouldApplyMysteryColor ? mysteryColor : 'text-white'}`}>
                    <div
                        id="balance-amount-field"
                        ref={balanceAmountRef}
                        className="text-[40px] leading-[46px] font-black"
                    >
                        {formatMoney(balance, currencyHideCents)}
                    </div>
                    <div
                        id="balance-currency-field"
                        className={`text-[24px] leading-none ${shouldApplyMysteryColor ? mysteryColor : 'text-[#cacaca]'}`}
                    >
                        {currency}
                    </div>
                </div>
            </div>
        )
    }

    const renderBalanceInGambleMobile = () => {
        return (
            <div
                ref={balanceComponent}
                className={`absolute flex items-center uppercase font-bold text-nowrap whitespace-nowrap text-center ${playerInfoBalanceGambleConfig.styles}`}
                style={{
                    ...playerInfoBalanceGambleConfig.position,
                    ...playerInfoBalanceGambleConfig.dimensions,
                }}
            >
                <div
                    ref={balanceContentRef}
                    style={{
                        transform: `scale(${balanceScale})`,
                        display: 'flex',
                    }}
                >
                    <span id="balance-label" ref={balanceLabelRef} className="text-xl font-bold mr-1 text-[#cacaca]">
                        {localization.balance}:
                    </span>
                    <div
                        className={`flex 'ml-1' items-center ${shouldApplyMysteryColor ? mysteryColor : 'text-white'}`}
                    >
                        <div id="balance-amount-field" ref={balanceAmountRef} className="text-xl font-bold mr-1">
                            {formatMoney(balance, currencyHideCents)}
                        </div>
                        <div
                            id="balance-currency-field"
                            className={`text-xl text-white ml-1 ${shouldApplyMysteryColor ? mysteryColor : 'text-[#cacaca]'}`}
                        >
                            {currency}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    const renderLastWin = () => {
        const hideWinOrLastWin = !hasLastWinPlayerInfoPortrait && isLastWin && viewport === ViewportType.MOBILE_PORTRAIT

        return (
            <div
                ref={winComponent}
                className={`absolute items-center uppercase font-bold text-nowrap whitespace-nowrap text-center ${playerInfoLastWinConfig.styles} ${hideLastWin ? 'hidden' : 'flex'}`}
                style={{
                    ...playerInfoLastWinConfig.position,
                    ...playerInfoLastWinConfig.dimensions,
                }}
            >
                {canShowAdditionalWin && additionalWinMoney !== 0 && (
                    <div id="additional-win-money" className={styles.additionalWinContainer}>
                        +{formatMoney(additionalWinMoney, currencyHideCents)}
                        <div className={styles.currency}>{currency}</div>
                    </div>
                )}

                {!hideWinOrLastWin && (
                    <>
                        <span
                            id="win-label"
                            ref={winLabelRef}
                            className={`text-[#cacaca] text-[24px] leading-none ${playerInfoWinLabel.styles}`}
                        >
                            {winLabel}
                        </span>
                        <div
                            className={`${playerInfoLastWinMoneyWrapperConfig.styles} ${shouldApplyMysteryColor ? mysteryColor : 'text-white'}`}
                        >
                            <div
                                id="win-amount-field"
                                ref={winAmountRef}
                                className="text-[60px] leading-[46px]"
                                style={{ opacity: winAmount === 0 ? 0 : 1 }}
                            >
                                {formatMoney(winAmount, currencyHideCents)}
                            </div>
                            <div
                                id="win-currency-field"
                                className={`text-[24px] leading-none ${shouldApplyMysteryColor ? mysteryColor : 'text-[#cacaca]'} ${playerInfoCurrencyLabel.styles}`}
                                style={{ opacity: winAmount === 0 ? 0 : 1 }}
                            >
                                {currency}
                            </div>
                        </div>
                    </>
                )}
            </div>
        )
    }

    const renderExternalBetAmount = () => {
        return (
            <div
                ref={externalBetAmountComponent}
                className={`absolute items-center uppercase font-bold text-nowrap whitespace-nowrap text-center ${playerInfoExternalBetAmountConfig.styles}`}
                style={{
                    ...playerInfoExternalBetAmountConfig.position,
                    ...playerInfoExternalBetAmountConfig.dimensions,
                }}
            >
                <span
                    id="external-bet-amount-label"
                    ref={externalBetAmountLabelRef}
                    className="text-[#cacaca] text-[18px] leading-[14px]"
                >
                    {localization.bet}:
                </span>
                <div className="flex flex-col items-center text-white">
                    <div
                        id="external-bet-amount-field"
                        ref={externalBetAmountRef}
                        className="text-[40px] leading-[36px] font-black"
                    >
                        {formatMoney(betsList[activeIndex], currencyHideCents)}
                    </div>
                    <div id="external-bet-amount-currency-field" className="text-[16px] leading-[16px] text-[#cacaca]">
                        {currency}
                    </div>
                </div>
            </div>
        )
    }

    const renderLastWinInGambleMobile = () => {
        return (
            <div
                ref={winComponent}
                className={`absolute items-center uppercase font-bold text-nowrap whitespace-nowrap text-center ${playerInfoLastWinGambleConfig.styles} ${hideLastWin ? 'hidden' : 'flex'}`}
                style={{
                    ...playerInfoLastWinGambleConfig.position,
                    ...playerInfoLastWinGambleConfig.dimensions,
                }}
            >
                <div
                    ref={winContentRef}
                    style={{
                        transform: `scale(${lastWinScale})`,
                        display: 'flex',
                    }}
                >
                    {canShowAdditionalWin && additionalWinMoney !== 0 && (
                        <div id="additional-win-money" className={styles.additionalWinContainer}>
                            +{formatMoney(additionalWinMoney, currencyHideCents)}
                            <div className={styles.currency}>{currency}</div>
                        </div>
                    )}
                    <span id="win-label" ref={winLabelRef} className="text-xl font-bold mr-1 text-[#cacaca]">
                        {winLabel}
                    </span>
                    <div className={`flex items-center ml-1 ${shouldApplyMysteryColor ? mysteryColor : 'text-white'}`}>
                        <div
                            id="win-amount-field"
                            ref={winAmountRef}
                            className="text-xl font-bold mr-1"
                            style={{ opacity: winAmount === 0 ? 0 : 1 }}
                        >
                            {formatMoney(winAmount, currencyHideCents)}
                        </div>
                        <div
                            id="win-currency-field"
                            className={`text-xl text-white ml-1 leading-none ${shouldApplyMysteryColor ? mysteryColor : 'text-[#cacaca]'} ${playerInfoCurrencyLabel.styles}`}
                            style={{ opacity: winAmount === 0 ? 0 : 1 }}
                        >
                            {currency}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div ref={playerInfoComponent} className={playerInfoWrapperClassConfig.styles}>
            {shouldUseMobileGambleStyles ? renderBalanceInGambleMobile() : renderBalance()}
            {shouldUseMobileGambleStyles ? renderLastWinInGambleMobile() : renderLastWin()}
            {hasExternalBetAmountPlayerInfo && renderExternalBetAmount()}
        </div>
    )
}

export default PlayerInfo
