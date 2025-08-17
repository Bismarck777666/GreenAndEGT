import { BaseGame, BaseEvent } from 'common/types'
import { Outcome } from './spinTypes'

export type GameSettings = {
    imageURLs: string[]
    lines?: number[][]
    numReelCards: number
    numReels: number
    numImages: number
    wildIndex?: number
    moduleVersion?: number
    screenNumber?: number
    canToggleExpands?: boolean
}

export type AdditionSpins = {
    available: number
    used: number
    respins?: { input: Record<string, unknown>; outcome: Outcome; winAmount?: number; timestamp: Date }[]
    freeSpins?: { input: Record<string, unknown>; outcome: Outcome; winAmount?: number; timestamp: Date }[]
}

export type PlayerBets = {
    betAmount: number
    currency: string
    winAmount?: number
    playerUid: string
}

export type RoundSpin = BaseEvent & {
    playerBets: PlayerBets[]
    totalBetAmount: number
    totalWinAmount: number
    roundNumber: number
    outcome: Outcome
    freeSpins: AdditionSpins
    respins: AdditionSpins
}

export type LiveSlotComplexOptional = Partial<{
    freespinsGame: number
    respinsGame: number
}>

export type SpinType = 'Normal' | 'Free Spins'

export type GameType = 'RESPIN' | 'FREE_SPIN' | 'NORMAL'

export type Spin = {
    betAmount: number
    winAmount: number
    outcome: Outcome
    freeSpins: AdditionSpins
    respins: AdditionSpins
    winAmountAfter?: number
    winAmountBefore?: number
    time: Date
    roundNumber: number
    additionalSpins?: Spin[]
}

export type Spins = {
    spins: Spin[]
}

export type Jackpot = {
    gin: number
    level: number
    name: string
    win: number
}

export enum Status {
    Finished = 'finished',
    FreeSpins = 'freespin',
    Respin = 'respin',
}

export type Section = {
    winAmount: number
    betAmount: number
    gameNumber: number
    respinsGame: number
    freespinsGame: number
    respinsAvailable: number
    freespinsAvailable: number
    jackpot: Jackpot | undefined
    time: Date
    status: Status
}
export type LiveSlot = BaseGame & {
    rounds: RoundSpin[]
    spins: Spin[]
    spinIndex?: number
    errorCode?: string
}
export type Sections = {
    sections: Section[]
}
