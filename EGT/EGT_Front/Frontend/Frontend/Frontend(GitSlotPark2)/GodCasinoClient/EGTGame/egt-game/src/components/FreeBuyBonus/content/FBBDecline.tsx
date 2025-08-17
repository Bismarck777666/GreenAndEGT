import React from 'react'

import { DeclineTemplate } from '@components/BonusSystemCommon'
import { buildAtlasImageStyles } from '@utils/buildAtlasImageStyles'
import { useBuyBonusStore } from '@stores/buyBonusStore'
import { useFreeBuyBonusStore } from '@stores/freeBuyBonusStore'
import { DeclineBonusInfo, DeclineBonusStyles } from '@components/BonusSystemCommon/content/DeclineTemplate'
import { Bonus } from 'game-ui-types'

interface FBBDeclineProps {
    bonus?: Bonus
}

const FBBDecline: React.FC<FBBDeclineProps> = ({ bonus }) => {
    const { findElementByImageName } = useBuyBonusStore()
    const { styles } = useFreeBuyBonusStore()

    const bonusInfo: DeclineBonusInfo | undefined = bonus && {
        betValue: bonus.betValue,
        currency: bonus.currency ?? '',
        bundleDetails: [
            {
                text: `Free "${bonus.freeBuyBonusConfiguration?.label}"`.toUpperCase(), // TODO: add localization
                styles: 'text-4xl font-black leading-[2.2]',
            },
        ],
    }

    const image =
        bonus &&
        bonus.freeBuyBonusConfiguration!.imageName &&
        findElementByImageName(bonus.freeBuyBonusConfiguration!.imageName)
    const stylesConfig: DeclineBonusStyles = {
        primaryTextColor: styles.primaryTextColor,
        secondaryTextColor: styles.secondaryTextColor,
        background: styles.bodyBackground,
        imageStyles: image ? buildAtlasImageStyles(image.atlasName, image.value) : undefined,
    }

    return <DeclineTemplate bonusInfo={bonusInfo} styles={stylesConfig} />
}

export default FBBDecline
