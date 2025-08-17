import { GameType } from 'game-ui-types'
import { slotConfigA } from './slotConfigA'
import { slotConfigB } from './slotConfigB'
import { slotConfigC } from './slotConfigC'
import { slotConfigD } from './slotConfigD'
import { GameConfigurations } from './types'

export const gameConfigurations: GameConfigurations = {
    [GameType.SLOT_CONFIG_A]: {
        viewports: slotConfigA,
    },
    [GameType.SLOT_CONFIG_B]: {
        viewports: slotConfigB,
    },
    [GameType.SLOT_CONFIG_C]: {
        viewports: slotConfigC,
    },
    [GameType.SLOT_CONFIG_D]: {
        viewports: slotConfigD,
    },
    [GameType.SKILL_DICE_CONFIG]: {
        viewports: slotConfigD, // TODO: Use correct config
    },
}

export default gameConfigurations
