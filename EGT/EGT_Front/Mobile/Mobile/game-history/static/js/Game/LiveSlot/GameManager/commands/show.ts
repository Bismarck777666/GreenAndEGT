import { BonusSpins, SpinResult } from 'Game/LiveSlot/spinTypes'

export const showCommand: {
    command: 'show'
    currency: string
    balance: number
    settings: {
        gin: number
    }
    portalOptions: {
        isSoundMuted: boolean
    }
    jackpotState: {
        gameNumber: string
    }
    jackpotSettings: {
        jackpot: boolean
    }
    language: string
    subscribe: {
        complex: {
            state: 'OUTCOME'
            gameRoundNumber: string
            currentGameRoundSpin: number
            totalGameRoundSpins: number
            elapsedTime: number
            playerBet: string
            playerCurrentSpinWin: string
            playerTotalWin: string
            playerTotalFreeSpinWin: string
            spinResult: SpinResult
            respins: BonusSpins
            freeSpins: BonusSpins
        }
    }
} = {
    command: 'show',
    currency: 'EUR',
    balance: 0,
    settings: {
        gin: 0,
    },
    portalOptions: {
        isSoundMuted: true,
    },
    jackpotState: { gameNumber: '-1' },
    jackpotSettings: {
        jackpot: false,
    },
    language: 'en',
    subscribe: {
        complex: {
            state: 'OUTCOME',
            gameRoundNumber: '',
            currentGameRoundSpin: 1,
            totalGameRoundSpins: 5,
            elapsedTime: 0,
            playerBet: '-1',
            playerCurrentSpinWin: '-1',
            playerTotalWin: '-1',
            playerTotalFreeSpinWin: '-1',
            spinResult: {
                lines: [],
                bonusPrizeLine: [],
                bonusPrizeWonReelIndex: -1,
                reelScreen: [],
                expandedSymbol: -1,
                isGameResultCompleted: true,
                bonusSymbolPos: [],
            },
            respins: {
                currentSpin: 0,
                totalWonSpins: 0,
                wonInCurrentSpin: 0,
            },
            freeSpins: {
                currentSpin: 0,
                totalWonSpins: 0,
                wonInCurrentSpin: 0,
            },
        },
    },
}
