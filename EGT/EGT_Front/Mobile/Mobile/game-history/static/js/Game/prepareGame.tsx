import prepareKeno from './Keno/prepareKeno'
import prepareLiveSlot from './LiveSlot/prepareLiveSlot'
import prepareRoulette from './Roulette/prepareRoulette'
import prepareSlot from './Slot/prepare/prepareSlot'
import prepareFootball from './FootballThrill/prepareFootballThrill'

const prepareGame = (game: any) => {
    try {
        if (/LiveSlot$/.test(game.gameType)) {
            return prepareLiveSlot(game)
        }

        if (['RLTJSlot', 'Roulette'].includes(game.gameType)) {
            return prepareRoulette(game)
        }

        if (/FootballThrill$/.test(game.gameType)) {
            return prepareFootball(game)
        }

        if (/(J|EQ)Slot$/.test(game.gameType)) {
            return prepareSlot(game)
        }

        if (/JPoker$/.test(game.gameType)) {
            Object.assign(game, { gameType: 'Poker', totalBet: game.bet })
        }

        if (/Keno$/.test(game.gameType)) {
            return prepareKeno(game)
        }

        return game
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error)

        return { ...game, error }
    }
}

export default prepareGame
