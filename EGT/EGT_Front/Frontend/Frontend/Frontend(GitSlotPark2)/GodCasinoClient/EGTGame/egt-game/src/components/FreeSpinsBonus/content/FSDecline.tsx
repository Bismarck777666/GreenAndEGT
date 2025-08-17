import React from 'react'

import { useConfigurationStore } from '@stores'

import singleBonusImage from '@assets/bonus-system/Single_Bonus_image.png'
import { DeclineTemplate } from '@components/BonusSystemCommon'
import { buildGradientStyle } from '@utils/buildGradientStyle'
import { DeclineBonusInfo, DeclineBonusStyles } from '@components/BonusSystemCommon/content/DeclineTemplate'
import { Bonus } from 'game-ui-types'

interface FSDeclineProps {
    bonus?: Bonus
}

const FSDecline: React.FC<FSDeclineProps> = ({ bonus }) => {
    const { localization } = useConfigurationStore()

    const bundleType =
        bonus && Number(bonus.remainingAmount) > 1
            ? localization.bonusSystem.freeSpins
            : localization.bonusSystem.freeSpin

    const bonusInfo: DeclineBonusInfo | undefined = bonus && {
        betValue: bonus.betValue,
        currency: bonus.currency ?? '',
        bundleDetails: [
            { text: bonus!.remainingAmount, styles: 'text-9xl font-black text-yellow-400 leading-tight' },
            { text: bundleType, styles: 'text-4xl font-black text-yellow-400 leading-snug' },
        ],
    }

    const styles: DeclineBonusStyles = {
        primaryTextColor: 'text-white',
        secondaryTextColor: 'text-yellow-400',
        background: buildGradientStyle(['#19191C 19.44%', '#793F06 100%'], '180deg'),
        image: singleBonusImage,
    }

    return <DeclineTemplate bonusInfo={bonusInfo} styles={styles} />
}

export default FSDecline
