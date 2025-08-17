import { useFreeBuyBonusStore } from '@stores/freeBuyBonusStore'
import { useConfigurationStore } from '@stores'
import React, { useEffect } from 'react'

const InPlayNotification: React.FC = () => {
    const { currency } = useConfigurationStore()

    const { hasActivatedBonus, setHasActivatedBonus } = useFreeBuyBonusStore()
    let timer: NodeJS.Timeout

    useEffect(() => {
        if (hasActivatedBonus) {
            timer = setTimeout(() => {
                setHasActivatedBonus(false)
            }, 3000)
        }

        return () => clearTimeout(timer)
    }, [hasActivatedBonus])

    if (!hasActivatedBonus) {
        return
    }

    return (
        <div
            className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[140px] bg-[#1E2024] text-white flex items-center justify-center z-[9999] mt-[5px] rounded-2xl relative"
            style={{
                background:
                    'linear-gradient(#1E2024, #1E2024) padding-box, linear-gradient(180deg, #F9C246 0%, #F9E746 47.92%, #F9C246 100%) border-box',
                border: '3px solid transparent',
                borderRadius: '16px',
            }}
        >
            {/* TODO: add localization */}
            <span className="text-[30px]"> You are playing</span>
            <span className="font-bold text-[30px] mx-3">FREE "12 FREE SPINS" x1.00</span>
            <span className="text-[30px]">{currency}</span>
        </div>
    )
}

export default InPlayNotification
