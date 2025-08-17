/* eslint-disable no-param-reassign */
import { SlotGame } from '../gameTypes'
import { Spin } from '../spins'
import prepareCascades, { prepareCascadeIndex } from './features/cascades'
import prepareGambles from './features/gambles'
import prepareFreeSpins from './features/freespins'
import prepareJackpot from './features/jackpot'
import prepareV1Data from './v1/prepareV1Data'
import prepareEngineSpecificData from './engines/engineSpecificData'
import prepareGoldenCoinsLink from './features/goldenCoinsLink'

const prepareSpinIndex = (gameInfo: SlotGame) => {
    if ('spinIndex' in gameInfo && (gameInfo.spinIndex as number) >= 0) {
        const spinIndex = gameInfo.spinIndex as number

        // when the game has coinSpins we use the actual index
        // when the game has freeSpins we use the freeSpin index (offset by 1 because spins[0] is the triggering spin)
        const spinIndexOffset = gameInfo.coinSpins?.length ? 0 : 1

        gameInfo.outcome = gameInfo.spins[spinIndex + spinIndexOffset]
        gameInfo.spins = [gameInfo.outcome as Spin]
    }
}

const prepareSlot = (gameInfo: SlotGame) => {
    if (gameInfo.version === 'v1') {
        prepareV1Data(gameInfo)

        return gameInfo
    }

    gameInfo.spins = [gameInfo.outcome as Spin]
    gameInfo.totalBet = gameInfo.totalBetAmount

    prepareFreeSpins(gameInfo)
    prepareGoldenCoinsLink(gameInfo)
    prepareCascades(gameInfo)
    prepareJackpot(gameInfo)

    prepareEngineSpecificData(gameInfo)

    prepareGambles(gameInfo)
    prepareSpinIndex(gameInfo)
    prepareCascadeIndex(gameInfo)

    return gameInfo
}

export default prepareSlot
