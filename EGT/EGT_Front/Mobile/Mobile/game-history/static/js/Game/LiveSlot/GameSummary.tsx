import Section from 'common/Section/Section'
import pageParams from 'common/pageParams'
import { useNavigation } from 'common/Button/Navigation'
import { useTranslation } from 'react-i18next'
import { LiveSlot, Sections, LiveSlotComplexOptional, Spins, Spin } from './gameTypes'
import Reels from './Reels/Reels'
import Navigation from '../Navigation'
import style from './LiveSlot.module.scss'

const gameSpecific: (keyof LiveSlotComplexOptional)[] = ['respinsGame', 'freespinsGame']
const fields = ['betAmount', 'winAmount', 'gameNumber', ...gameSpecific, 'jackpot', 'time', 'status'] as const

const findSpinRecursively = (spins: Spin[], spinIndex: number): Spin | undefined => {
    for (const spin of spins) {
        if (spin.roundNumber === spinIndex) {
            return spin
        }

        if (spin.additionalSpins) {
            const foundSpin = findSpinRecursively(spin.additionalSpins as Spin[], spinIndex)

            if (foundSpin) {
                return foundSpin
            }
        }
    }

    return undefined
}

const getSpin = (game: LiveSlot): Spin | undefined => {
    if (game.spinIndex !== undefined) {
        return findSpinRecursively(game.spins, game.spinIndex)
    }

    return undefined
}

export const GameSummary = ({ game }: { game: LiveSlot & Sections & Spins }) => {
    if (!game || !game.rounds || !game.sections) {
        return null
    }

    const [navigation, currentIndex] = useNavigation(
        game.rounds,
        useTranslation().t('spins'),
        false,
        `${game.gameNumber}`
    )
    const spin = getSpin(game) || game.spins[currentIndex]
    const timestamp = new Date(spin.time).getTime()
    const data = game.sections[currentIndex]
    const additionalSpins = spin.additionalSpins || []

    return (
        <>
            {pageParams.isGamePreview ? (
                <Reels gin={game.gin} spin={spin} timestamp={timestamp} />
            ) : (
                <Section fields={fields} data={[data]} important={['winAmount']}>
                    <Navigation />
                    <div className={style.ReelsContainer}>
                        <Reels gin={game.gin} spin={spin} timestamp={timestamp} />
                        <div className={style.Actions}>{navigation}</div>
                    </div>
                </Section>
            )}
            {!pageParams.isGamePreview && additionalSpins.length !== 0 && (
                <Section
                    name="spins"
                    header={null}
                    className={style.Freespins}
                    data={additionalSpins.slice(0)}
                    fields={['winAmountBefore', 'winAmountAfter', 'time']}
                    fieldsFirst
                    alwaysShowNavigation
                    navigationRefreshId={`${game.gameNumber}.freeSpins`}
                >
                    {(spinData) => (
                        <Reels gin={game.gin} spin={spinData} timestamp={new Date(spinData.time).getTime()} />
                    )}
                </Section>
            )}
        </>
    )
}

export default GameSummary
