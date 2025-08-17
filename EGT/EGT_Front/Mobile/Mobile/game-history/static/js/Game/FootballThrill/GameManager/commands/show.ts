import pageParams from 'common/pageParams'
import { CardsOutcome, SlotValue, VirtualCard } from '../types'

export const showCommand: {
    command: 'show'
    currency: string
    balance: number
    language: string
    settings: {
        gin: number
        portalUid: string
        currencyCode: string
        portalCodeUid: string
        betValues: number[]
        limits: {
            game: {
                min: number
                max: number
            }
            slots: {
                Home: { min: number; max: number }
                Away: { min: number; max: number }
                Draw: { min: number; max: number }
                Home55: { min: number; max: number }
                Home75: { min: number; max: number }
                Home95: { min: number; max: number }
                Home105: { min: number; max: number }
                Away55: { min: number; max: number }
                Away75: { min: number; max: number }
                Away95: { min: number; max: number }
                Away105: { min: number; max: number }
            }
        }
        multipliers: Record<string, unknown>
    }
    portalOptions: {
        isSoundMuted: boolean
        soundState: boolean
        fullscreen: boolean
    }
    jackpotState: {
        gameNumber: string
        jackpotTriggered: boolean
    }
    jackpotSettings: {
        jackpot: boolean
        jackpotMaxBet: number
        jackpotMinBet: number
    }
    subscribe: {
        complex: {
            currentBets?: {
                bets: SlotValue
            }
            currentState: {
                bettingDuration: number
                boostMultipliers: SlotValue
                bonusMultipliers?: SlotValue
                bet?: SlotValue
                virtualCard?: VirtualCard
                winAmount?: number
                winBets?: SlotValue
                winSectors?: string[]
                boosted?: boolean
                cards: CardsOutcome
                gameRoundNumber: string
                gameSequence: number
                gin: number
                roundStartTime: number
                state: string
                stateEntryTimestamp: number
            }
            history: {
                gin: number
                history: Array<{
                    gameSequence: string
                    winSectors: string[]
                    outcome: CardsOutcome
                    boostMultipliers: SlotValue
                    bonusMultipliers: SlotValue
                    virtualCard: VirtualCard
                }>
            }
        }
    }
    sessionKey: string
    screenName: string
    portalCode: string
    nsPlayerId: string
    tcpHost: string
    tcpPort: string
    tcpProtocol: string
    gameName: string
    playerIdToken: string
    sendTotalsInfo: boolean
    showRtp: boolean
    currencyInfo: Record<string, unknown>
    shouldShowChanceOfMaxWin: boolean
    shouldShowAdditionalWin: boolean
    shouldShowUTCTime: boolean
    shouldShowGameHistory: boolean
    gameHistoryUrl: string
    gameHistoryApi: string
} = {
    command: 'show',
    currency: 'EUR',
    balance: 0,
    language: pageParams.lang,
    settings: {
        gin: 0,
        portalUid: '123',
        currencyCode: 'EUR',
        portalCodeUid: '123',
        betValues: [20, 40, 100, 500, 2500, 50000],
        limits: {
            game: {
                min: 20,
                max: 1000,
            },
            slots: {
                Home: { min: 20, max: 500 },
                Away: { min: 20, max: 500 },
                Draw: { min: 20, max: 500 },
                Home55: { min: 20, max: 500 },
                Home75: { min: 20, max: 500 },
                Home95: { min: 20, max: 500 },
                Home105: { min: 20, max: 500 },
                Away55: { min: 20, max: 500 },
                Away75: { min: 20, max: 500 },
                Away95: { min: 20, max: 500 },
                Away105: { min: 20, max: 500 },
            },
        },
        multipliers: {
            Home: 1,
            Away: 1,
            Draw: 11,
            Home55: 2,
            Home75: 6,
            Home95: 15,
            Home105: 40,
            Away55: 2,
            Away75: 6,
            Away95: 15,
            Away105: 40,
        },
    },
    portalOptions: {
        isSoundMuted: true,
        soundState: true,
        fullscreen: false,
    },
    jackpotState: {
        gameNumber: '-1',
        jackpotTriggered: false,
    },
    jackpotSettings: {
        jackpot: false,
        jackpotMaxBet: 100000,
        jackpotMinBet: 1000,
    },
    subscribe: {
        complex: {
            currentState: {
                bettingDuration: 0,
                boostMultipliers: {},
                bonusMultipliers: { Home: 0, Away: 0 },
                bet: { Away: 1 },
                virtualCard: {
                    rank: 'A',
                    multiplier: 0,
                },
                winAmount: 0,
                winBets: { Away: 0 },
                winSectors: ['Away'],
                boosted: false,
                cards: {
                    awayCard: {
                        uid: 131,
                        cardIndex: 3,
                        rank: '3',
                        suit: 'hearts',
                        score: 3,
                    },
                    homeCard: {
                        uid: 415,
                        cardIndex: 51,
                        rank: 'A',
                        suit: 'spades',
                        score: 1,
                    },
                },
                gameRoundNumber: '0',
                gameSequence: 0,
                gin: 0,
                roundStartTime: 0,
                state: 'HISTORY_MODE',
                stateEntryTimestamp: 0,
            },
            history: {
                gin: 0,
                history: [
                    {
                        gameSequence: '95380',
                        winSectors: ['Home'],
                        outcome: {
                            homeCard: {
                                uid: 357,
                                cardIndex: 45,
                                rank: '8',
                                suit: 'spades',
                                score: 8,
                            },
                            awayCard: {
                                uid: 382,
                                cardIndex: 18,
                                rank: '7',
                                suit: 'diamonds',
                                score: 7,
                            },
                        },
                        boostMultipliers: { Home55: 5 },
                        bonusMultipliers: {},
                        virtualCard: {
                            rank: '9',
                            multiplier: 3,
                        },
                    },
                ],
            },
        },
    },
    sessionKey: 'session-abc123',
    screenName: 'Player1',
    portalCode: 'gameportal',
    nsPlayerId: 'player-789',
    tcpHost: 'localhost',
    tcpPort: '8080',
    tcpProtocol: 'ws',
    gameName: 'cardbattle',
    playerIdToken: 'token-xyz456',
    sendTotalsInfo: true,
    showRtp: true,
    currencyInfo: {},
    shouldShowChanceOfMaxWin: true,
    shouldShowAdditionalWin: false,
    shouldShowUTCTime: false,
    shouldShowGameHistory: true,
    gameHistoryUrl: 'https://example.com/game-history',
    gameHistoryApi: 'https://api.example.com/history',
}
