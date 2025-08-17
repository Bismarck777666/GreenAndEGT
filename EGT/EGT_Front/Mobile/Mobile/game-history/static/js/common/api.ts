import { JACKPOTS, isJackpot } from 'common/gins'
import prepareGame from 'Game/prepareGame'
import { RoundSpin } from 'Game/LiveSlot/gameTypes'
import pageParams from './pageParams'
import {
    GameSimple,
    TransferRow,
    JackpotResponse,
    BaseGame,
    GameMeta,
    TransferResponse,
    TransferResponseV1,
    TransferResponseV2,
    MultiplayerTransferResponseV2,
} from './types'

const { hostname, search, origin } = window.location

const ENDPOINTS = {
    HOSTS: {
        localhost: origin,
        demo: 'https://demo-pod.games.amusnet.io',
        staging: 'https://staging-pod.games.amusnet.io',
    },
    PATHS: {
        v1: '/game-history/transfers',
        v2: '/game-history/v2/transfers',
        tokenised: '/game-history/v2/tokenised-transfers',
        multiplayer: '/multiplayer',
        portals: '/game-history/v2/portals',
    },
}

const searchParams = Object.fromEntries(new URLSearchParams(search))
const cdnName = hostname.replace(/\.cdn\.amusnet\.io/, '') as keyof typeof ENDPOINTS.HOSTS
const server = searchParams.server ? `https://${searchParams.server}.games.amusnet.io` : ''
const apiHost = new URL(server || searchParams.api || ENDPOINTS.HOSTS[cdnName]).origin
const portalPath = '../../'

export const thirdPartyIconUrls = new Map<number, string>()

const apiRoot = {
    v1: `${apiHost}${ENDPOINTS.PATHS.v1}`,
    v2: `${apiHost}${ENDPOINTS.PATHS.v2}`,
}

const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${pageParams.token}`,
}

let config: {
    gameEngines: Record<string, any>
    gameConfig: Record<number, any>
    currencyInfo: Record<string, { displayType: string }>
}

const merge = (a: Partial<GameSimple>, b: GameSimple) => {
    // we want to show OUT time, but need to use IN id (requesting OUT id works for slots, but not roulettes)
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    return a.direction === 'IN' ? Object.assign(a, b, { id: a.id! }) : Object.assign(b, a, { id: b.id })
}

const getEngineName = (gin: number) => {
    const { gameEngines } = config

    return Object.keys(gameEngines).find((name) => gameEngines[name].gins.includes(gin)) ?? ''
}

const processTransfers = (rows: GameSimple[], hasMore: boolean) => {
    const result = {} as Record<number, GameSimple>

    rows.forEach((row) => {
        // eslint-disable-next-line no-multi-assign
        const current = (result[row.gameNumber] ??= {} as any)

        current.engineName = getEngineName(row.gin)

        if (isJackpot(row.gin)) {
            Object.assign(current, { jackpot: merge(current.jackpot ?? {}, row) })
        } else {
            result[row.gameNumber] = merge(current, row)
        }
    })
    Object.values(result).forEach((row) => {
        if (row.jackpot && !row.jackpot.added && row.winAmount !== undefined) {
            // eslint-disable-next-line no-param-reassign
            row.winAmount += row.jackpot.winAmount ?? 0
            // eslint-disable-next-line no-param-reassign
            row.jackpot.added = true
        }
    })

    // Delete jackpots when they are played the next day (gin transfer does not exist, hybrid portal)
    for (const [key, row] of Object.entries(result)) {
        if (!row.gin) {
            delete result[key as any]
        }
    }

    const sorted = Object.values(result).sort((a, b) => {
        if (+a.time !== +b.time) {
            return +b.time - +a.time
        }

        // in case of OUT + IN/IN_AND_OUT at the same time (bet which collects gambleable amount) - OUT is considered older
        return (a.direction === 'OUT' ? 1 : 0) - (b.direction === 'OUT' ? 1 : 0)
    })

    if (!hasMore) {
        return sorted
    }

    const lastRealGame = [...sorted].reverse().find((g) => g.gameNumber) ?? sorted[sorted.length - 1]

    return sorted.slice(0, sorted.indexOf(lastRealGame) + 1)
}

const getDate = (date: Date, type: 'start' | 'end') => {
    const result = new Date(date)
    const [hours, minutes, seconds] = type === 'start' ? [0, 0, 0] : [23, 59, 59]

    result.setHours(hours, minutes, seconds)

    return result.toISOString().replace(/\..*/, '')
}

export const PAGE_SIZE = 50

type TransferStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELED'
type TransfersParams = { from: Date; to: Date; page?: number; gin?: number; exclude?: TransferStatus[] }

let jackpots: GameSimple[] = []

export const api = {
    async config() {
        config ??= await fetch(`${portalPath}lib/games.config.json?v=${Date.now()}`).then((r) => r.json())

        // temporarily handle feature flags related to games config
        if (sessionStorage.getItem('deluxeMerge') === 'true') {
            const { gameEngines } = config

            gameEngines.UpscaleOrientStoryDeluxeSlot.gins.push(...gameEngines.UpscaleExtraCrownDeluxeSlot.gins)
            gameEngines.UpscaleExtraCrownDeluxeSlot.gins = []
        }

        return config
    },
    async engineMetadata(engineName: string) {
        try {
            const engineMetadata = await fetch(
                `${portalPath}Mobile/games/${engineName}/assets/engineMetadata.json?${Date.now()}`
            ).then((r) => r.json())

            return engineMetadata
        } catch (e) {
            // eslint-disable-next-line no-console
            console.warn(`Unable to fetch engineMetadata.json for engine ${engineName}`)

            return { isHistoryModeEnabled: false }
        }
    },
    async getThirdPartyConfig(gin: number) {
        try {
            const response = await fetch(`${portalPath}third-party-configured-games/${gin}/config.json?v=${Date.now()}`)
            const gameConfig = await response.json()
            const { gameType, isMultiplayer = true } = gameConfig

            return {
                engineProps: { isThirdPartyConfigured: true, gameType, isMultiplayer, gameConfig },
                isHistoryModeEnabled: true,
            }
        } catch (ginError) {
            // eslint-disable-next-line no-console
            console.warn('Game is not third party: ', ginError)

            return {
                engineProps: { isThirdPartyConfigured: false, gameType: null, isMultiplayer: null, gameConfig: null },
                isHistoryModeEnabled: false,
            }
        }
    },
    async portalPromoModes() {
        const apiURL = `${apiHost}${ENDPOINTS.PATHS.portals}`
        const { promoModes } = await fetch(`${apiURL}/${pageParams.portalUid}/${pageParams.token}`)
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Invalid response'))))
            .then((data) => ({
                ...data,
                promoModes: Array.isArray(data.promoModes) ? data.promoModes : [],
            }))
            .catch(() => ({ promoModes: [] }))

        return promoModes
    },
    async getEngineConfig(gin: number) {
        const { gameEngines, gameConfig } = await api.config()
        const engineName = getEngineName(gin)

        if (gameConfig[gin]) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { gins, ...engineProps } = gameEngines[engineName]
            const engineMetadata = await api.engineMetadata(engineName)

            const isHistoryModeEnabled = [engineMetadata, engineMetadata.games?.[gin]].some(
                (e) => e?.isHistoryModeEnabled
            )

            return { engineName, isHistoryModeEnabled, engineProps: { ...engineProps, ...gameConfig[gin] } }
        }

        if (engineName === '') {
            const { engineProps, isHistoryModeEnabled } = await api.getThirdPartyConfig(gin)

            return { engineProps, isHistoryModeEnabled }
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { isHistoryModeEnabled, games, ...engineProperties } = await api.engineMetadata(engineName)

        return { engineName, isHistoryModeEnabled, engineProps: { ...games[gin], ...engineProperties } }
    },
    async getVersion(gin: number) {
        const { isHistoryModeEnabled } = await api.getEngineConfig(gin)

        return isHistoryModeEnabled ? 'v2' : 'v1'
    },
    async fetch<T>(url: string, apiVersion: 'v1' | 'v2' = 'v1', isMultiplayerGame = false) {
        const suffix = isMultiplayerGame ? ENDPOINTS.PATHS.multiplayer : ''
        const res = await fetch(`${apiRoot[apiVersion]}${suffix}${url}`, { headers })
        const json = await res.json()

        return json as T
    },
    async getPromoGameType(gin: number, gamePromoModeConfig: Record<string, { modeType: string }> = {}) {
        const portalPromoModes = await api.portalPromoModes()

        for (const promoMode of portalPromoModes) {
            const [currentPromoMode, promoGin] = promoMode.split('.')

            if (gamePromoModeConfig[currentPromoMode] && parseInt(promoGin, 10) === gin) {
                return gamePromoModeConfig[currentPromoMode].modeType
            }
        }

        return ''
    },
    loadGamesMetadata() {
        return new Promise<Record<number, GameMeta>>((resolve) => {
            window.parent.postMessage({ from: 'game-history', to: 'game-platform', type: 'requestGamesMetadata' }, '*')
            window.addEventListener('message', ({ data }) => {
                if (data?.type === 'gamesMetadata') {
                    const games = data.data as ({ gin: number } & GameMeta)[]

                    resolve(Object.fromEntries(games.map(({ gin, ...props }) => [gin, props])))
                }
            })
        })
    },
    async transfers({ from, to, page = 0, gin, exclude }: TransfersParams) {
        const params = new URLSearchParams({
            limit: `${PAGE_SIZE}`,
            from: getDate(from, 'start'),
            to: getDate(to, 'end'),
            ...(gin ? { gin: `${gin}` } : {}),
            ...(exclude ? { excludedStatus: exclude.join(',') } : {}),
            offset: `${(page ?? 0) * PAGE_SIZE}`,
        })
        const rows = await api.fetch<TransferRow[]>(`?${params}`, 'v2')

        pageParams.currency ||= rows[0]?.currency

        return rows.map(({ time, gameIdentificationNumber, ...rest }) => ({
            gin: gameIdentificationNumber,
            time: new Date(`${time}Z`.replace('ZZ', 'Z')),
            ...rest,
        }))
    },
    async transfer<T extends TransferResponse>(id: string, apiVersion: 'v1' | 'v2', isMultiplayerGame = false) {
        const isUsingV2 = apiVersion === 'v2'

        if (isMultiplayerGame && isUsingV2) {
            return api.fetch<MultiplayerTransferResponseV2<RoundSpin>>(`/${id}`, apiVersion, isMultiplayerGame)
        }

        if (isUsingV2) {
            return api.fetch<TransferResponseV2>(`/${id}`, apiVersion)
        }

        const { errorCode, msg } = await api.fetch<T & TransferResponseV1>(`/${id}`)
        const { gameIdentificationNumber, complex, ...rest } = msg

        return {
            errorCode,
            gin: gameIdentificationNumber,
            ...(complex as (T & TransferResponseV1)['msg']['complex']),
            ...(rest as Omit<(T & TransferResponseV1)['msg'], 'gameIdentificationNumber' | 'complex'>),
        }
    },
    async tokenizedTransfer<T>(isMultiplayerGame = false) {
        const suffix = isMultiplayerGame ? ENDPOINTS.PATHS.multiplayer : ''
        const apiURL = `${apiHost}${ENDPOINTS.PATHS.tokenised}${suffix}`
        const response = await fetch(`${apiURL}/${pageParams.token}`)

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        const json = await response.json()

        return json as T
    },
    async jackpots(params: TransfersParams) {
        if (!params.gin) {
            jackpots = []
        } else if (jackpots.length >= (params.page ?? 0) * PAGE_SIZE) {
            const newJackpots = (
                await Promise.all(Object.values(JACKPOTS).map((gin) => api.transfers({ ...params, gin })))
            )
                .flat()
                .filter((e) => e.winAmount)
            const newDetails = await Promise.all(newJackpots.map(({ id }) => api.transfer<JackpotResponse>(id, 'v2')))
            // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
            const gameJackpots = newJackpots.filter((_, i) => newDetails[i].gin === +params.gin!)

            jackpots = params.page ? [...jackpots, ...gameJackpots] : gameJackpots
        }

        return jackpots
    },
    async jackpot(jackpot: GameSimple, version: 'v1' | 'v2') {
        const jackpotInfo = (await api.transfer<JackpotResponse>(jackpot.id, version)) as any

        if ('outcome' in jackpotInfo) {
            Object.assign(jackpotInfo, jackpotInfo.outcome)
        }

        return (
            jackpotInfo && {
                name: jackpot?.gameName,
                gin: jackpot?.gin,
                win: jackpot.winAmount,
                ...('jackpotLevel' in jackpotInfo ? { level: jackpotInfo.jackpotLevel } : jackpotInfo.rounds?.[0]),
            }
        )
    },
    async list({ games = [], ...params }: TransfersParams & { games?: GameSimple[] }) {
        const [newGames, newJackpots] = await Promise.all([api.transfers(params), api.jackpots(params), api.config()])
        const hasMore = newGames.length === PAGE_SIZE

        await this.updateThirdPartyIconUrls(newGames)

        pageParams.hideCents = config.currencyInfo[pageParams.currency]?.displayType === 'hideCents'

        return {
            games: processTransfers([...games, ...newGames, ...newJackpots], hasMore),
            hasMore,
        }
    },
    async game({ id, gin, time, gameName, jackpot }: GameSimple) {
        const { engineProps, engineName } = await api.getEngineConfig(gin)
        const isMultiplayerGame = engineProps?.isMultiplayer ?? false
        const version = await api.getVersion(gin)
        const [gameInfo, jackpotInfo] = await Promise.all([
            id
                ? api.transfer<TransferResponse<BaseGame>>(id, version, isMultiplayerGame).catch((e) => ({ error: e }))
                : ({} as BaseGame),
            jackpot ? api.jackpot(jackpot, version).catch(() => undefined) : undefined,
        ])

        const gameType = engineProps?.gameType
        const { winAmount = 0, bombJackpotWinAmount = 0 } = gameInfo as BaseGame

        return prepareGame({
            engineName,
            version,
            gameName: gameName ?? jackpot?.gameName,
            time,
            ...gameInfo,
            gameType,
            winAmount: winAmount + (jackpotInfo?.winAmount ?? jackpotInfo?.win ?? 0) + bombJackpotWinAmount,
            jackpot: jackpotInfo,
        }) as BaseGame
    },
    async tokenizedGame() {
        const { engineProps, engineName } = await api.getEngineConfig(pageParams.gin)
        const isMultiplayerGame = engineProps?.isMultiplayer || false
        const transferData = await api.tokenizedTransfer<TransferResponseV2>(isMultiplayerGame)
        const { promoMode, gameType } = engineProps
        const promoGameType = await api.getPromoGameType(transferData.gin, promoMode)

        return prepareGame({
            ...transferData,
            promoGameType,
            engineName,
            version: 'v2',
            spinIndex: pageParams.spinIndex,
            cascadeIndex: pageParams.cascadeIndex,
            gameType,
        })
    },
    async updateThirdPartyIconUrls(newGames: GameSimple[]) {
        const thirdPartyGamesGins = Array.from(
            new Set(newGames.filter((x) => !x.engineName && !thirdPartyIconUrls.has(x.gin)).map((x) => x.gin))
        )

        await Promise.all(
            thirdPartyGamesGins.map(async (gin) => {
                const conf = await api.getThirdPartyConfig(gin)
                const url = conf.engineProps.gameConfig?.imageURL.small.replace('./', portalPath)

                thirdPartyIconUrls.set(gin, url)
            })
        )
    },
}

export default api
