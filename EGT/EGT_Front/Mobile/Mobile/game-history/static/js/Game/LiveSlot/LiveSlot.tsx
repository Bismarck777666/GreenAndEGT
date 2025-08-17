import { useGame } from 'common/state'
import GameSummary from './GameSummary'
import { Sections, LiveSlot as Slot } from './gameTypes'
import style from './LiveSlot.module.scss'

const LiveSlot = () => {
    const game = useGame<Slot & Sections>()

    return (
        <div className={style.GameInfo}>
            <GameSummary game={game} />
        </div>
    )
}

export default LiveSlot
