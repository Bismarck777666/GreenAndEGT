import { useLayoutEffect } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { useGame } from 'common/state'
import pageParams from 'common/pageParams'
import Error from 'common/Error/Error'
import Section from 'common/Section/Section'
import style from './Game.module.scss'
import Slot from './Slot/Slot'
import Keno from './Keno/Keno'
import Roulette from './Roulette/Roulette'
import Poker from './Poker/Poker'
import Navigation from './Navigation'
import LiveSlot from './LiveSlot/LiveSlot'
import FootballThrill from './FootballThrill/FootballThrill'

const components = { Roulette, Slot, Poker, Keno, LiveSlot, FootballThrill }

type GameGroup = keyof typeof components

const GameError = () => {
    return (
        <Section>
            <Navigation />
            <Error />
        </Section>
    )
}

export const Game = () => {
    const game = useGame()

    useLayoutEffect(() => {
        document.body.scrollTop = 0
        document.documentElement.scrollTop = 0
    }, [])

    const Component = game.error ? GameError : components[game.gameType as GameGroup] || Slot

    return (
        <div className={style.Wrapper}>
            {!pageParams.isGamePreview && <div className={style.GameName}>{game.gameName}</div>}
            <ErrorBoundary FallbackComponent={GameError}>
                <Component key={game.gameNumber} />
            </ErrorBoundary>
        </div>
    )
}

export default Game
