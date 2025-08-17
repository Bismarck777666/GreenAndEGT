import Section from 'common/Section/Section'
import pageParams from 'common/pageParams'
import { SlotComplexOptional, SlotGame } from './gameTypes'
import Reels from './Reels/Reels'
import Navigation from '../Navigation'
import style from './Slot.module.scss'

const gameSpecific: (keyof SlotComplexOptional)[] = [
    'respinsUsed',
    'bonusSpinsUsed',
    'supergamesUsed',
    'choiceWinAmount',
    'collectedCoins',
    'freespinBonusWinAmount',
    'grandPrize',
    'majorPrize',
    'coinsWin',
    'instantWinMultiplier',
    'mysteryWheelWinAmount',
    'mysteryWinAmount',
    'juggleWinAmount',
    'maxExposureReached',
]

const fields = [
    'totalBet',
    'winAmount',
    'gameNumber',
    'gamblesUsed',
    'freespinsUsed',
    ...gameSpecific,
    'jackpot',
    'bombJackpotWinAmount',
    'time',
    'status',
] as const

export const GameSummary = ({ game }: { game: SlotGame }) => {
    if (!game) {
        return null
    }

    const data = [game as SlotGame & SlotComplexOptional]

    return pageParams.isGamePreview ? (
        <Reels
            gin={game.gin}
            spin={game.spins?.[0]}
            settings={game.settings}
            version={game.version}
            promoGameType={game.promoGameType}
        />
    ) : (
        <Section fields={fields} data={data} important={['totalBet', 'winAmount']}>
            <Navigation />
            <div className={style.ReelsContainer}>
                <Reels
                    gin={game.gin}
                    spin={game.spins?.[0]}
                    settings={game.settings}
                    version={game.version}
                    promoGameType={game.promoGameType}
                />
            </div>
        </Section>
    )
}

export default GameSummary
