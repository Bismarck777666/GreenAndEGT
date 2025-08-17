import { useGame } from 'common/state'
import GameSummary from './GameSummary'
import { FootballThrill as FootballThrillGame } from './gameTypes'

const FootballThrill = () => {
    const game = useGame<FootballThrillGame>()

    return (
        <div>
            <GameSummary game={game} />
        </div>
    )
}

export default FootballThrill
