/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'

export default function prepareMagicGuardiansData(gameInfo: SlotGame) {
    if (!gameInfo.superGames) {
        return
    }

    const { used, available } = gameInfo.superGames

    gameInfo.supergamesUsed = used
    gameInfo.supergamesAvailable = available
}
