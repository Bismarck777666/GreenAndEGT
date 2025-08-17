import Section from 'common/Section/Section'
import pageParams from 'common/pageParams'
import Navigation from '../Navigation'
import KenoResult from './KenoResult/KenoResult'
import { type KenoGame } from './gameTypes'

import style from './Keno.module.scss'

const fields = [
    'totalBet',
    'winAmount',
    'exclusiveBet',
    'exclusiveWin',
    'gameNumber',
    'gamblesUsed',
    'jackpot',
    'bombJackpotWinAmount',
    'timeKeno',
    'status',
] as const

export const GameSummary = ({ game }: { game: KenoGame }) => {
    if (!game) {
        return null
    }

    return pageParams.isGamePreview ? (
        <KenoResult />
    ) : (
        <Section fields={fields} data={[game]} important={['totalBet', 'winAmount']}>
            <Navigation />
            <div className={style.KenoResultContainer}>
                <KenoResult />
            </div>
        </Section>
    )
}

export default GameSummary
