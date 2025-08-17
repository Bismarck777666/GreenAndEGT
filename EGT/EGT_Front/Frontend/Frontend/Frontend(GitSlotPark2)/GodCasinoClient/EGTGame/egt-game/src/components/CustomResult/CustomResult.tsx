import customResultTexture from '@assets/ladybug_1.png'
import { useConfigurationStore, useCustomResultStore } from '@stores'
import { usePerformanceMetrics } from '@hooks'
import React, { useEffect, useState } from 'react'

import { withAutoBlur } from '../../utils/misc'
import {
    CustomResultOpenButtonClickMessage,
    CustomResultToggleVisibilityMessage,
    GameUIMessageScope,
    GameUIMessageType,
} from 'game-ui-types'

const CustomResult: React.FC = () => {
    const updateIsOpened = useCustomResultStore((state) => state.updateIsOpened)
    const isOpened = useCustomResultStore((state) => state.isOpened)
    const [isVisible, setIsVisible] = useState(true)
    const { styles, position } = useConfigurationStore().getComponentConfig('CustomResult')

    const { drawCalls, fps } = usePerformanceMetrics()

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.shiftKey && (e.key === 'D' || e.key === 'd')) {
                e.preventDefault()
                setIsVisible((v) => !v)

                const toggleVisibilityMessage: CustomResultToggleVisibilityMessage = {
                    type: GameUIMessageType.CUSTOM_RESULT_TOGGLE_VISIBILITY,
                    scope: GameUIMessageScope.CUSTOM_RESULT,
                    value: !isVisible,
                }

                window.postMessage(toggleVisibilityMessage, '*')
            }
        }

        window.addEventListener('keydown', onKey)

        return () => window.removeEventListener('keydown', onKey)
    }, [])

    const handleClick = withAutoBlur(() => {
        updateIsOpened(!isOpened)

        const openButtonClickedMessage: CustomResultOpenButtonClickMessage = {
            type: GameUIMessageType.CUSTOM_RESULT_OPEN_BUTTON_CLICK,
            scope: GameUIMessageScope.CUSTOM_RESULT,
        }

        window.postMessage(openButtonClickedMessage, '*')
    })

    return (
        <div className={`${styles} ${isVisible ? 'block' : 'hidden'}`} style={position}>
            <span
                className={`${isVisible ? 'block' : 'hidden'} text-[36px] font-medium text-white
                    antialiased [-webkit-text-stroke:3px_#000] [paint-order:stroke_fill]`}
            >
                {fps.toFixed(2)}
            </span>
            <button onClick={handleClick}>
                <img src={customResultTexture} alt="custom result" />
            </button>
            <span
                className={`${isVisible ? 'block' : 'hidden'} text-[36px] font-medium text-white
                    antialiased [-webkit-text-stroke:3px_#000] [paint-order:stroke_fill] `}
            >
                {drawCalls}
            </span>
        </div>
    )
}

export default CustomResult
