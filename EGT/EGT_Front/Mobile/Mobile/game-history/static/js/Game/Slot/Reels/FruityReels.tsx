import { GameSettings } from '../gameTypes'
import { FruityTimeSpin } from '../spins'
import style from './Reels.module.scss'

const FruityReels = ({ gin, spin, settings }: { gin: number; settings: GameSettings; spin: FruityTimeSpin }) => {
    const { reels: guardedReels, horizontalReels } = spin
    const imageRoot = settings.imageURLs[0].replace(/[\w.]+$/, '')
    const reels = guardedReels.map((reel) => reel.slice(1, -1))
    const renderImages = (reel: number[]) =>
        reel.map((value, i) => <img key={i} src={`${imageRoot}${value}_${reel.length}.png`} />)

    return (
        <div className={`${style.Reels} ${style.FruityReels}`} data-gin={gin}>
            <div className={style.HorizontalReels}>{renderImages(horizontalReels.flat())}</div>
            <div className={style.DynamicReels}>
                {reels.map((reel, index) => (
                    <div key={index} className={style.DynamicReel} data-cells={reel.length}>
                        {renderImages(reel)}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FruityReels
