import React, { useEffect, useState } from 'react'

import { useFreeBuyBonusStore, useConfigurationStore, useBuyBonusStore } from '@stores'
import { formatMoney } from '@utils/money'
import { buildAtlasImageStyles } from '@utils/buildAtlasImageStyles'
import { Bonus } from 'game-ui-types'

interface FBBSingleBonusProps {
    updateSelectedBonus: (bonus: Bonus) => void
}

const FBBSingleBonus: React.FC<FBBSingleBonusProps> = ({ updateSelectedBonus }: FBBSingleBonusProps) => {
    const { bonuses, styles } = useFreeBuyBonusStore()
    const { findElementByImageName } = useBuyBonusStore()
    const { currencyHideCents } = useConfigurationStore()

    const [betValue, setBetValue] = useState('')
    const image =
        bonuses[0] &&
        bonuses[0].freeBuyBonusConfiguration!.imageName &&
        findElementByImageName(bonuses[0].freeBuyBonusConfiguration!.imageName)

    const imageStyles = {
        ...(image ? buildAtlasImageStyles(image.atlasName, image.value) : {}),
        height: image ? `${image.value.height + 38}px` : undefined, // TODO: check with the designers why the height of in the resource is never okay and needs this correction
    }

    useEffect(() => {
        if (bonuses.length === 1) {
            updateSelectedBonus(bonuses[0])
            setBetValue(formatMoney(Number(bonuses[0].betValue), currencyHideCents))
        }
    }, [bonuses])

    return (
        <div className="flex flex-col items-center justify-between">
            <div className="flex flex-col w-full">
                <div style={imageStyles} />

                <div style={{ ...styles.bodyBackground }} className="flex flex-col items-center w-full mt-[-39px] pb-4">
                    <p style={{ color: styles.primaryTextColor }} className="text-4xl font-bold">
                        {'You are awarded'}
                    </p>
                    <p style={{ color: styles.secondaryTextColor }} className="text-4xl font-black leading-[2.2]">
                        {/* TODO: add localization */}
                        {`Free "${bonuses[0].freeBuyBonusConfiguration?.label}"`.toUpperCase()}
                    </p>
                    <p style={{ color: styles.primaryTextColor }} className="text-4xl font-bold">
                        x {betValue} {bonuses[0].currency}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default FBBSingleBonus
