import { format } from 'common/Value'
import { GameSettings } from '../gameTypes'
import { CoinsSpin } from '../spins'
import SimpleReels from './SimpleReels'
import style from './Reels.module.scss'

const CoinReels = ({ spin, settings }: { settings: GameSettings; spin: CoinsSpin }) => {
    const values = spin.coins.map((coin) => {
        const [x, y] = coin.cells

        return { x, y, index: +y * settings.numReels + +x, value: format.money(coin.winAmount, 'basic', 7) }
    })

    return (
        <div className={`${style.Reels} ${style.CoinReels}`}>
            <SimpleReels spin={spin} reels={spin.reels} values={values} settings={settings} expand={spin.expand} />
        </div>
    )
}

export default CoinReels
