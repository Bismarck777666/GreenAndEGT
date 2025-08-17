import { ConfigurationStoreState, useConfigurationStore } from '@stores/configurationStore'
import { useJackpotStore } from '@stores/jackpotStore'
import { SlotContent } from '@utils/Slot'
import React, { useEffect, useRef, useState } from 'react'
import JackpotStatisticsEQ from './JackpotStatisticsEQ'
import { defaultJackpotEQConfig } from './config'
import JackpotEQStatisticsItem from './JackpotEQStatisticsItem'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
    EQLevelReachedMessage,
    GameUIMessageScope,
    GameUIMessageType,
    JackpotEQIndexLevelMap,
    JackpotEQLevels,
    ViewportType,
} from 'game-ui-types'

/**
 * JackpotEQSection Component
 *
 * Handles rendering of all egypt quest.
 */
const JackpotEQSection: React.FC = () => {
    const viewport = useConfigurationStore((state: ConfigurationStoreState) => state.viewport)
    const jackpotEQSectionConfig = useConfigurationStore().getComponentConfig('JackpotEQSection')
    const isJackpotEQRunning = useJackpotStore((state) => state.isJackpotEQStarted)
    const freezeIndex = useJackpotStore((store) => store.freezeIndex)
    const [isSwapAnimationCompleted, setIsSwapAnimationCompleted] = useState(true)
    const [activeLevelIndex, setActiveLevelIndex] = useState(freezeIndex)
    const [isIntroInProgress, setIsIntroInProgress] = useState(false)

    const shouldSetEQTopStatisticsPosition =
        isJackpotEQRunning &&
        !isIntroInProgress &&
        isSwapAnimationCompleted &&
        viewport !== ViewportType.MOBILE_PORTRAIT

    const [showTooltipLevel, setShowTooltipLevel] = useState<JackpotEQLevels | null>(null)
    const slotTopRef = useRef<HTMLDivElement>(null)

    const handleClick = (level: JackpotEQLevels) => {
        if (level === showTooltipLevel) setShowTooltipLevel(null)
        else setShowTooltipLevel(level)
    }

    const handleMouseOver =
        viewport !== ViewportType.DESKTOP
            ? undefined
            : (level: JackpotEQLevels) => {
                  setShowTooltipLevel(level)
              }

    const handleMouseOut =
        viewport !== ViewportType.DESKTOP
            ? undefined
            : () => {
                  setShowTooltipLevel(null)
              }

    const getEQTopStatisticsTranslateX = () => (viewport === ViewportType.DESKTOP ? 480 : 356)

    useEffect(() => {
        if (slotTopRef.current) {
            slotTopRef.current.style.transform = `translateX(${shouldSetEQTopStatisticsPosition ? getEQTopStatisticsTranslateX() : 0}px)`
        }
    }, [shouldSetEQTopStatisticsPosition])

    useGSAP(() => {
        const handleEqFreespinsIntroEnded = () => {
            if (slotTopRef.current) {
                gsap.set(slotTopRef.current, { x: 0 })
                gsap.to(slotTopRef.current, {
                    x: getEQTopStatisticsTranslateX(),
                    duration: 1,
                    ease: 'power2.easeInOut',
                    onComplete: () => {
                        setIsSwapAnimationCompleted(true)
                    },
                })
            } else {
                setIsSwapAnimationCompleted(true)
            }
        }

        const handleMessage = (event: MessageEvent) => {
            const rawData = event.data
            const { type, scope } = rawData

            if (scope !== GameUIMessageScope.JACKPOT_EQ) {
                return
            }

            switch (type) {
                case GameUIMessageType.EQ_FREESPINS_INTRO_STARTED: {
                    setIsIntroInProgress(true)
                    setIsSwapAnimationCompleted(false)
                    break
                }
                case GameUIMessageType.EQ_LEVEL_REACHED: {
                    const data = rawData as EQLevelReachedMessage

                    setActiveLevelIndex(data.levelIndex)
                    break
                }
                case GameUIMessageType.JACKPOT_EQ_ENDED: {
                    setActiveLevelIndex(-1)
                    setIsSwapAnimationCompleted(false)
                    break
                }
                case GameUIMessageType.EQ_FREESPINS_INTRO_ENDED: {
                    setIsIntroInProgress(false)
                    handleEqFreespinsIntroEnded()
                    break
                }
            }
        }

        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    })

    const platinumItem = (
        <JackpotEQStatisticsItem
            type={JackpotEQLevels.PLATINUM}
            onClick={handleClick}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            isTooltipActive={showTooltipLevel === JackpotEQLevels.PLATINUM}
            isPanelActive={
                activeLevelIndex !== null &&
                JackpotEQIndexLevelMap[activeLevelIndex as keyof typeof JackpotEQIndexLevelMap] ===
                    JackpotEQLevels.PLATINUM
            }
        />
    )

    const goldItem = (
        <JackpotEQStatisticsItem
            type={JackpotEQLevels.GOLD}
            onClick={handleClick}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            isTooltipActive={showTooltipLevel === JackpotEQLevels.GOLD}
            isPanelActive={
                activeLevelIndex !== null &&
                JackpotEQIndexLevelMap[activeLevelIndex as keyof typeof JackpotEQIndexLevelMap] === JackpotEQLevels.GOLD
            }
        />
    )

    const silverItem = (
        <JackpotEQStatisticsItem
            type={JackpotEQLevels.SILVER}
            onClick={handleClick}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            isTooltipActive={showTooltipLevel === JackpotEQLevels.SILVER}
            isPanelActive={
                activeLevelIndex !== null &&
                JackpotEQIndexLevelMap[activeLevelIndex as keyof typeof JackpotEQIndexLevelMap] ===
                    JackpotEQLevels.SILVER
            }
        />
    )

    const bronzeItem = (
        <JackpotEQStatisticsItem
            type={JackpotEQLevels.BRONZE}
            onClick={handleClick}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            isTooltipActive={showTooltipLevel === JackpotEQLevels.BRONZE}
            isPanelActive={
                activeLevelIndex !== null &&
                JackpotEQIndexLevelMap[activeLevelIndex as keyof typeof JackpotEQIndexLevelMap] ===
                    JackpotEQLevels.BRONZE
            }
        />
    )

    const topSlotContent = (
        <SlotContent slot="top">
            {viewport !== ViewportType.MOBILE_PORTRAIT ? (
                <div ref={slotTopRef} style={{ display: 'flex' }}>
                    {platinumItem}
                    {goldItem}
                </div>
            ) : (
                <>
                    {platinumItem}
                    {goldItem}
                </>
            )}
        </SlotContent>
    )

    const bottomSlotContent = (
        <SlotContent slot="bottom">
            {silverItem}
            {bronzeItem}
        </SlotContent>
    )

    return (
        <>
            <JackpotStatisticsEQ globalConfig={jackpotEQSectionConfig} config={defaultJackpotEQConfig}>
                {topSlotContent}
                {bottomSlotContent}
            </JackpotStatisticsEQ>

            {isJackpotEQRunning}

            {viewport !== ViewportType.DESKTOP && showTooltipLevel && (
                <div className="overlay w-full h-full top-0 left-0 fixed" onClick={() => setShowTooltipLevel(null)} />
            )}
        </>
    )
}

export default JackpotEQSection
