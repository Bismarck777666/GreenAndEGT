import { SlotGame } from '../../gameTypes'
import prepareOrientStory from './upscaleOrientStorySlot'
import prepareMagicGuardians from './upscaleMagicGuardiansSlot'
import prepareMightySparta from './upscaleMightySpartaSlot'
import prepareDropsOfWater from './upscaleDropsOfWaterSlot'
import prepareCavemenAndDinosaurs from './upscaleCavemenAndDinosaursSlot'
import prepareGoldenCoins from './upscaleCoinsSlot'
import prepareEmpressCharm from './upscaleEmpressCharmSlot'
import prepareJuggleSlot from './upscaleJuggleSlot'
import prepareBierOMeterSlot from './upscaleBierOMeterSlot'
import prepareCoinGobblerSlot from './upscaleCoinGobblerSlot'
import prepareExtremeSlot from './upscaleExtremeSlot'

const prepareEngineData = {
    UpscaleOrientStoryDeluxeSlot: prepareOrientStory,
    UpscaleOrientStorySlot: prepareOrientStory,
    UpscaleMagicGuardiansSlot: prepareMagicGuardians,
    UpscaleMightySpartaSlot: prepareMightySparta,
    UpscaleDropsOfWaterSlot: prepareDropsOfWater,
    UpscaleCavemenAndDinosaursSlot: prepareCavemenAndDinosaurs,
    UpscaleCoinsSlot: prepareGoldenCoins,
    UpscaleEmpressCharmSlot: prepareEmpressCharm,
    UpscaleJuggleSlot: prepareJuggleSlot,
    UpscaleBierOMeterSlot: prepareBierOMeterSlot,
    UpscaleCoinGobblerSlot: prepareCoinGobblerSlot,
    UpscaleExtremeSlot: prepareExtremeSlot,
} as const

export default function prepareEngineSpecificData(gameInfo: SlotGame) {
    const engineName = gameInfo.engineName as keyof typeof prepareEngineData

    prepareEngineData[engineName]?.(gameInfo as any)
}
