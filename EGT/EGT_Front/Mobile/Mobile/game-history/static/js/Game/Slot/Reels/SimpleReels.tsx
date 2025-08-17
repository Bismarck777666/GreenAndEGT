import { ReactElement, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Button from 'common/Button/Button'
import { GameSettings } from '../gameTypes'
import { MagicGuardiansSpin, OlympusSpin, SpartaSpin } from '../spins'
import style from './Reels.module.scss'

type SimpleReelsProps = {
    gin?: number
    expand?: number[]
    spin?: any
    reels: number[]
    reelsCleaned?: boolean
    values?: { index: number; value: any }[]
    settings: GameSettings
    navigation?: ReactElement | null
}

export const ReelImage = ({ img, value, tinted }: { img?: string; value?: any; tinted: boolean }) => {
    return (
        <div className={`${style.Cell} ${tinted ? style.Tinted : ''}`}>
            <img src={img} style={{ width: '100%', height: 'auto' }} />
            <span className={style.CellValue}>{value}</span>
        </div>
    )
}

export const extractReels = (reels: number[], columns: number) => {
    const table = [] as number[][]
    const rows = reels.length / columns

    reels.forEach((value, index) => {
        ;(table[index % rows] ??= []).push(value)
    })

    return table.slice(1, -1).flat()
}

const useExpand = ({ spin, expand = spin?.expand || [], reels, settings }: SimpleReelsProps) => {
    const [expanded, setExpanded] = useState(!settings.canToggleExpands)

    if (!expand?.length && !spin?.specialExpand?.length) {
        return [null, reels] as const
    }

    const button = settings.canToggleExpands ? (
        <Button
            icon={expanded ? 'collapse' : 'expand'}
            className={style.ToggleExpand}
            name="wild"
            onClick={() => setExpanded(!expanded)}
        />
    ) : null

    if (!expanded) {
        return [button, reels] as const
    }

    const values = reels.map((value, index) => {
        const reelIndex = index % settings.numReels
        const rowIndex = Math.floor(index / settings.numReels)
        const isIncludedIn = (arr: number[]) =>
            arr.some((reel, i) => i % 2 === 0 && reel === reelIndex && arr[i + 1] === rowIndex)

        if (isIncludedIn(expand)) {
            return settings.wildIndex ?? -1
        }

        return (spin as OlympusSpin)?.specialExpand?.find((e) => isIncludedIn(e.cells))?.card ?? value
    })

    return [button, values] as const
}

const useTitle = ({ spinType, bonusSpin = false }: MagicGuardiansSpin & SpartaSpin) => {
    const type = bonusSpin ? 'BONUS' : spinType
    const { t } = useTranslation('spinsTypes')

    if (type === 'BONUS' || type === 'SUPERGAME') {
        return <div className={style.SpinType}>{t(type)}</div>
    }

    return null
}

const SimpleReels = ({ expand, spin, reels, reelsCleaned, settings, values, navigation }: SimpleReelsProps) => {
    const transposedReels = reelsCleaned ? reels : extractReels(reels, settings.numReels)
    const [toggleExpand, reelsInfo] = useExpand({ expand, spin, reels: transposedReels, settings })
    const tinted = ((spin?.tintedPositions ?? []) as number[])?.flatMap((x, i, a) =>
        i % 2 === 0 ? [a[i + 1] * settings.numReels + x] : []
    )

    return (
        <div className={style.SimpleReels} style={{ '--columns': settings.numReels } as any}>
            {useTitle(spin ?? {})}
            {reelsInfo.map((id, i) => (
                <ReelImage
                    key={i}
                    img={settings.imageURLs[id]}
                    value={values?.find((v) => v.index === i)?.value}
                    tinted={tinted.includes(i)}
                />
            ))}
            <div className={style.Actions}>
                {navigation}
                {toggleExpand}
            </div>
        </div>
    )
}

export default SimpleReels
