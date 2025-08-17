import React, { ReactNode, useEffect, useState } from 'react'

import { BonusModal, BonusModalHeader, BonusModalBody, BonusModalFooter } from '@components'
import { BuildGradientStyle } from '@utils/buildGradientStyle'
import { Bonus, BonusSystemState } from 'game-ui-types'

interface BSModalTemplateProps {
    title: string
    body: ReactNode
    footer: ReactNode
    titleColor: string
    gradient: BuildGradientStyle
    bonuses: Bonus[]
    bonusSystemState: string
    declinedBonusesIds: string[]
}

const BSModalTemplate: React.FC<BSModalTemplateProps> = ({
    title,
    body,
    footer,
    titleColor,
    gradient,
    bonuses,
    bonusSystemState,
    declinedBonusesIds,
}: BSModalTemplateProps) => {
    const [isModalOpened, setIsModalOpened] = useState(false)

    const shouldHideModal =
        bonusSystemState === '' ||
        bonusSystemState === BonusSystemState.IN_PLAY ||
        bonusSystemState === BonusSystemState.INACTIVE

    useEffect(() => {
        setIsModalOpened(!shouldHideModal)
    }, [bonusSystemState])

    useEffect(() => {
        if (bonuses.length === declinedBonusesIds.length) {
            setIsModalOpened(false)
        }
    }, [declinedBonusesIds])

    return (
        <BonusModal isOpen={isModalOpened} showCloseIcon={false} closeOnOutsideClick={false}>
            <BonusModalHeader gradientStyle={gradient}>
                <p className={`text-[40px] font-bold py-0.5 ${titleColor}`}>{title}</p>
            </BonusModalHeader>

            <BonusModalBody>{body}</BonusModalBody>

            <BonusModalFooter gradientStyle={gradient}>{footer}</BonusModalFooter>
        </BonusModal>
    )
}

export default BSModalTemplate
