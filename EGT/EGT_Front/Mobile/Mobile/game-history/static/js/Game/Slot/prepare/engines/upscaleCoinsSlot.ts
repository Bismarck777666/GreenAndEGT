/* eslint-disable no-param-reassign */
import { SlotGame } from 'Game/Slot/gameTypes'

const prepareAdditionalFields = (gameInfo: SlotGame) => {
    const { spins } = gameInfo as any
    const firstSpin = spins[0]
    const field = 'coinsWin' as const
    const fieldValue = firstSpin?.[field]

    if (fieldValue) {
        gameInfo[field] = fieldValue
    }
}

export default function prepareGoldenCoins(gameInfo: SlotGame) {
    prepareAdditionalFields(gameInfo)
}
