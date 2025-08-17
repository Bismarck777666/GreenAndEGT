import doubleChance from '@assets/double-chance.svg'
import React, { useRef } from 'react'

import { useOpacityToggle } from '@hooks'
import { SpinButtonSectionStore, useConfigurationStore, useSpinButtonSectionStore } from '@stores'
import { getBuyBonusDoubleXPositions } from '@utils/misc'
import { ChangeOpacityComponents, ViewportType } from 'game-ui-types'

const DoubleChanceButton: React.FC = () => {
    const { viewport, getComponentConfig, computedReelSizes, gameType, hasBuyBonus } = useConfigurationStore()
    const doubleChanceButtonConfig = getComponentConfig('DoubleChanceButton')
    const buyBonusButtonConfig = getComponentConfig('BuyBonusButton')
    const isLeftHandMode = useSpinButtonSectionStore((state: SpinButtonSectionStore) => state.isLeftHandMode)

    const doubleChanceButtonPosition = { ...doubleChanceButtonConfig.position }
    const doubleChanceComponent = useRef<HTMLButtonElement | null>(null)

    useOpacityToggle(ChangeOpacityComponents.DOUBLE_CHANCE_BUTTON, doubleChanceComponent)

    if (viewport === ViewportType.DESKTOP || viewport === ViewportType.MOBILE_LANDSCAPE) {
        const reelSizes = computedReelSizes()[viewport]

        const positions = getBuyBonusDoubleXPositions(
            gameType,
            isLeftHandMode,
            buyBonusButtonConfig,
            doubleChanceButtonConfig,
            reelSizes,
            hasBuyBonus,
            true
        )

        doubleChanceButtonPosition!.left = positions.doubleChanceX.left
        doubleChanceButtonPosition!.right = positions.doubleChanceX.right
    }

    return (
        <button
            ref={doubleChanceComponent}
            className="absolute focus:outline-none"
            onClick={() => console.log('Double Chance clicked')}
            style={{
                ...doubleChanceButtonConfig.dimensions,
                ...doubleChanceButtonPosition,
            }}
        >
            <img src={doubleChance} alt="Double Chance Button" className="w-full h-full" />
        </button>
    )
}

export default DoubleChanceButton
