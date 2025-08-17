import React, { useState } from 'react'

import { FSDecline, FSEndBonus, FSFooter, FSMultipleBonuses, FSSingleBonus } from '@components'

import { useFreeSpinsBonusesStore, useConfigurationStore, useFreeBuyBonusStore } from '@stores'

import BSModalTemplate from '@components/BonusSystemCommon/BSModalTemplate'
import { buildGradientStyle } from '@utils/buildGradientStyle'
import { Bonus, BonusSystemDeclineState, BonusSystemState } from 'game-ui-types'

const FreeSpinsBonusSystem: React.FC = () => {
    const { bonusSystemState, bonusSystemDeclineState, declinedBonusesIds, bonuses } = useFreeSpinsBonusesStore()
    const { localization } = useConfigurationStore()
    const { hasAwardedFreeBuyBonuses } = useFreeBuyBonusStore()

    const [selectedBonus, setSelectedBonus] = useState<Bonus | undefined>()

    const isInDeclineState =
        bonusSystemDeclineState === BonusSystemDeclineState.SINGLE_BONUS_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.BUNDLE_DECLINE

    const gradient = buildGradientStyle(
        ['#93490B 0%', '#FEE880 40%', '#FFFBE6 49.56%', '#FEE880 60.06%', '#93490B 100%'],
        '90deg'
    )

    const renderContent = () => {
        if (isInDeclineState) {
            switch (bonusSystemDeclineState) {
                case BonusSystemDeclineState.SINGLE_BONUS_DECLINE:
                    return <FSDecline bonus={selectedBonus} />
                case BonusSystemDeclineState.BUNDLE_DECLINE:
                    return <FSDecline bonus={selectedBonus} />
                case BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE:
                    return <FSDecline />
                default:
                    return
            }
        }

        switch (bonusSystemState) {
            case BonusSystemState.SINGLE_BONUS_INITIAL:
                return <FSSingleBonus updateSelectedBonus={setSelectedBonus} />
            case BonusSystemState.MULTIPLE_BONUSES_INITIAL:
                return <FSMultipleBonuses setSelectedBonus={setSelectedBonus} />
            case BonusSystemState.END:
                return <FSEndBonus />
        }
    }

    return (
        !hasAwardedFreeBuyBonuses && (
            <BSModalTemplate
                title={localization.bonusSystem.freeSpinsTitle}
                body={renderContent()}
                footer={<FSFooter bonus={selectedBonus} />}
                titleColor="text-black"
                gradient={gradient}
                bonuses={bonuses}
                bonusSystemState={bonusSystemState}
                declinedBonusesIds={declinedBonusesIds}
            />
        )
    )
}

export default FreeSpinsBonusSystem
