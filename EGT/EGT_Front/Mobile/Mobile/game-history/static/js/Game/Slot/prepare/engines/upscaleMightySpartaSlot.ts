/* eslint-disable no-param-reassign */
import { MightySpartaSpin } from '../../spins'
import { SlotGame } from '../../gameTypes'

const prepareAdditionalFields = (gameInfo: SlotGame<MightySpartaSpin>) => {
    const { spins } = gameInfo as any

    const firstSpin = spins[0]

    const additionalFields = ['grandPrize', 'majorPrize', 'coinsWin'] as const

    for (const field of additionalFields) {
        const fieldValue = firstSpin?.[field]

        if (fieldValue && !firstSpin?.overflow) {
            gameInfo[field] = fieldValue
        }

        for (const spin of spins) {
            const spinValue = spin[field]
            const isOverflowed = spin.overflow

            if (!spinValue || isOverflowed) {
                delete spin[field]
            }
        }
    }
}

const calculateBonusSpinsCount = (gameInfo: SlotGame<MightySpartaSpin>) => {
    gameInfo.bonusSpinsAvailable = gameInfo.freeSpins?.availableBonusSpins || 0
    gameInfo.bonusSpinsUsed = gameInfo.freeSpins?.usedBonusSpins || 0

    if (!gameInfo.bonusSpinsAvailable && !gameInfo.bonusSpinsUsed) {
        gameInfo.bonusSpinsAvailable = gameInfo.freeSpins?.bonusSpins || 0
        gameInfo.bonusSpinsUsed = gameInfo.freeSpins?.bonusSpins || 0
    }
}

export default function prepareMightySpartaData(gameInfo: SlotGame<MightySpartaSpin>) {
    prepareAdditionalFields(gameInfo)
    calculateBonusSpinsCount(gameInfo)
}
