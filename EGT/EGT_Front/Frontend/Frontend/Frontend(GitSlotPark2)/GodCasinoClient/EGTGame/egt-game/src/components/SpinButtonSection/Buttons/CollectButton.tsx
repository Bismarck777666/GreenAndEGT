import React from 'react'

import collectButtonTexture from '@assets/button-collect-small-enabled.svg'

import { SideButton } from '../'
import { CollectClickedMessage, GameUIMessageType } from 'game-ui-types'

interface CollectButtonProps {
    isActive: boolean
    shouldUpdateOpacityWhenInactive?: boolean
}

const CollectButton: React.FC<CollectButtonProps> = ({ isActive, shouldUpdateOpacityWhenInactive }) => {
    const handleClick = () => {
        const collectClickedMessage: CollectClickedMessage = { type: GameUIMessageType.COLLECT_CLICKED }

        window.postMessage(collectClickedMessage, '*')
    }

    return (
        <SideButton
            id="collect-button"
            isActive={isActive}
            onClick={handleClick}
            texture={collectButtonTexture}
            shouldUpdateOpacityWhenInactive={shouldUpdateOpacityWhenInactive}
        />
    )
}

export default CollectButton
