import api from 'common/api'
import pageParams from 'common/pageParams'
import { CascadeSpin, Spin } from '../spins'
import { getShowCommand } from './commands/show'
import { startCommand } from './commands/start'
import { SlotGameUrlParameters, ModeType } from './types'
import { GameState } from './GameState'

export const GameManager = {
    sendStartCommand(iframeContentWindow: any) {
        this.sendCommand(iframeContentWindow, startCommand)
    },
    sendShowCommand(iframe: any, spin: Spin | CascadeSpin, gin: number, modeType: ModeType, assetsPath: string) {
        const showCommandData = this.prepareShowCommandData(spin, gin, modeType, assetsPath)

        this.sendCommand(iframe, showCommandData)
    },
    prepareShowCommandData(spin: any, gin: number, modeType: ModeType, assetsPath: string) {
        const command = getShowCommand()
        const showLinesWin = !spin.overflow
        const state = spin.isFreespin ? GameState.FREESPIN : GameState.GAMBLE

        command.iData.gameIdentificationNumber = gin
        command.iData.gin = gin
        command.iData.gameType = modeType.gameType
        command.iData.promoGameType = modeType.promoGameType
        ;(command.login.complex as Record<string, unknown>)[modeType.gameType] = command.iData

        if (assetsPath) {
            command.iData.assetsPath = assetsPath
        }

        command.complex.currentState = {
            ...command.complex.currentState,
            ...spin,
            state,
            showLinesWin,
        }

        command.currencyISO = pageParams.currency
        command.currencyHideCents = pageParams.hideCents
        command.language = pageParams.lang

        return command
    },
    sendCommand(iframe: any, command: any) {
        iframe?.postMessage(
            {
                id: `EventForGame`,
                data: command,
            },
            '*'
        )
    },
    async getEngineParameters(gin: number) {
        const { engineName, engineProps } = await api.getEngineConfig(gin)
        const timestamp = Date.now()

        const gameParameters = {
            gin,
            engine: engineName || '',
            buildTimestamp: timestamp,
            fullHD: !!engineProps.fullHD,
            shouldNotUsePixiResolution: !!engineProps.shouldNotUsePixiResolution,
            shouldUseOwnSpineJS: !!engineProps.shouldUseOwnSpineJS,
            shouldRoundPixels: !!engineProps.shouldRoundPixels,
            shouldUseCacheTimestamp: !!engineProps.shouldUseCacheTimestamp,
            shouldUseMobileResolutionOnDesktop: !!engineProps.shouldUseMobileResolutionOnDesktop,
            isUsingSingleCodeBase: true,
            hasExternalUI: engineProps.hasExternalUI,
            supportTallDevice: !!engineProps.supportTallDevice,
            pixiVersion: engineProps.pixiVersion ?? 'v4',
            gameConfigUrl: engineProps.gameConfigUrl,
            isNonSlotEngine: !!engineProps.isNonSlotEngine,
            isUnavailableInPortrait: engineProps.isUnavailableInPortrait,
            gameType: engineProps.gameType,
            resolutionType: engineProps.resolutionType ?? 'S',
            shouldUseCloudflareImageOptimization: !!engineProps.shouldUseCloudflareImageOptimization,
            isHistoryMode: true,
            shouldForceMobileMode: false,
            assetsPath: engineProps.assetsPath,
            timestamp,
        } as SlotGameUrlParameters

        return gameParameters
    },
}
