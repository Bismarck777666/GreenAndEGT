import { useTranslation } from 'react-i18next'
import { formatDate } from 'i18n'
import { GameMeta, GameSimple } from 'common/types'
import { thirdPartyIconUrls } from 'common/api'
import pageParams from 'common/pageParams'
import { Actions } from 'common/state'
import Value from 'common/Value'
import Button from 'common/Button/Button'
import style from './GameList.module.scss'

const format = /CriOS/i.test(navigator.userAgent) ? 'webp' : 'auto'
const prefix =
    (pageParams.cloudflareEnabled ? `/cdn-cgi/image/format=${format},h=80` : '') +
    window.location.pathname.replace('/Mobile/game-history', '')

const Icon = ({ gin, meta, engineName }: { gin: number; meta: GameMeta; engineName: string }) => {
    const imageUrl =
        thirdPartyIconUrls.get(gin) ?? `${prefix}assets/gameIcons/small/${meta?.icon ?? gin}.jpg?${Date.now()}`
    const backgroundImage = `url(${imageUrl}), radial-gradient(#303030, #222)`
    const hasJackpotLabel = ['MLMJackpot', 'RemoteJackpot'].includes(meta?.jackpot)

    const badgeName = engineName.startsWith('JackpotLink') ? 'label-thumbnail-gc' : 'label-thumbnail-jc'

    return (
        <div className={style.icon} style={{ backgroundImage }}>
            {hasJackpotLabel && <img src={`badges/${badgeName}.png`} />}
        </div>
    )
}

type TableProps = {
    games: GameSimple[]
    gamesMetadata: Record<number, GameMeta>
    actions: Actions
    offset: number
    canLoadMore: boolean
}

const GameList = ({ games, actions, offset, canLoadMore, gamesMetadata }: TableProps) => {
    const { t } = useTranslation('home')

    return (
        <section className={style.GameList}>
            <header className={style.header}>
                <div className={style.headerCell}>
                    {t('gameName')} / {t('time')}
                </div>
                <div className={style.headerCell}>
                    {t('winAmount')} / {t('betAmount')} ({pageParams.currency})
                </div>
            </header>
            {games.map((row, i) => (
                <div className={style.row} key={row.id} onClick={() => actions.select(offset + i)}>
                    <Icon gin={row.gin} meta={gamesMetadata[row.gin]} engineName={row.engineName} />
                    <div className={style.cell}>
                        <div className={style.primary}>{row.gameName}</div>
                        <div className={style.secondary}>{formatDate(row.time, 'time')}</div>
                    </div>
                    <div className={style.cell}>
                        <div className={style.primary}>
                            <Value data={row} name="winAmount" />
                        </div>
                        <div className={style.secondary}>
                            <Value data={row} name="betAmount" />
                        </div>
                    </div>
                </div>
            ))}
            {canLoadMore && (
                <footer>
                    <Button name="showMore" className={style.LoadMore} onClick={actions.more} />
                </footer>
            )}
        </section>
    )
}

export default GameList
