import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { formatDate } from 'i18n'
import useAppContext, { AppState, Actions } from 'common/state'
import { useCalendar } from './Calendar/Calendar'
import GameList from './GameList/GameList'
import Error from '../common/Error/Error'
import style from './Home.module.scss'

const getDate = (date: Date) => {
    const [year, month, day] = [date.getFullYear(), date.getMonth() + 1, date.getDate()]

    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
}

const splitByDate = <T extends { time: Date }>(rows: T[]) => {
    let current: { date: string; items: T[] }
    const dates: typeof current[] = []
    let lastDate: string

    rows.forEach((row) => {
        const date = getDate(row.time)

        if (date !== lastDate) {
            dates.push((current = { date, items: [] }))
            lastDate = date
        }

        current.items.push(row)
    })

    return dates
}

const Tabs = ({ tab, setTab }: { tab: AppState['tab']; setTab: Actions['setTab'] }) => {
    const { t } = useTranslation('home')
    const tabs = ['currentGame', 'allGames'] as const

    return (
        <nav className={style.Tabs}>
            {tabs.map((name) => (
                <a
                    key={name}
                    className={`${style.Tab} ${tab === name ? style.active : ''}`}
                    onClick={() => setTab(name)}
                >
                    <span>{t(name)}</span>
                </a>
            ))}
        </nav>
    )
}

const Days = ({ showHeaders }: { showHeaders: boolean }) => {
    const [state, actions] = useAppContext()
    const { t } = useTranslation('home')
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const dates = splitByDate(state.games.map((game) => (game.gin ? game : game.jackpot!)))
    let offset = 0

    return (
        <div className={style.Days}>
            {dates.length === 0 && <div className={style.Empty}>{t('noRecords')}</div>}
            {dates.map(({ date, items }, index) => {
                const list = (
                    <GameList
                        games={items}
                        gamesMetadata={state.gamesMetadata}
                        offset={offset}
                        actions={actions}
                        canLoadMore={index === dates.length - 1 && !state.loaded.range}
                    />
                )

                offset += items.length

                return (
                    <Fragment key={date}>
                        {showHeaders && <div className={style.DayHeader}>{formatDate(new Date(date), 'date')}</div>}
                        {list}
                    </Fragment>
                )
            })}
        </div>
    )
}

const Home = () => {
    const [state, actions] = useAppContext()
    const calendar = useCalendar({ range: state.params, setRange: actions.setRange })
    const includesMultipleDays = getDate(calendar.range.startDate) !== getDate(calendar.range.endDate)

    return (
        <>
            {calendar.element}
            {calendar.isOpen || (
                <>
                    <Tabs tab={state.tab} setTab={actions.setTab} />
                    {state.error ? <Error /> : <Days showHeaders={includesMultipleDays} />}
                </>
            )}
        </>
    )
}

export default Home
