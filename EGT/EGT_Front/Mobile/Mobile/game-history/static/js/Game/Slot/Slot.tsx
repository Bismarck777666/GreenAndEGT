import { useGame } from 'common/state'
import pageParams from 'common/pageParams'
import Section from 'common/Section/Section'
import GameSummary from './GameSummary'
import { SlotGame, SlotComplexOptional } from './gameTypes'
import { AdditionalSpinsSection } from './Sections/AdditionalSpinsSection'
import style from './Slot.module.scss'

const Slot = () => {
    const game = useGame<SlotGame>()

    return (
        <div className={style.GameInfo}>
            <GameSummary game={game} />
            {!pageParams.isGamePreview && (
                <>
                    <AdditionalSpinsSection game={game} />
                    <Section
                        name="gamble"
                        className={style.Gamble}
                        data={game.gambles.gambles}
                        fields={['winAmountBefore', 'winAmountAfter', 'color', 'card']}
                        alwaysShowNavigation
                    />
                    <Section
                        name="pickMeBonus"
                        className={style.ExtraSection}
                        data={(game as SlotComplexOptional).pickMultipliers}
                        fields={['winMultiplier', 'loseMultiplier', 'totalMultiplier', 'pickEventTime']}
                        alwaysShowNavigation
                    />
                </>
            )}
        </div>
    )
}

export default Slot
