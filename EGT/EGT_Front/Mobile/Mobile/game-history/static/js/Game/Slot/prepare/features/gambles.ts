/* eslint-disable no-param-reassign */
import { Spin } from 'Game/Slot/spins'
import { GambleData } from 'common/types'
import { SlotGame } from '../../gameTypes'

const calculateGambleAmounts = (spins: Spin[], gambleData: GambleData) => {
    let winAmount = spins[spins.length - 1].winAmountAfter ?? 0

    for (const gamble of gambleData.gambles) {
        gamble.winAmountBefore = winAmount
        gamble.winAmountAfter = gamble.winAmount * 2

        winAmount *= 2
    }
}

export default function prepareGambles(gameInfo: SlotGame) {
    gameInfo.gambles ??= {
        available: 0,
        used: 0,
        gambles: [],
    }

    const { spins, gambles } = gameInfo

    gameInfo.gamblesAvailable = gambles.available
    gameInfo.gamblesUsed = gambles.used

    calculateGambleAmounts(spins, gambles)
}
