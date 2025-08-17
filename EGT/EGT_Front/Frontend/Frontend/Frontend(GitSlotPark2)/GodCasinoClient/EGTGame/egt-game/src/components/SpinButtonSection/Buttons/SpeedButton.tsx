import React from 'react'

import speedButton0 from '@assets/speed-button-0.svg'
import speedButton1 from '@assets/speed-button-1.svg'
import speedButton2 from '@assets/speed-button-2.svg'
import { withAutoBlur } from '../../../utils/misc'
import { GameUIMessageType, SpeedClickedMessage } from 'game-ui-types'

interface SpeedButtonProps {
    isActive: boolean
    speedLevel: number
}

const SpeedButton: React.FC<SpeedButtonProps> = ({ isActive, speedLevel }) => {
    const speedButtonSrc = speedLevel === 0 ? speedButton0 : speedLevel === 1 ? speedButton1 : speedButton2

    const handleSpeedButtonClicked = withAutoBlur(() => {
        const speedClickedMessage: SpeedClickedMessage = {
            type: GameUIMessageType.SPEED_CLICKED,
        }

        window.postMessage(speedClickedMessage)
    })

    return (
        <button
            id="speed-button"
            className={`w-[110px] h-[58px] focus:outline-none ${isActive ? '' : 'opacity-50 pointer-events-none'}`}
            onClick={(e) => handleSpeedButtonClicked(e)}
        >
            <img src={speedButtonSrc} alt="Speed Button" className="w-full h-full" />
        </button>
    )
}

export default SpeedButton
