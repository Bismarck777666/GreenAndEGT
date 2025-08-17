import { useGame } from 'common/state'
import { useTranslation } from 'react-i18next'
import Section from 'common/Section/Section'
import RemoteRouletteEngine from 'Game/Roulette/RemoteRoulette/RemoteRouletteEngine'
import { RouletteGame } from './gameTypes'
import style from './Roulette.module.scss'
import Navigation from '../Navigation'
import WinNumberPanel from './WinNumberPanel'
import roundInProgressGif from './assets/roulette_pending.gif'

const fields = ['totalBet', 'winAmount', 'jackpot', 'gameNumber', 'time'] as const

const LocalRouletteEngine = () => {
    const game = useGame<RouletteGame>()
    const { t } = useTranslation('status')

    if (!game) {
        return null
    }

    return (
        <div className={style.GameInfo}>
            <Section fields={fields} data={[game]} important={['totalBet', 'winAmount']}>
                <Navigation />

                <div className={style.SummaryPanelContainer}>
                    {game.finished ? (
                        <WinNumberPanel
                            numbersData={game.numbersData}
                            multiplier={game.multiplier}
                            invalid={game.invalid}
                        />
                    ) : (
                        <div className={style.RoundInProgressContainer}>
                            <div className={style.RoundInProgressLabel}>{t('pending')}</div>
                            <img src={roundInProgressGif} />
                        </div>
                    )}
                </div>
            </Section>
        </div>
    )
}

const Roulette = () => {
    const game = useGame<RouletteGame>()

    if (game.version === 'v1') {
        return <LocalRouletteEngine />
    }

    return <RemoteRouletteEngine />
}

export default Roulette
