import api from 'common/api'
import pageParams from 'common/pageParams'
import { showCommand } from './commands/show'
import { startCommand } from './commands/start'
import { FootballThrillGameUrlParameters } from './types'
import { GameRound } from '../gameTypes'

export const GameManager = {
    sendStartCommand(iframeContentWindow: any) {
        this.sendCommand(iframeContentWindow, startCommand)
    },
    sendShowCommand(iframe: any, round: GameRound, gin: number, gameNumber: number) {
        const command = GameManager.prepareShowCommandData(round, gin, gameNumber)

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
    prepareShowCommandData(round: GameRound, gin: number, gameNumber: number) {
        const show = { ...showCommand }

        show.settings.gin = gin

        show.subscribe.complex.currentState = {
            ...show.subscribe.complex.currentState,
            winSectors: round.outcome.winSectors,
            boostMultipliers: round.outcome.metadata.boostMultipliers,
            bonusMultipliers: round.outcome.metadata.bonusMultipliers ?? {},
            cards: {
                awayCard: round.outcome.metadata.cards.awayCard,
                homeCard: round.outcome.metadata.cards.homeCard,
            },
            virtualCard: round.outcome.metadata.virtualCard,
            bet: round.playerBets[0].metadata.bets,
            winBets: round.playerBets[0].metadata.winBets,
            gameRoundNumber: gameNumber.toString(),
            boosted: round.playerBets[0].metadata?.buyBonusFeatures?.includes('JokerChance') ?? false,
        }

        show.subscribe.complex.currentBets = { bets: round.playerBets[0].metadata.bets }
        show.currency = round.playerBets[0].currency ?? pageParams.currency
        show.settings.currencyCode = round.playerBets[0].currency ?? pageParams.currency

        return show
    },
    async getEngineParameters(gin: number) {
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
            historyMode: 'perPlayer',
            timestamp: 0,
        } as FootballThrillGameUrlParameters

        return gameParameters
    },
}
