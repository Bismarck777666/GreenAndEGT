import { SlotGame } from 'Game/Slot/gameTypes'

export default function prepareExtremeSlotRespins(gameInfo: SlotGame) {
    if (!gameInfo.respins || gameInfo.freeSpins?.freeSpins.length) {
        return
    }

    for (const { outcome } of gameInfo.respins.respins) {
        gameInfo.spins.push(outcome)
    }
}
