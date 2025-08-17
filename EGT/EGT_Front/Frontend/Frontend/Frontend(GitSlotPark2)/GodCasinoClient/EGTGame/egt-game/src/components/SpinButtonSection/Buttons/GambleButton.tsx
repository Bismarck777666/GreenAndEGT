import React from 'react'

import collectButtonTexture from '@assets/button-gamble-small-enabled.svg'

import { SideButton } from '../'
import { GambleClickedMessage, GameUIMessageType } from 'game-ui-types'

interface GambleButtonProps {
    isActive: boolean
    shouldUpdateOpacityWhenInactive?: boolean
}

const GambleButton: React.FC<GambleButtonProps> = ({ isActive, shouldUpdateOpacityWhenInactive }) => {
    const handleClick = () => {
        const gambleClickedMessage: GambleClickedMessage = { type: GameUIMessageType.GAMBLE_CLICKED }

        window.postMessage(gambleClickedMessage, '*')
    }

    return (
        <SideButton
            id="gamble-button"
            isActive={isActive}
            onClick={handleClick}
            texture={collectButtonTexture}
            shouldUpdateOpacityWhenInactive={shouldUpdateOpacityWhenInactive}
        />
    )
}

export default GambleButton
