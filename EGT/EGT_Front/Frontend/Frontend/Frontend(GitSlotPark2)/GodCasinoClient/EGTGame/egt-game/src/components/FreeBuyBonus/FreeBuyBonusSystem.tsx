import React, { useState } from 'react'

import { useFreeBuyBonusStore } from '@stores'

import { BSModalTemplate, FBBDecline, FBBFooter, FBBMultipleBonuses, FBBSingleBonus } from '@components'
import { Bonus, BonusSystemDeclineState, BonusSystemState } from 'game-ui-types'

const FreeBuyBonusSystem: React.FC = () => {
    const { bonusSystemState, bonusSystemDeclineState, declinedBonusesIds, bonuses, styles } = useFreeBuyBonusStore()
    const [selectedBonus, setSelectedBonus] = useState<Bonus | undefined>()

    const isInDeclineState =
        bonusSystemDeclineState === BonusSystemDeclineState.SINGLE_BONUS_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE ||
        bonusSystemDeclineState === BonusSystemDeclineState.BUNDLE_DECLINE

    const renderContent = () => {
        if (isInDeclineState) {
            switch (bonusSystemDeclineState) {
                case BonusSystemDeclineState.SINGLE_BONUS_DECLINE:
                    return <FBBDecline bonus={selectedBonus} />
                case BonusSystemDeclineState.BUNDLE_DECLINE:
                    return <FBBDecline bonus={selectedBonus} />
                case BonusSystemDeclineState.MULTIPLE_BONUSES_DECLINE:
                    return <FBBDecline />
                default:
                    return
            }
        }

        switch (bonusSystemState) {
            case BonusSystemState.SINGLE_BONUS_INITIAL:
                return <FBBSingleBonus updateSelectedBonus={setSelectedBonus} />
            case BonusSystemState.MULTIPLE_BONUSES_INITIAL:
                return <FBBMultipleBonuses setSelectedBonus={setSelectedBonus} />
            case BonusSystemState.END:
            //     return <FBBEndBonus /> TODO: add this when the end modal logic in the single base slot is ready
        }
    }

    return (
        <BSModalTemplate
            title={'FREE "BUY BONUS"'} // TODO: add localization
            body={renderContent()}
            footer={<FBBFooter bonus={selectedBonus} />}
            titleColor={styles.primaryTextColor}
            gradient={styles.footerAndHeaderBackground}
            bonuses={bonuses}
            bonusSystemState={bonusSystemState}
            declinedBonusesIds={declinedBonusesIds}
        />
    )
}

export default FreeBuyBonusSystem
