import React from 'react'

import { useConfigurationStore } from '@stores'
import clsx from 'clsx'

interface ComplianceLabelProps {
    id: string
    label?: string
    value: string
    isMoneyLabel?: boolean
    className?: string
}

const ComplianceLabel: React.FC<ComplianceLabelProps> = ({
    id,
    label,
    value,
    isMoneyLabel = false,
    className = '',
}) => {
    const { currency } = useConfigurationStore()

    return (
        <div className={clsx('flex gap-[7px]', className)}>
            <span className="text-[#555555]">{label}</span>
            <span id={id} className="text-[#747474]">
                {value} {isMoneyLabel && currency}
            </span>
        </div>
    )
}

export default ComplianceLabel
