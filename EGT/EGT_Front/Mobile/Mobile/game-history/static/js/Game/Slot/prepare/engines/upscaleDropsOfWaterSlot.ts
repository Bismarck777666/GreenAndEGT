/* eslint-disable no-param-reassign */
import { SlotGame } from 'Game/Slot/gameTypes'
import { WaterSpin } from 'Game/Slot/spins'
import { TransferResponseV2 } from 'common/types'

const mapRespins = (spins: WaterSpin[]) => {
    const scattersWinAmount: Record<number, number> = {}

    for (const spin of spins) {
        Object.assign(scattersWinAmount, spin.scattersWinAmount)

        spin.scattersWinAmount = { ...scattersWinAmount }
    }
}

export default function prepareDropsOfWater(gameInfo: SlotGame & TransferResponseV2) {
    if (gameInfo.respins) {
        gameInfo.spins.push(...gameInfo.respins.respins.map((elem: any) => elem.outcome))
    }

    mapRespins(gameInfo.spins as WaterSpin[])
}
