import Section from 'common/Section/Section'
import { SpartaSpin, Spin } from '../spins'
import Reels from '../Reels/Reels'
import style from '../Slot.module.scss'
import { SlotGame } from '../gameTypes'

const optional = ['grandPrize', 'majorPrize', 'coinsWin', 'totalWinFromSpecialSymbols'] as const

export function AdditionalSpinsSection({ game }: { game: SlotGame }) {
    const extraWild = game.spins?.[1]?.extraWild ?? -1

    return (
        <Section
            name="spins"
            header={
                game.settings?.imageURLs && extraWild >= 0 ? <img src={game.settings.imageURLs[extraWild]} /> : null
            }
            className={style.Freespins}
            data={game.spins?.slice(1) as (Spin & Partial<SpartaSpin>)[]}
            fields={['winAmountBefore', ...optional, 'winAmountAfter', 'time'] as any}
            fieldsFirst
            alwaysShowNavigation
        >
            {(spin) => (
                <Reels
                    spin={spin}
                    gin={game.gin}
                    version={game.version}
                    settings={game.settings}
                    promoGameType={game.promoGameType}
                />
            )}
        </Section>
    )
}
