import api from 'common/api'
import { showCommand } from './commands/show'
import { startCommand } from './commands/start'
import { LiveSlotGameUrlParameters } from './types'
import { Spin } from '../gameTypes'

export const GameManager = {
    sendStartCommand(iframeContentWindow: any) {
        this.sendCommand(iframeContentWindow, startCommand)
    },
    sendShowCommand(iframe: any, spin: Spin, gin: number) {
        const command = GameManager.prepareShowCommandData(spin, gin)

        this.sendCommand(iframe, command)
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
    prepareShowCommandData({ outcome, freeSpins, respins, betAmount, winAmount }: Spin, gin: number) {
        const show = showCommand
        const { complex } = show.subscribe
        const { spinResult } = complex

        show.settings.gin = gin

        spinResult.reelScreen = outcome.visibleReelScreen
        spinResult.bonusPrizeLine = outcome.bonusPrizeLine
        spinResult.bonusPrizeWonReelIndex = outcome.bonusPrizeWonReelIndex
        spinResult.expandedSymbol = outcome.expandedSymbol
        spinResult.isGameResultCompleted = outcome.isGameResultCompleted
        spinResult.bonusSymbolPos = outcome.bonusSymbolPosition
        spinResult.lines = outcome.lines

        complex.respins.totalWonSpins = respins.available
        complex.freeSpins.totalWonSpins = freeSpins.available
        complex.respins.currentSpin = respins.used
        complex.freeSpins.currentSpin = freeSpins.used
        complex.playerBet = betAmount.toString()
        complex.playerCurrentSpinWin = winAmount.toString()

        return show
    },
    async getEngineParameters(gin: number, timestamp: number) {
        const { engineProps } = await api.getThirdPartyConfig(gin)
        const { gameConfig } = engineProps

        const gameParameters = {
            dontVisualizePortal: false,
            scrollableBody: false,
            demoButtonHomeReload: true,
            shouldShowAdditionalWin: false,
            shouldHideQBets: false,
            doesOperatorSupportReloadFunctionality: false,
            shouldUseCloudflareImageOptimization: false,
            hasCustomLogo: false,
            hasTournament: true,
            shouldUseStaticLogo: false,
            shouldShowInsufficientBalancePopUp: false,
            shouldHideHelpSection: false,
            isThirdPartyConfiguredGame: true,
            promoMode: gameConfig?.promoMode,
            imageURL: gameConfig?.imageURL,
            gameUrl: `${gameConfig?.gameUrl}`,
            testGameUrl: gameConfig?.testGameUrl,
            isThirdPartyConfigured: true,
            currentReConnectIframeIndex: 0,
            gin,
            buildTimestamp: '0',
            preview: true,
            timestamp,
        } as LiveSlotGameUrlParameters

        return gameParameters
    },
}
