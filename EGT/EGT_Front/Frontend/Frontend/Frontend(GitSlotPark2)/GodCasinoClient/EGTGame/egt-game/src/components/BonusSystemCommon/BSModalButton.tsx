import React from 'react'

interface BSModalButtonProps {
    text: string
    isPrimary?: boolean
    onClick: () => void
}

const BSModalButton: React.FC<BSModalButtonProps> = ({ text, isPrimary = true, onClick }: BSModalButtonProps) => {
    const mainButtonsStyles = `text-[30px] text-white border-none rounded cursor-pointer font-bold transition-colors duration-300 w-[278px] h-[88px] flex items-center justify-center leading-[1.2]`
    const primaryBtnBackground = `bg-[url('/src/assets/bonus-system/button-primary-enabled.svg')] bg-cover bg-no-repeat bg-center hover:bg-[url('/src/assets/bonus-system/button-primary-hovered.svg')] active:bg-[url('/src/assets/bonus-system/button-primary-pressed.svg')]`
    const secondaryBtnBackground = `bg-[url('/src/assets/bonus-system/button-secondary-enabled.svg')] bg-cover bg-no-repeat bg-center hover:bg-[url('/src/assets/bonus-system/button-secondary-hovered.svg')] active:bg-[url('/src/assets/bonus-system/button-secondary-pressed.svg')]`

    return (
        <button
            className={`${mainButtonsStyles} ${isPrimary ? primaryBtnBackground : secondaryBtnBackground}`}
            onClick={onClick}
        >
            {text}
        </button>
    )
}

export default BSModalButton
