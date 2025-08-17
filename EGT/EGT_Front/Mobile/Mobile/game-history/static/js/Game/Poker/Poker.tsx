import { BaseGame, Gamble } from 'common/types'
import Section from 'common/Section/Section'
import { useGame } from 'common/state'
import style from './Poker.module.scss'
import Navigation from '../Navigation'

import Card from './Card'

const fields = ['totalBet', 'winAmount', 'gameNumber', 'gamblesUsed', 'jackpot', 'time', 'status'] as const

export type PokerGame = BaseGame & {
    bet: number
    totalBet?: number // added by prepareGame
    initialCards: number[]
    currentCards: number[]
    discardedCards: number[]
    newCards: number[]
    winCards: number[]
    gambles: Gamble[]
    gamblesAvailable: number
    gamblesUsed: number
    status: string
}

const Poker = () => {
    const game = useGame<PokerGame>()

    return (
        <div className={style.GameInfo}>
            <Section fields={fields} data={[game]} important={['totalBet', 'winAmount']}>
                <Navigation />
                <div className={style.CardsResult}>
                    <div className={style.Cards}>
                        {game.initialCards.map((card) => (
                            <Card card={card} held={!game.discardedCards.includes(card)} win={false} />
                        ))}
                    </div>
                    <div className={style.Cards}>
                        {game.currentCards.map((card) => (
                            <Card card={card} held={false} win={game.winCards.includes(card)} />
                        ))}
                    </div>
                </div>
            </Section>
            <Section
                name="gamble"
                className={style.Gamble}
                data={game.gambles}
                fields={['winAmountBefore', 'winAmountAfter', 'color', 'card']}
                alwaysShowNavigation
            />
        </div>
    )
}

export default Poker
