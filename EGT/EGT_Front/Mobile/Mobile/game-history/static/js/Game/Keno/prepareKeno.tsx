/* eslint-disable no-param-reassign */
import GINS from 'common/gins'
import { GambleData } from 'common/types'
import { KenoGame } from './gameTypes'

const prepareKeno = (game: KenoGame) => {
    const bgImageURLs: string[] = []

    const KENO_IMAGES = {
        [GINS.SUPERB_KENO]: {
            default: ['pick_number.png'],
            drawn: ['drawn_number.png'],
            match: ['selected_number.png', 'hit_mark.png'],
            selected: ['selected_number.png'],
        },
        [GINS.HOT_KENO]: {
            default: ['pick_number.png'],
            drawn: ['pick_number.png', 'drawn_ball.png'],
            match: ['hit_number_btn.png', 'hit_ball.png'],
            selected: ['selected_number.png'],
        },
    }

    const calculateGambleAmounts = (winFromCards: number, gambleData: GambleData) => {
        for (const gamble of gambleData.gambles) {
            gamble.winAmountBefore = winFromCards
            gamble.winAmountAfter = gamble.winAmount * 2

            winFromCards *= 2
        }
    }

    const prepareGambles = (): void => {
        game.gambles ??= {
            available: 0,
            used: 0,
            gambles: [],
        }

        const {
            gambles,
            outcome: { winFromCards },
        } = game

        game.gamblesAvailable = gambles.available
        game.gamblesUsed = gambles.used

        calculateGambleAmounts(winFromCards, gambles)
    }

    for (let i = 0; i < game.outcome.allNumbers; i++) {
        const number = i + 1
        const numberType =
            (['match', 'selected', 'drawn'] as const).find((name) => game.outcome[`${name}Numbers`].includes(number)) ??
            'default'
        const backgroundImage = KENO_IMAGES[game.gin][numberType]
            .map((name) => `url(${process.env.PUBLIC_URL}/keno-assets/${game.gin}/${name})`)
            .join(', ')

        bgImageURLs.push(backgroundImage)
    }

    const { exclusiveBet, exclusiveWin } = game.outcome

    Object.assign(game, {
        timeKeno: game.time,
        gameType: 'Keno',
        bgImageURLs,
        exclusiveBet,
        exclusiveWin,
        totalBet: game.totalBetAmount,
    })

    prepareGambles()

    if (game.gin === GINS.HOT_KENO) {
        delete game.exclusiveBet
        delete game.exclusiveWin
    }

    if (game.gin === GINS.KENO_UNIVERSE) {
        game.totalBetAmount ??= game.bet
    }

    return game
}

export default prepareKeno
