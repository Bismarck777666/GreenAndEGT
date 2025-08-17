/* eslint-disable no-param-reassign */
import { HoldAndSpin } from 'Game/Slot/spins'
import { SlotGame } from '../../gameTypes'

export default function prepareGoldenCoinsLink(gameInfo: SlotGame) {
    if (!gameInfo.coinSpins?.length) {
        return
    }

    // we delete freespinsUsed intentionally as jackpot link games doesn't currently have such and is pointless to show field which value always will be 0/0
    delete (gameInfo as any).freespinsUsed

    gameInfo.spins = gameInfo.coinSpins.map((coinSpin, index) => {
        coinSpin.outcome.totalWinFromSpecialSymbols = coinSpin.coins.total.winAmount

        if (index) {
            coinSpin.outcome.holdAndSpinsPlayed = 1
        }

        return coinSpin.outcome
    })

    const [secondToLastSpin, lastSpin] = gameInfo.spins.slice(-2) as HoldAndSpin[]
    const wasWheelPlayed = lastSpin?.holdAndSpinSymbols.length === 20 && lastSpin.wheelMultiplier > 0

    ;(gameInfo.spins[0] as HoldAndSpin).holdAndSpins = 0

    if (wasWheelPlayed) {
        // this is special case which the engine handles exclusively for game history of prelast spin from hold and spins
        secondToLastSpin.holdAndSpins = -1
        gameInfo.spins[gameInfo.spins.length - 1] = {
            ...secondToLastSpin,
            ...lastSpin,
            jackpotWheelMultiplierValue: lastSpin.wheelMultiplier,
        }
    }
}
