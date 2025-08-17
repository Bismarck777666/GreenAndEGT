import { RouletteGame } from '../gameTypes'
import { RemoteRouletteType, RemoteRouletteSectorBet } from './types/backendTypes'

function adaptToLegacyBet(bets: RemoteRouletteSectorBet[]) {
    const playerBets: Record<string, number> = {}

    bets.forEach((bet) => {
        playerBets[bet.betId] = bet.money
    })

    return playerBets
}

export const adaptRouletteRemoteDataToLegacy = (data: RemoteRouletteType): RouletteGame => {
    const round = data.rounds[0]
    const player = round.playerBets[0]
    const playerBets: Record<string, number> = adaptToLegacyBet(player.metadata.roulette.sectorBets)

    const legacyData: RouletteGame = {
        ...data,
        state: 'win',
        finished: round.outcome.winNumber !== -1,
        winNumber: round.outcome.winNumber,
        playerBetPaytable: {
            paytableId: 0,
            name: '',
            highPaytableNumbersMultipliers: round.outcome.dynamicMultipliers,
        },
        multiplier: 0,
        numbersData: [],
        invalid: false,
        bet: playerBets,
        winAmount: player.winAmount ?? 0,
        totalBet: player.betAmount ?? 0,
        version: 'v1',
        complex: {},
    }

    return legacyData
}
