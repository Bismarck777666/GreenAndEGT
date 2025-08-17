import { useGame } from 'common/state'
import { KenoGame } from '../gameTypes'
import KenoEngine from '../KenoEngine'

const KenoResult = () => {
    const game = useGame<KenoGame>()

    if (!game) {
        return null
    }

    if (game.version === 'v2') {
        return <KenoEngine gin={game.gin} round={game.outcome as any} />
    }

    return null
}

export default KenoResult
