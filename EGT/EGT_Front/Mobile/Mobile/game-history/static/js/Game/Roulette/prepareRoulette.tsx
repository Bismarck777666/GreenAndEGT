import pageParams from 'common/pageParams'
import { RouletteGame, RouletteType } from './gameTypes'
import { adaptRouletteRemoteDataToLegacy } from './RemoteRoulette/adaptRemoteDataToLegacy'
import { RemoteRouletteType } from './RemoteRoulette/types/backendTypes'
import { AmericanRouletteGins, getNumbersData, isInvalidGame } from './utils'

function isRemoteRouletteType(data: RouletteGame | RemoteRouletteType): data is RemoteRouletteType {
    return data.version === 'v2'
}

const prepareRoulette = (game: RouletteGame | RemoteRouletteType) => {
    if (pageParams.isGamePreview) {
        return game
    }

    let gameData = isRemoteRouletteType(game) ? adaptRouletteRemoteDataToLegacy(game) : game

    const totalBet = Object.values(gameData.bet).reduce((a, b) => a + b, 0)
    const rouletteType: RouletteType = AmericanRouletteGins.includes(gameData.gin) ? 'american' : 'european'
    const invalid = isInvalidGame(gameData.winNumber, rouletteType)
    const numbersData = getNumbersData(gameData.winNumber, rouletteType)
    const multiplier = +(gameData.playerBetPaytable.highPaytableNumbersMultipliers?.[gameData.winNumber] || 0)

    gameData = { ...gameData, gameType: 'Roulette', totalBet, numbersData, multiplier, invalid }

    return gameData
}

export default prepareRoulette
