import React from 'react'

import gambleSuitButtonBlackTexture from '@assets/button-gambleblack-small-enabled.png'
import gambleSuitButtonRedTexture from '@assets/button-gamblered-small-enabled.png'

import { SideButton } from '../'
import { RedGambleClickedMessage, GameUIMessageType, BlackGambleClickedMessage } from 'game-ui-types'
import styles from '../SpinButtonSection.module.css'

type SuitColor = 'red' | 'black'

interface GambleSuitButtonProps {
    isActive: boolean
    suitColor: SuitColor
    shouldUpdateOpacityWhenInactive?: boolean
    disableAutoBlur?: boolean
}

const GambleSuitButton: React.FC<GambleSuitButtonProps> = ({
    isActive,
    suitColor,
    shouldUpdateOpacityWhenInactive,
    disableAutoBlur,
}) => {
    const handleClick = () => {
        if (suitColor === 'red') {
            const redGambleClickedMessage: RedGambleClickedMessage = { type: GameUIMessageType.RED_GAMBLE_CLICKED }

            window.postMessage(redGambleClickedMessage, '*')
        }

        if (suitColor === 'black') {
            const blackGambleClickedMessage: BlackGambleClickedMessage = {
                type: GameUIMessageType.BLACK_GAMBLE_CLICKED,
            }

            window.postMessage(blackGambleClickedMessage, '*')
        }
    }

    return (
        <SideButton
            id={`gamble-${suitColor}`}
            isActive={isActive}
            onClick={handleClick}
            texture={suitColor === 'red' ? gambleSuitButtonRedTexture : gambleSuitButtonBlackTexture}
            shouldUpdateOpacityWhenInactive={shouldUpdateOpacityWhenInactive}
            disableAutoBlur={disableAutoBlur}
            className={styles.clipCircle}
        />
    )
}

export default GambleSuitButton
