import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigation } from 'common/Button/Navigation'
import { GameSettings } from '../gameTypes'
import { CascadeSpin } from '../spins'
import SimpleReels, { extractReels } from './SimpleReels'
import style from './Reels.module.scss'

type CascadeReelsProps = { gin: number; settings: GameSettings; spin: CascadeSpin }

const getCellIndexes = (cells: number[], columns: number) => {
    const indexes = [] as number[]

    for (let i = 0; i < cells.length; i += 2) {
        indexes.push(cells[i] + cells[i + 1] * columns)
    }

    return indexes
}

const CascadeReels = ({ gin, settings, spin: { cascades } }: CascadeReelsProps) => {
    const [navigation, index, setIndex] = useNavigation(cascades, useTranslation().t('cascade'))
    const cascade = cascades[index]

    useLayoutEffect(() => setIndex(0), [cascades])

    if (!cascade) {
        return null
    }

    const unexpandable = 'unexpandable' in cascade ? getCellIndexes(cascade.unexpandable, settings.numReels) : []

    const reels = extractReels(cascade?.reels ?? [], settings.numReels).map((e, i) =>
        unexpandable.includes(i) ? settings.wildIndex ?? e : e
    )

    return (
        <div className={`${style.Reels} ${style.CascadeReels}`}>
            <SimpleReels
                gin={gin}
                reels={reels}
                reelsCleaned
                settings={settings}
                expand={'expand' in cascade ? cascade.expand : []}
                navigation={navigation}
            />
        </div>
    )
}

export default CascadeReels
