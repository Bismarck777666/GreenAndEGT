/* eslint-disable no-param-reassign */
import { BaseGame } from 'common/types'
import { SlotGame } from '../../gameTypes'
import { CascadeSlotGame, CascadeSlotSpin, Spin } from '../../spins'

const isCascade = <T extends BaseGame>(gameInfo: T): gameInfo is T & CascadeSlotGame => {
    return gameInfo.version === 'v2' && 'cascades' in gameInfo.outcome
}

export default function prepareCascades(gameInfo: SlotGame) {
    if (!isCascade(gameInfo)) {
        return
    }

    for (const spin of gameInfo.spins) {
        for (const cascade of spin.cascades) {
            cascade.overflow = spin.overflow ?? 0
            cascade.isFreespin = spin.isFreespin
            cascade.freespinsUsed = spin.freespinsUsed
            cascade.freespins = spin.freespins
            cascade.expand = (cascade.expand ?? []).concat(cascade.unexpandable ?? [])
        }
    }
}

export function prepareCascadeIndex(gameInfo: SlotGame) {
    if (!isCascade(gameInfo)) {
        return
    }

    const selectedCascade = gameInfo.outcome.cascades[gameInfo.cascadeIndex ?? -1]

    if (selectedCascade) {
        gameInfo.outcome = selectedCascade as any
        gameInfo.spins = [gameInfo.outcome as Spin & CascadeSlotSpin]
    }
}
