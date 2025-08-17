/* eslint-disable no-param-reassign */
import { SlotGame } from 'Game/Slot/gameTypes'

const mapRespins = (spins: any[], respins: any) => {
    if (!respins) {
        return spins
    }

    for (let i = 0; i < spins.length; i++) {
        const triggeringSpin = spins[i]
        const nextSpins = triggeringSpin.respins

        if (!nextSpins) {
            continue
        }

        const respinCardId = triggeringSpin.bonusPrizes[triggeringSpin.bonusPrizeCardPosition[0]][1]

        for (let j = 0; j < nextSpins; j++) {
            const nextSpin = spins[i + 1]

            if (nextSpin) {
                nextSpin.respin = true

                if (triggeringSpin.bonusPrizes) {
                    nextSpin.respinCardId = respinCardId
                }

                triggeringSpin.respin = false
                triggeringSpin.respinCardId = -1

                i += 1
            }
        }
    }

    return spins
}

export default function prepareOrientStoryRespins(gameInfo: SlotGame) {
    if (!gameInfo.respins) {
        return
    }

    // In case of respin during freespins, respins will be part of the freespins array
    if (!gameInfo.freeSpins?.freeSpins.length) {
        const { respins } = gameInfo.respins

        for (const { outcome } of respins) {
            gameInfo.spins.push(outcome)
        }
    }

    if (gameInfo.outcome?.bonusPrizes) {
        gameInfo.spins = mapRespins(gameInfo.spins, gameInfo.respins)
    }
}
