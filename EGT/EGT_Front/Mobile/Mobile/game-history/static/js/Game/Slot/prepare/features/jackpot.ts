/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'

export default function prepareJackpot(gameInfo: SlotGame) {
    if (gameInfo.jackpotWin?.jackpotType !== 'GOLDEN_COINS_LINK') {
        return
    }

    const { jackpotType, winAmount, jackpotLevel } = gameInfo.jackpotWin

    gameInfo.jackpot = {
        name: jackpotType,
        win: winAmount,
        level: jackpotLevel,
        gin: -1,
    }
}
