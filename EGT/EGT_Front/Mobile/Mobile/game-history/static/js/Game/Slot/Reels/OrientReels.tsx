import pageParams from 'common/pageParams'
import { format } from 'common/Value'
import { GameSettings } from '../gameTypes'
import { OrientStorySpin } from '../spins'
import style from './Reels.module.scss'
import SimpleReels from './SimpleReels'

const Text = ({ freespins, winAmount }: { freespins: number; winAmount: number }) => {
    if (!freespins && !winAmount) {
        return null
    }

    return (
        <>
            <div className={style.Value}>{freespins || format.money(winAmount, 'basic', 7)}</div>
            <div className={style.Type}>{freespins ? 'FREE SPINS' : pageParams.currency}</div>
        </>
    )
}

type PrizeProps = OrientStorySpin['bonusPrizes'][0] & { imageURLs: Record<number, string> }

const BonusPrize = ({ active, freespins, respinCardId, winAmount, imageURLs }: PrizeProps) => {
    const backgroundImage = respinCardId === -1 ? '' : `url(${imageURLs[respinCardId]})`

    return (
        <div className={`${style.BonusPrize} ${active ? '' : style.Locked}`} style={{ backgroundImage }}>
            <Text freespins={freespins} winAmount={winAmount} />
        </div>
    )
}

const OrientReels = ({ spin, settings }: { gin: number; settings: GameSettings; spin: OrientStorySpin }) => {
    const { reels, bonusPrizes } = spin

    return (
        <div className={`${style.Reels} ${style.OrientReels}`}>
            <div className={style.BonusPrizes}>
                {bonusPrizes.map((prize) => (
                    <BonusPrize key={prize.reel} {...prize} imageURLs={settings.imageURLs} />
                ))}
            </div>
            <SimpleReels reels={reels} settings={settings} />
        </div>
    )
}

export default OrientReels
