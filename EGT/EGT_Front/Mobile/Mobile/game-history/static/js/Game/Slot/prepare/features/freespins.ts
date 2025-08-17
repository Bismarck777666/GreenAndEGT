/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'

const calculateFreespins = (gameInfo: SlotGame, available: number) => {
    const { freeSpins } = gameInfo.freeSpins

    let freespinsUsed = 0

    for (const { outcome } of freeSpins) {
        // we are sending 0 to trick the engines that freespins are about to start, which will make them show win visualization on GH freespins
        if (outcome.bonusSpin) {
            outcome.isFreespin = freespinsUsed > 0
            outcome.bonusSpinsUsed = 0
            outcome.bonusSpins = freeSpins.length - available
        } else {
            freespinsUsed += 1
            outcome.isFreespin = true
            outcome.freespinsUsed = 0
            outcome.freespins = available
        }

        gameInfo.spins.push(outcome)
    }
}

export default function prepareFreeSpins(gameInfo: SlotGame) {
    gameInfo.freeSpins ??= {
        available: 0,
        used: 0,
        freeSpins: [],
    }

    const { available, used } = gameInfo.freeSpins

    gameInfo.freespinsAvailable = available
    gameInfo.freespinsUsed = used

    calculateFreespins(gameInfo, available)
}
