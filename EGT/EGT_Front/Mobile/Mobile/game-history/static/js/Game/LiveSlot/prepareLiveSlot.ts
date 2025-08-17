/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import { BaseGame } from 'common/types'
import { LiveSlot, PlayerBets, RoundSpin, Section, Sections, Spin, Status } from './gameTypes'

const addAdditionalSpins = ({ freeSpins, respins, playerBets, roundNumber }: RoundSpin) => {
    const additionalSpins: Spin[] = []
    const { betAmount } = playerBets[0]
    const spinWin = playerBets[0].winAmount ?? 0

    if (freeSpins.freeSpins) {
        freeSpins.freeSpins.forEach(({ outcome, timestamp, winAmount = 0 }, index) => {
            const time = new Date(timestamp)

            additionalSpins.push({
                freeSpins: { available: freeSpins.available, used: index + 1 },
                respins: { available: 0, used: 0 },
                time,
                winAmount,
                betAmount,
                outcome,
                roundNumber,
            })
        })
    }

    if (respins.respins) {
        respins.respins.forEach(({ outcome, timestamp, winAmount = 0 }, index) => {
            const time = new Date(timestamp)
            const freeSpinsData = freeSpins.freeSpins
                ? { available: freeSpins.available, used: freeSpins.used }
                : { available: 0, used: 0 }

            additionalSpins.push({
                freeSpins: freeSpinsData,
                respins: { available: respins.available, used: index + 1 },
                time,
                betAmount,
                winAmount,
                outcome,
                roundNumber,
            })
        })
    }

    additionalSpins.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
    additionalSpins.forEach((spin, index) => {
        spin.winAmountBefore = additionalSpins[index - 1]?.winAmountAfter || spinWin
        spin.winAmountAfter = spin.winAmountBefore + spin.winAmount
        spin.roundNumber += index + 1
    })

    return additionalSpins
}

const getWinAmount = (spins: Spin[], playerBet: PlayerBets): number => {
    const winAmount = spins.length > 0 ? spins[spins.length - 1].winAmountAfter : playerBet.winAmount

    return winAmount ?? 0
}

const getStatus = ({ freeSpins, respins }: RoundSpin): Status => {
    if (respins.available > respins.used) {
        return Status.Respin
    }

    if (freeSpins.available > freeSpins.used) {
        return Status.FreeSpins
    }

    return Status.Finished
}

const prepareLiveSlot = (gameInfo: BaseGame & LiveSlot & Sections) => {
    if ('errorCode' in gameInfo) {
        throw new Error(`${gameInfo.errorCode}`)
    }

    gameInfo.sections = []
    gameInfo.spins = []

    if (gameInfo.jackpot && 'level' in gameInfo.jackpot) {
        gameInfo.jackpot.level += 1
    }

    gameInfo.rounds.forEach((roundSpin) => {
        const additionalSpins = addAdditionalSpins(roundSpin)
        const winAmount = getWinAmount(additionalSpins, roundSpin.playerBets[0])
        const betAmount = roundSpin.playerBets[0].betAmount
        const roundNumber = roundSpin.roundNumber
        const outcome = roundSpin.outcome
        const freeSpins = roundSpin.freeSpins.freeSpins || []
        const respins = roundSpin.respins.respins || []
        const time = new Date(roundSpin.outcome.resultTimeStamp)
        const jackpot = gameInfo.jackpot
        const status = getStatus(roundSpin)
        const section: Section = {
            winAmount,
            betAmount,
            gameNumber: gameInfo.gameNumber,
            respinsGame: roundSpin.respins.used,
            respinsAvailable: roundSpin.respins.available,
            freespinsGame: roundSpin.freeSpins.used,
            freespinsAvailable: roundSpin.freeSpins.available,
            jackpot,
            time,
            status,
        }
        const spin: Spin = {
            winAmount,
            betAmount,
            roundNumber,
            outcome,
            freeSpins: { used: 0, available: 0, freeSpins },
            respins: { used: 0, available: 0, respins },
            time,
            additionalSpins,
        }

        gameInfo.finished = outcome.isGameResultCompleted
        gameInfo.sections.push(section)
        gameInfo.spins.push(spin)
    })

    return gameInfo
}

export default prepareLiveSlot
