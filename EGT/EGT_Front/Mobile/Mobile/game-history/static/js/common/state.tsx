import pageParams from 'common/pageParams'
import { createContext, useContext, useEffect, useState } from 'react'
import { BaseGame, GameMeta, GameSimple } from './types'
import api from './api'

type ListParams = { startDate: Date; endDate: Date; page?: number }

function useAppState<T extends BaseGame | null>() {
    const [game, setGame] = useState(null as T)
    const [games, setGames] = useState([] as GameSimple[])
    const [gamesMetadata, setGamesMetadata] = useState({} as Record<number, GameMeta>)
    const [tab, setTab] = useState('currentGame' as 'currentGame' | 'allGames')
    const [params, setParams] = useState<ListParams>({
        startDate: new Date(),
        endDate: new Date(),
    })
    const [index, setIndex] = useState(0)
    const [loaded, setLoaded] = useState({} as Record<number | 'range' | 'game', boolean>)
    const [error, setError] = useState(false)
    const [loading, setLoading] = useState(false)
    const [loadingOnRefresh, setLoadingOnRefresh] = useState(true)
    const actions = {
        home: () => {
            document.body.scrollTop = 0
            document.documentElement.scrollTop = 0
            setGame(null as T)
        },
        select: (newIndex: number, shouldRefetchGame = true) => {
            if (newIndex < 0 || newIndex >= games.length) {
                return
            }

            setIndex(newIndex)

            if (shouldRefetchGame) {
                setLoaded((state) => ({ ...state, game: false }))
                setLoading(true)

                api.game(games[newIndex]).then((gameData) => {
                    setLoaded((state) => ({ ...state, game: true }))
                    setLoading(false)
                    // eslint-disable-next-line no-param-reassign
                    gameData.promoGameType = gamesMetadata[gameData.gin]?.promoMode ?? ''

                    if (!gameData.error) {
                        setGame(gameData as any as T)
                    }
                })
            }

            if (newIndex === games.length - 1 && !loaded.range) {
                actions.more()
            }
        },
        prev: () => actions.select(index + 1),
        // Used for live casino in order to reload pending games after outcome
        refresh: (loadingScreen = true) => {
            setLoadingOnRefresh(loadingScreen)
            setParams((current) => ({ ...current, page: 0 }))
        },

        next: () => actions.select(index - 1),
        more: () => {
            setParams((current) => ({ ...current, page: (current.page ?? 0) + 1 }))
        },
        setRange: setParams,
        setGamesMetadata,
        setTab: (name: typeof tab) => {
            if (name !== tab) {
                setTab(name)
                setParams((current) => ({ ...current, page: 0 }))
            }
        },
        clear: () => {
            actions.home()
            setGames([])
        },
        reload: () => {
            setParams({ startDate: new Date(), endDate: new Date() })
        },
        test: async (value: string | BaseGame) => {
            const prefix = 'http://localhost:10001/history?system=localhost&nsType=SEAMLESS&format=JSON&language=en&id='
            const url = typeof value === 'string' ? `${value.includes('/') ? '' : prefix}${value}` : ''

            setError(false)
            setLoading(true)
            try {
                const { errorCode, msg } = url ? await fetch(url).then((r) => r.json()) : value
                const { gameIdentificationNumber, complex, ...rest } = msg

                setGame({ errorCode, gin: gameIdentificationNumber, ...complex, ...rest })
            } catch (e) {
                setError(true)
            }
            setLoading(false)
        },
    }

    ;(window as any).actions = actions

    if (pageParams.isGamePreview) {
        useEffect(() => {
            api.tokenizedGame()
                .then(setGame)
                .catch((e) => {
                    // eslint-disable-next-line no-console
                    console.error(e)
                })
        }, [])
    } else {
        useEffect(() => {
            const { startDate, endDate, page } = params
            const initialGames = page ? games : []
            const gins = tab === 'allGames' ? {} : { gin: pageParams.gin }
            let outdatedParams = false

            if (!loaded[params.page ?? 0]) {
                setLoading(loadingOnRefresh)

                api.list({ from: startDate, to: endDate, page, games: initialGames, ...gins, exclude: ['CANCELED'] })
                    .then((data) => {
                        if (!outdatedParams) {
                            setLoading(false)
                            setLoaded((pages) => ({ ...pages, range: !data.hasMore }))
                            setGames(data.games)
                        }
                    })
                    .catch(() => {
                        if (!outdatedParams) {
                            setError(true)
                            setLoading(false)
                        }
                    })

                setLoadingOnRefresh(true)
            }

            return () => {
                outdatedParams = true
            }
        }, [params, tab])

        useEffect(() => {
            if (game) {
                const newIndex = games.findIndex((gameItem) => gameItem.gameNumber === game.gameNumber)

                const shouldRefetch = !game.finished

                actions.select(newIndex, shouldRefetch)
            }
        }, [games])

        useEffect(() => {
            api.loadGamesMetadata().then(setGamesMetadata)
        }, [])
    }

    return [{ games, game, gamesMetadata, params, tab, loading, loaded, error, index }, actions] as const
}

export type AppState<T = BaseGame> = ReturnType<typeof useAppState>[0] & T
export type Actions = ReturnType<typeof useAppState>[1]

const AppContext = createContext([{}, {}] as any as ReturnType<typeof useAppState>)

const useAppContext = () => useContext(AppContext)

export function useGame<T = unknown>() {
    return useAppContext()[0].game as T & BaseGame
}

export const AppProvider = ({ children }: { children: any }) => {
    const state = useAppState<BaseGame>()

    return <AppContext.Provider value={state}>{children}</AppContext.Provider>
}

export default useAppContext
