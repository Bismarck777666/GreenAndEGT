import { JuggleSpin } from 'Game/Slot/spins'
import { SlotGame } from '../../gameTypes'

export default function prepareJuggleSlot(gameInfo: SlotGame<JuggleSpin>) {
    gameInfo.spins.forEach((spin) => {
        // eslint-disable-next-line no-param-reassign
        gameInfo.juggleWinAmount = spin.juggleLines.reduce((total, line) => total + line.winAmount, 0)
    })
}
