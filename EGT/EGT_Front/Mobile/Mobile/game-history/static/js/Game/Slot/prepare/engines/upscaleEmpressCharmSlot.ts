/* eslint-disable no-param-reassign */
import { SlotGame } from 'Game/Slot/gameTypes'

export default function prepareEmpressCharmData(gameInfo: SlotGame) {
    const { betAmount, collectables, freeSpins = {} } = gameInfo as any

    const { coins = 0 } = collectables ?? {}

    const { bonusCoefficient = 0, bonusWinType = null, used = 0, available = 0 } = freeSpins

    gameInfo.bet = betAmount
    gameInfo.collectedCoins = coins
    gameInfo.freespinBonusWinAmount = bonusCoefficient
    gameInfo.freespinBonusWinType = bonusWinType
    // We are setting this a second time (first time in prepareFreeSpins) because for this game it receives an undefined object and doesn't
    // show the field in the in-game history. At some point there might be a revision in the original method and this will be unnecessary.
    gameInfo.freespinsUsed = used
    gameInfo.freespinsAvailable = available
}
