/* eslint-disable no-undef */
import { format } from 'common/Value'
import { GameSettings } from '../gameTypes'
import { WaterSpin } from '../spins'
import SimpleReels, { extractReels } from './SimpleReels'
import style from './Reels.module.scss'

const WaterReels = ({ spin, settings }: { settings: GameSettings; spin: WaterSpin }) => {
    let values: {
        index: number
        value: string | JSX.Element
    }[] = []

    if (Object.hasOwn(spin, 'scattersWinAmount')) {
        values = Object.entries(spin.scattersWinAmount as { key: number; value: number }).map(([key, value]) => {
            const row = +key % settings.numReelCards
            const col = Math.floor(+key / settings.numReelCards)
            const actualIndex = row * settings.numReels + col
            const result = { index: actualIndex, value: format.money(value, 'basic', 7) }

            return result
        })
    } else {
        values = Object.entries(spin.scatterWinamount ?? {}).map(([name, value]) => {
            // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
            const [, x, y] = name.match(/Point \[reelCoord=(\d), verticalCoord=(\d)\]/)!

            return { x, y, index: +y * settings.numReels + +x, value: format.money(value, 'basic', 7) }
        })
    }

    const reels = spin.respin
        ? extractReels(spin.reels, settings.numReels).map((e, i) =>
              e === 9 || values.find((v) => v.index === i) ? 10 : e
          )
        : spin.reels

    return (
        <div className={`${style.Reels} ${style.WaterReels}`}>
            <SimpleReels
                reels={reels}
                reelsCleaned={spin.respin}
                values={values}
                settings={settings}
                expand={spin.expand}
            />
        </div>
    )
}

export default WaterReels
