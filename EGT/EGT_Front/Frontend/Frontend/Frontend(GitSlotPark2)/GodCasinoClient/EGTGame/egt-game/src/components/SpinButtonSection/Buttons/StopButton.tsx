import React, { useRef, useEffect } from 'react'
import { useConfigurationStore, useSpinButtonSectionStore } from '@stores'
import { useOpacityToggle } from '@hooks'
import { ChangeOpacityComponents } from 'game-ui-types'

export interface StopButtonProps {
    onClick: () => void
}

const StopButton: React.FC<StopButtonProps> = ({ onClick }: StopButtonProps) => {
    const { styles, position } = useConfigurationStore().getComponentConfig('StopButton')
    const { updateIsStopButtonInteractive, isStopButtonInteractive } = useSpinButtonSectionStore()

    const stopButtonComponent = useRef<HTMLDivElement | null>(null)

    const { isComponentInteractive } = useOpacityToggle(
        ChangeOpacityComponents.STOP_BUTTON,
        stopButtonComponent,
        0,
        isStopButtonInteractive
    )

    useEffect(() => {
        updateIsStopButtonInteractive(isComponentInteractive)
    }, [isComponentInteractive])

    return <div onClick={onClick} className={`${styles}`} style={{ ...position }} ref={stopButtonComponent}></div>
}

export default StopButton
