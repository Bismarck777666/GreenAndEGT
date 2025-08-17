import { ReactNode } from 'react'
import clsx from 'clsx'

import { useConfigurationStore } from '@stores'
import { ViewportType } from 'game-ui-types'

import { CloseButtonSVG } from './'

type BonusModalProps = {
    children: ReactNode
    isOpen: boolean
    width?: string | { portrait?: string; landscape?: string }
    showCloseIcon?: boolean
    closeOnOutsideClick?: boolean
    onClose?: () => void
}

export const BonusModal = ({
    isOpen,
    onClose,
    showCloseIcon = true,
    closeOnOutsideClick = true,
    width,
    children,
}: BonusModalProps) => {
    if (!isOpen) return null

    const {
        viewport,
        buyBonusConfig: { layout },
    } = useConfigurationStore()

    const portraitViewport = viewport === ViewportType.MOBILE_PORTRAIT

    const modalWidth =
        typeof width === 'string'
            ? width
            : portraitViewport
              ? (width?.portrait ?? '746px')
              : (width?.landscape ?? '746px')

    return (
        <div className="fixed inset-0 z-[102] flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-50" onClick={closeOnOutsideClick ? onClose : undefined} />
            <div
                role="dialog"
                aria-modal="true"
                style={{ width: modalWidth }}
                className={clsx(
                    'relative z-10 flex flex-col rounded-[10px] text-white overflow-hidden shadow-[0_10px_10px_rgba(0,0,0,0.6)]'
                )}
            >
                {showCloseIcon && (
                    <button onClick={onClose} aria-label="Close modal" className="absolute top-2 right-2 p-1">
                        <CloseButtonSVG color={layout?.closeButtonColor} />
                    </button>
                )}
                {children}
            </div>
        </div>
    )
}
