import GINS from 'common/gins'
import { GameSettings } from '../gameTypes'
import { Spin, CascadeSpin, CoinsSpin, SpartaSpin } from '../spins'
import style from './Reels.module.scss'
import SimpleReels from './SimpleReels'
import CoinReels from './CoinReels'
import FruityReels from './FruityReels'
import WaterReels from './WaterReels'
import OrientReels from './OrientReels'
import SlotEngine from './SlotEngine'
import CascadeEngine from './CascadeEngine'
import CascadeReels from './CascadeReels'

const GameComponents = {
    [GINS.DROPS_OF_WATER]: WaterReels,
}

const FieldComponents = {
    horizontalReels: FruityReels,
    coins: CoinReels,
    cascades: CascadeReels,
    bonusPrizes: OrientReels,
}

const FieldComponentsV2 = {
    cascades: CascadeEngine,
}

const Reels = ({
    gin,
    spin,
    settings,
    version,
    promoGameType,
}: {
    gin: number
    settings: GameSettings
    spin: Spin | CascadeSpin | CoinsSpin | SpartaSpin
    version: string
    promoGameType: string
}) => {
    const GameComponent = GameComponents[gin as keyof typeof GameComponents]

    if (!spin) {
        return null
    }

    if (version === 'v2') {
        const Engine = Object.entries(FieldComponentsV2).find(([field]) => field in spin)?.[1] ?? SlotEngine

        return <Engine gin={gin} spin={spin as any} promoGameType={promoGameType} />
    }

    const specialField = Object.keys(FieldComponents).find((field) => field in spin)

    if (specialField) {
        const Component = FieldComponents[specialField as keyof typeof FieldComponents]

        return <Component gin={gin} spin={spin as any} settings={settings} />
    }

    if (GameComponent) {
        return <GameComponent spin={spin as any} settings={settings} />
    }

    if ('reels' in spin) {
        return (
            <div className={`${style.Reels} ${style.NormalReels}`}>
                <SimpleReels gin={gin} reels={spin.reels} settings={settings} spin={spin} />
            </div>
        )
    }

    return null
}

export default Reels
