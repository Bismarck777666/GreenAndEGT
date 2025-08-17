import Section from 'common/Section/Section'
import { useGame } from 'common/state'
import pageParams from 'common/pageParams'
import { KenoGame } from './gameTypes'
import GameSummary from './GameSummary'
import style from './Keno.module.scss'

const Keno = () => {
    const game = useGame<KenoGame>()

    return (
        <div className={style.GameInfo}>
            <GameSummary game={game} />
            {!pageParams.isGamePreview && (
                <Section
                    name="gamble"
                    className={style.Gamble}
                    data={game.gambles.gambles}
                    fields={['winAmountBefore', 'winAmountAfter', 'color', 'card']}
                    alwaysShowNavigation
                />
            )}
        </div>
    )
}

export default Keno
