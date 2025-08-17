import api from 'common/api'
import pageParams from 'common/pageParams'
import { getShowCommand } from './commands/show'
import { startCommand } from './commands/start'
import { BaseRound } from '../round'

export const GameManager = {
    sendStartCommand(iframeContentWindow: any) {
        this.sendCommand(iframeContentWindow, startCommand)
    },
    sendShowCommand(iframe: any, round: BaseRound, gin: number, gameType: string) {
        const showCommandData = GameManager.prepareShowCommandData(round, gin, gameType)

        this.sendCommand(iframe, showCommandData)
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
    prepareShowCommandData(round: BaseRound, gin: number, gameType: string) {
        const commandData = getShowCommand()

        commandData.iData.gameIdentificationNumber = gin
        commandData.iData.gin = gin
        commandData.iData.gameType = gameType
        ;(commandData.login.complex as Record<string, unknown>)[gin] = commandData.iData

        commandData.complex.currentState = {
            ...commandData.complex.currentState,
            ...round,
        }

        commandData.currencyISO = pageParams.currency
        commandData.currencyHideCents = pageParams.hideCents
        commandData.language = pageParams.lang

        return commandData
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
        }

        return gameParameters
    },
}
