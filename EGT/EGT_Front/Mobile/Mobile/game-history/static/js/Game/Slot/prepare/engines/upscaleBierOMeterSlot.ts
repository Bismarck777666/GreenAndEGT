/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'

export default function prepareBierOMeterSlot(gameInfo: SlotGame) {
    const { freeSpins } = gameInfo.freeSpins

    if (gameInfo.mysteryWheelWinAmount === 0) {
        delete gameInfo.mysteryWheelWinAmount
    }

    const { available, used } = freeSpins.reduce(
        (total, spin) => {
            if (spin.outcome.nextSpinRespin) {
                total.available += 1
            }

            if (spin.outcome.respin) {
                total.used += 1
            }

            return total
        },
        { available: 0, used: 0 }
    )

    gameInfo.respinsAvailable = available
    gameInfo.respinsUsed = used
}
