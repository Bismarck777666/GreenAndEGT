import React from 'react'
import { withAutoBlur } from '../../../utils/misc'

interface SideButtonProps {
    id: string
    isActive: boolean
    onClick: (e?: React.MouseEvent<HTMLButtonElement>) => void
    isInteractive?: boolean
    texture: string
    className?: string
    shouldUpdateOpacityWhenInactive?: boolean
    disableAutoBlur?: boolean
}

const SideButton: React.FC<SideButtonProps> = ({
    id,
    isActive,
    isInteractive = true,
    onClick,
    texture,
    className = '',
    shouldUpdateOpacityWhenInactive = true,
    disableAutoBlur = false,
}) => {
    const handleClick = disableAutoBlur ? onClick : withAutoBlur(onClick)

    return (
        <>
            <button
                id={id}
                className={`w-[120px] h-[120px] focus:outline-none
                    ${isActive ? '' : `${shouldUpdateOpacityWhenInactive ? 'opacity-50' : ''} pointer-events-none`}
                    ${isInteractive ? '' : 'pointer-events-none'}
                    ${className}`}
                onClick={handleClick}
            >
                <img src={texture} alt="Bet Option Button" className="w-full h-full" />
            </button>
        </>
    )
}

export default SideButton
