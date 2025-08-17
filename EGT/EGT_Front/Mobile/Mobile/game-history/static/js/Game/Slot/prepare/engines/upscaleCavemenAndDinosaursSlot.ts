/* eslint-disable no-param-reassign */
import { SlotGame } from '../../gameTypes'
import { CavemenSpin } from '../../spins'

export default function prepareCavemenAndDinosaursData(gameInfo: SlotGame) {
    const firstSpin = gameInfo.spins?.[0] as CavemenSpin

    if (firstSpin?.instantWinMultiplier) {
        gameInfo.instantWinMultiplier = firstSpin.instantWinMultiplier
    }
}
