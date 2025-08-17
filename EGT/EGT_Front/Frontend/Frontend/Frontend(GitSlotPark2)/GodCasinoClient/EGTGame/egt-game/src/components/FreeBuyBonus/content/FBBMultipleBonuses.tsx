import React from 'react'

import { useFreeBuyBonusStore, useBuyBonusStore } from '@stores'

import { BonusBundleTemplate } from '@components/BonusSystemCommon'
import { BonusBundleStyles } from '@components/BonusSystemCommon/content/BonusBundleTemplate'

import { buildAtlasImageStyles } from '@utils/buildAtlasImageStyles'
import { Bonus } from 'game-ui-types'

interface FBBMultipleBonusesProps {
    setSelectedBonus: (bonus: Bonus) => void
}

const FBBMultipleBonuses: React.FC<FBBMultipleBonusesProps> = ({ setSelectedBonus }: FBBMultipleBonusesProps) => {
    const {
        bonuses,
        styles,
        declinedBonusesIds,
        bundleImageName,
        setActiveBonus,
        setBonusSystemState,
        setBonusSystemDeclineState,
    } = useFreeBuyBonusStore()
    const { findElementByImageName } = useBuyBonusStore()

    const image = findElementByImageName(bundleImageName)
    const imageStyles = image ? buildAtlasImageStyles(image.atlasName, image.value) : undefined

    const bonusBundleStyles: BonusBundleStyles = {
        primaryTextColor: styles.secondaryTextColor,
        secondaryTextColor: styles.primaryTextColor,
        playBtnColor: styles.playBtnColor,
        declineBtnColor: styles.declineBtnColor,
        border: '#FFA146 2px solid',
        background: styles.bundleBackground.backgroundImage!,
    }

    return (
        <div className="flex flex-col items-center justify-between">
            <div className="flex flex-col w-full">
                <div style={imageStyles} />

                <div
                    style={{ ...styles.bodyBackground }}
                    className="flex flex-col items-center w-full h-[384px] mt-[-3px] pt-[15px]"
                >
                    <div className="w-[650px] max-h-[355px] px-[10px] pt-[10px] overflow-x-hidden rounded-[8px] bg-black">
                        {bonuses.map((bonus, index) => (
                            <BonusBundleTemplate
                                key={index}
                                bonus={bonus}
                                bundleName={`Free "${bonus.freeBuyBonusConfiguration?.label}"`.toUpperCase()}
                                setSelectedBonus={setSelectedBonus}
                                declinedBonusesIds={declinedBonusesIds}
                                styles={bonusBundleStyles}
                                setActiveBonus={setActiveBonus}
                                setBonusSystemState={setBonusSystemState}
                                setBonusSystemDeclineState={setBonusSystemDeclineState}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FBBMultipleBonuses
