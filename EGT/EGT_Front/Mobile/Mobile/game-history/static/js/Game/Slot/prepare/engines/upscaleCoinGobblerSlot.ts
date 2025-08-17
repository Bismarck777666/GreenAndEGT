/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'

export default function prepareCoinGobblerSlot(gameInfo: SlotGame) {
    if (!gameInfo.respins) {
        return
    }

    gameInfo.respinsAvailable = gameInfo.respins.available
    gameInfo.respinsUsed = gameInfo.respins.used
    gameInfo.maxExposureReached = gameInfo.maxExposure?.reached
}
