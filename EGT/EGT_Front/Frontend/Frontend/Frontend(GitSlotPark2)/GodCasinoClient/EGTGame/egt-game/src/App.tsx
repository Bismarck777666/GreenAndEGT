/// <reference path='../types/storybook.d.ts' />

import React, { useEffect, useMemo, useRef } from 'react'

import {
    BetSlider,
    BuyBonus,
    Compliance,
    CustomResult,
    DoubleChanceButton,
    FreeBuyBonusSystem,
    FreeSpinsBonusSystem,
    Game,
    InfoLine,
    InPlayNotification,
    JackpotSection,
    Navigation,
    PlayerInfo,
    Preview,
    RemainingSpinsBanner,
    ScaledWrapper,
    SpinButtonSection,
} from '@components'

import { useGSAP } from '@gsap/react'
import { useOpacityToggle } from '@hooks'
import {
    useFreeSpinsBonusesStore,
    useBuyBonusStore,
    useComponentStatesStore,
    useConfigurationStore,
    useCustomResultStore,
    useJackpotStore,
    useNavigationStore,
    useSpinButtonSectionStore,
    useFreeBuyBonusStore,
} from '@stores'
import { fadeGSAPAnimation } from '@utils/misc'
import {
    BonusSystemState,
    CurrentGameBonusesMessage,
    GameUIMessageType,
    JackpotPhase,
    SetupMessage,
    ActiveBonusFinishedMessage,
    RemainingFreeSpinsUpdateMessage,
    ToggleLeftHandModeMessage,
    JackpotRecoveryMessage,
    GameUIMessageCommand,
    ChangeOpacityComponents,
    Bonus,
    BonusTypes,
    BuyBonusFeature,
    JackpotEQRecoveryMessage,
} from 'game-ui-types'
import { BonusImages } from '@constants/bonusSystem'
import { getFBBDetails } from '@utils/getFBBDetails'

const App: React.FC = () => {
    const { isHistoryMode, setConfiguration, hasCustomResult, isGameLoaded, setIsGameLoaded } = useConfigurationStore()
    const {
        setBuyBonusConfig,
        setSelectedFeature,
        toggleMultiChoice,
        updateCurrentFeatureMultiplier,
        setHasGuaranteedWin,
        setSelectedFeatureIndex,
    } = useBuyBonusStore()
    const setComponentStates = useComponentStatesStore((state) => state.setComponentStates)
    const { isOpened: isCustomResultOpen } = useCustomResultStore()
    const {
        setIsJackpotSettingActive,
        setJackpotType,
        setJackpotGameState,
        setJackpotPhase,
        setCurrencyHideCentsOnlyInJackpotBoxes,
        setToolTipDateSeparator,
        isJackpotSettingActive: hasJackpot,
        setIsJackpotEQStarted,
        setFreezeIndex,
    } = useJackpotStore()
    const { updateIsLeftHandMode } = useSpinButtonSectionStore()

    const {
        setBonuses: setFSBonuses,
        setTotalWin,
        setHasActiveBonusEnded,
        setHasActiveBonusesLeft,
        setIsEndModalOpened,
        setRemainingSpins,
        setActiveBet,
        setShowRemainingSpinsBanner,
        setBonusSystemState: setFSBonusSystemState,
    } = useFreeSpinsBonusesStore()
    const {
        setBonuses: setFBBonuses,
        setBonusSystemState: setFBBonusSystemState,
        setHasAwardedFreeBuyBonuses,
        setStyles: setFBBStyles,
        setBundleImageName,
    } = useFreeBuyBonusStore()

    const { isMenuOpen } = useNavigationStore()
    const isInStorybook = typeof window !== 'undefined' && !!window.__STORYBOOK_PREVIEW__
    const mainComponents = useRef<HTMLDivElement | null>(null)
    const underNavComponents = useRef<HTMLDivElement | null>(null)
    const overNavComponents = useRef<HTMLDivElement | null>(null)

    useOpacityToggle(ChangeOpacityComponents.EXTERNAL_UI, mainComponents)

    const {
        isBonusSystemComponentActive,
        isBuyBonusComponentActive,
        isComplianceComponentActive,
        isDoubleChanceButtonComponentActive,
        isJackpotCardsComponentActive,
        isMainButtonsComponentActive,
        isPlayerInfoComponentActive,
        isInfoLineComponentActive,
    } = useComponentStatesStore()

    useGSAP(
        () => {
            if (!underNavComponents.current || !overNavComponents.current) return

            fadeGSAPAnimation(!isMenuOpen, [underNavComponents.current, overNavComponents.current])
        },
        { dependencies: [isMenuOpen] }
    )

    const renderMainComponents = useMemo(() => {
        return (
            <>
                <div style={{ display: isCustomResultOpen ? 'none' : 'block' }}>
                    <div ref={underNavComponents}>
                        {!isHistoryMode && <BuyBonus key="buy-bonus" />}
                        {!isHistoryMode && isComplianceComponentActive && <Compliance key="compliance" />}
                        {!isHistoryMode && isDoubleChanceButtonComponentActive && (
                            <DoubleChanceButton key="double-chance" />
                        )}
                        {!isHistoryMode && hasJackpot && isJackpotCardsComponentActive && (
                            <JackpotSection key="jackpot" />
                        )}
                        {!isHistoryMode && isMainButtonsComponentActive && <BetSlider key="bet-slider" />}
                        {!isHistoryMode && isBuyBonusComponentActive && (
                            <FreeBuyBonusSystem key="free-buy-bonus-modal" />
                        )}
                        {!isHistoryMode && isBonusSystemComponentActive && (
                            <FreeSpinsBonusSystem key="free-spins-modal" />
                        )}
                    </div>
                    {!isHistoryMode && isMainButtonsComponentActive && <Navigation key="navigation" />}
                    {!isHistoryMode && isBonusSystemComponentActive && (
                        <RemainingSpinsBanner key="remaining-spins-banner" />
                    )}
                    {!isHistoryMode && isBuyBonusComponentActive && <InPlayNotification key="free-buy-bonus-modal" />}
                </div>
                <div ref={overNavComponents}>
                    {!isHistoryMode && isMainButtonsComponentActive && <SpinButtonSection key="spin-button-section" />}
                    <div style={{ display: isCustomResultOpen ? 'none' : 'block' }}>
                        {!isHistoryMode && isPlayerInfoComponentActive && <PlayerInfo key="player-info" />}
                        {isInfoLineComponentActive && <InfoLine key="info-line" />}
                    </div>
                </div>
            </>
        )
    }, [
        isBonusSystemComponentActive,
        isBuyBonusComponentActive,
        isComplianceComponentActive,
        isDoubleChanceButtonComponentActive,
        isJackpotCardsComponentActive,
        isMainButtonsComponentActive,
        isPlayerInfoComponentActive,
        isInfoLineComponentActive,
        isHistoryMode,
        hasJackpot,
        isCustomResultOpen,
    ])

    useEffect(() => {
        window.loadGameScripts()
    }, [])

    useEffect(() => {
        let bonusFeatures: BuyBonusFeature[] = []

        const handleMessage = (event: MessageEvent) => {
            const rawData = event.data
            const type = rawData.type

            if (event.data?.data?.command === GameUIMessageCommand.START) {
                // TODO: workourd for the case where the ui loading before the game is loaded
                setTimeout(() => {
                    setIsGameLoaded(true)
                }, 700)
            }

            switch (type) {
                case GameUIMessageType.SETUP: {
                    const data = rawData as SetupMessage

                    if (data.componentStates) setComponentStates(data.componentStates)

                    if (data.configuration) {
                        setConfiguration(data.configuration)

                        if (data.configuration.buyBonusConfig) {
                            const { buyBonusConfig, initialFeatureName } = data.configuration
                            const { features, hasGuaranteedWin, shouldTheFeatureStayActive } = buyBonusConfig

                            setBuyBonusConfig(buyBonusConfig)

                            bonusFeatures = features

                            setHasGuaranteedWin(hasGuaranteedWin)

                            if (shouldTheFeatureStayActive) {
                                const currentFeatureIndex = features.findIndex(
                                    (feature: BuyBonusFeature) =>
                                        feature.name === initialFeatureName ||
                                        feature.guaranteedName === initialFeatureName
                                )
                                const currentFeature =
                                    currentFeatureIndex === -1 ? undefined : features[currentFeatureIndex]

                                if (currentFeature && currentFeature.name !== 'NONE') {
                                    const guaranteedMultiplier =
                                        currentFeature.guaranteedName === initialFeatureName
                                            ? (currentFeature.guaranteedMultiplier ?? currentFeature.multiplier)
                                            : currentFeature.multiplier

                                    toggleMultiChoice()

                                    setSelectedFeature(currentFeature)

                                    setSelectedFeatureIndex(currentFeatureIndex)

                                    updateCurrentFeatureMultiplier(guaranteedMultiplier)
                                }
                            }

                            // TODO: this config will be taken from `data.configuration` -> this change will be introduced in the next PR  with the remaining free buy bonus functionalities
                            setFBBStyles({
                                footerAndHeaderBackground: [
                                    data.configuration.buyBonusConfig.layout.headerColors,
                                    '90deg',
                                ],
                                bodyBackground: [data.configuration.buyBonusConfig.layout.bodyColors, '180deg'],
                                bundleBackground: [data.configuration.buyBonusConfig.layout.bodyColors, '180deg'],
                                primaryTextColor: 'white',
                                secondaryTextColor: '#FFCF1F',
                                playBtnColor: '#A6CE39',
                                declineBtnColor: '#D9D9D9',
                                imageName: BonusImages.FREE_BUY_BONUS_MAIN,
                            })
                        }

                        // Jackpot Init
                        const {
                            jackpot,
                            jackpotType,
                            currencyHideCentsOnlyInJackpotBoxes,
                            toolTipDateSeparator,
                            hasInPlayFreeSpins,
                        } = data.configuration

                        if (jackpot !== undefined) setIsJackpotSettingActive(jackpot)

                        if (jackpotType) setJackpotType(jackpotType)

                        if (currencyHideCentsOnlyInJackpotBoxes !== undefined)
                            setCurrencyHideCentsOnlyInJackpotBoxes(currencyHideCentsOnlyInJackpotBoxes)

                        if (toolTipDateSeparator) setToolTipDateSeparator(toolTipDateSeparator)

                        if (hasInPlayFreeSpins !== undefined) setShowRemainingSpinsBanner(hasInPlayFreeSpins)
                    }

                    break
                }

                case GameUIMessageType.CURRENT_GAME_BONUSES: {
                    const data = rawData as CurrentGameBonusesMessage

                    if (!data.bonuses) {
                        return
                    }

                    // FREE SPINS
                    const freeSpins = (data.bonuses as Bonus[]).filter(
                        (bonus: Bonus) => bonus.type === BonusTypes.FREE_SPIN
                    )

                    setFSBonuses(freeSpins)

                    if (freeSpins.length === 1) {
                        setFSBonusSystemState(BonusSystemState.SINGLE_BONUS_INITIAL)
                    } else if (freeSpins.length > 1) {
                        setFSBonusSystemState(BonusSystemState.MULTIPLE_BONUSES_INITIAL)
                    }

                    // FREE BUY BONUS
                    const freeBuyBonuses = (data.bonuses as Bonus[]).filter(
                        (bonus: Bonus) => bonus.type === BonusTypes.FREE_BUY_BONUS
                    )

                    freeBuyBonuses.map((bonus: Bonus) => {
                        if (bonus.freeBuyBonusConfiguration) {
                            const details = getFBBDetails(bonus, bonusFeatures)

                            if (!details) {
                                return
                            }

                            bonus.freeBuyBonusConfiguration.label = details.label
                            bonus.freeBuyBonusConfiguration.imageName = details.imageName
                        }
                    })

                    if (bonusFeatures.length > 1) {
                        setBundleImageName(BonusImages.FREE_BUY_BONUS_BUNDLE)
                    }

                    setHasAwardedFreeBuyBonuses(freeBuyBonuses.length >= 1)
                    setFBBonuses(freeBuyBonuses)

                    if (freeBuyBonuses.length === 1) {
                        setFBBonusSystemState(BonusSystemState.SINGLE_BONUS_INITIAL)
                    } else if (freeBuyBonuses.length > 1) {
                        setFBBonusSystemState(BonusSystemState.MULTIPLE_BONUSES_INITIAL)
                    }

                    break
                }

                case GameUIMessageType.ACTIVE_BONUS_FINISHED: {
                    const data = rawData as ActiveBonusFinishedMessage
                    const { totalWin, hasMoreBonuses } = data

                    if (!isNaN(totalWin)) {
                        setTotalWin(`${totalWin}`)
                    }

                    setHasActiveBonusEnded(true)
                    setHasActiveBonusesLeft(hasMoreBonuses)
                    setIsEndModalOpened(true)
                    setShowRemainingSpinsBanner(false)
                    setFSBonusSystemState(BonusSystemState.END)

                    break
                }

                case GameUIMessageType.REMAINING_FREE_SPINS_UPDATE: {
                    const data = rawData as RemainingFreeSpinsUpdateMessage
                    const { totalWin, remainingSpins, betValue } = data

                    if (!isNaN(totalWin)) {
                        setTotalWin(`${totalWin}`)
                    }

                    setRemainingSpins(Number(remainingSpins))
                    setActiveBet(betValue)
                    setShowRemainingSpinsBanner(true)

                    break
                }

                case GameUIMessageType.TOGGLE_LEFT_HAND_MODE: {
                    const { payload } = rawData as ToggleLeftHandModeMessage

                    updateIsLeftHandMode(payload)
                    break
                }
                case GameUIMessageType.HAS_PENDING_JACKPOT: {
                    setJackpotPhase(JackpotPhase.PENDING)
                    break
                }
                case GameUIMessageType.JACKPOT_RECOVERY: {
                    const { jackpotGameState } = rawData as JackpotRecoveryMessage

                    setJackpotGameState(jackpotGameState)
                    setJackpotPhase(JackpotPhase.RUNNING)
                    break
                }
                case GameUIMessageType.JACKPOT_EQ_RECOVERY: {
                    const { levelIndex } = rawData as JackpotEQRecoveryMessage

                    setFreezeIndex(levelIndex)
                    setIsJackpotEQStarted(true)
                    break
                }
            }
        }

        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    }, [])

    const renderGameComponent = () => {
        if (isInStorybook) {
            return <Preview />
        }

        return <Game />
    }

    return (
        <ScaledWrapper>
            {!isGameLoaded && (
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        zIndex: 100000,
                        backgroundColor: 'black',
                    }}
                ></div>
            )}
            {renderGameComponent()}
            <div ref={mainComponents}>{renderMainComponents}</div>
            {hasCustomResult && <CustomResult />}
        </ScaledWrapper>
    )
}

export default App
