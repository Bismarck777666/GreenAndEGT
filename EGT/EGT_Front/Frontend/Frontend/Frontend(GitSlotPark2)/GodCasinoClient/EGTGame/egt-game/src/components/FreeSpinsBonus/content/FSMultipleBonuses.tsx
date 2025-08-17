import React from 'react'
import { BonusBundleTemplate } from '@components'

import multipleBonusImage from '@assets/bonus-system/Multi_Bonuses_image.png'
import { useFreeSpinsBonusesStore } from '@stores/freeSpinsBonusesStore'
import { Bonus } from 'game-ui-types'
import { BonusBundleStyles } from '@components/BonusSystemCommon/content/BonusBundleTemplate'

interface FSMultipleBonusesProps {
    setSelectedBonus: (bonus: Bonus) => void
}

const FSMultipleBonuses: React.FC<FSMultipleBonusesProps> = ({ setSelectedBonus }: FSMultipleBonusesProps) => {
    const { bonuses, declinedBonusesIds, setActiveBonus, setBonusSystemState, setBonusSystemDeclineState } =
        useFreeSpinsBonusesStore()

    const bonusBundleStyles: BonusBundleStyles = {
        primaryTextColor: '#FFD100',
        secondaryTextColor: '#FFFFFF',
        playBtnColor: '#A6CE39',
        declineBtnColor: '#D9D9D9',
        border: '#FFA146 2px solid',
        background: `bg-[url('/src/assets/bonus-system/background-listitem.svg')] bg-no-repeat bg-center`,
    }

    return (
        <div className="flex flex-col items-center justify-between">
            <div className="flex flex-col w-full">
                <img src={multipleBonusImage} alt="Multiple bonuses image" className="w-full" />

                <div className="flex flex-col items-center w-full h-[384px] mt-[-3px] pt-[15px] bg-[linear-gradient(180deg,#19191C_19.44%,#793F06_100%)]">
                    <div className="w-[650px] max-h-[355px] px-[10px] pt-[10px] bg-[#000000] overflow-x-hidden rounded-[8px]">
                        {bonuses.map((bonus, index) => (
                            <BonusBundleTemplate
                                key={index}
                                bonus={bonus}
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

export default FSMultipleBonuses
