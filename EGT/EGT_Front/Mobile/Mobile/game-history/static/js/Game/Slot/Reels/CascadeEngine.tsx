import { useTranslation } from 'react-i18next'
import { useNavigation } from 'common/Button/Navigation'
import { CascadeSlotSpin } from '../spins'
import style from './Reels.module.scss'
import SlotEngine from './SlotEngine'

type CascadeEngineProps = { gin: number; spin: CascadeSlotSpin; promoGameType: string }

const CascadeEngine = ({ gin, spin, promoGameType }: CascadeEngineProps) => {
    const [navigation, index] = useNavigation(spin.cascades, useTranslation().t('cascade'))
    const cascades = spin.cascades
    const shouldShowNavigation = cascades.length > 1

    return (
        <div>
            <SlotEngine gin={gin} spin={cascades[index]} promoGameType={promoGameType} />
            {shouldShowNavigation && <div className={style.Actions}>{navigation}</div>}
        </div>
    )
}

export default CascadeEngine
