import { FootballThrill } from './gameTypes'

const prepareFootballThrill = (gameInfo: FootballThrill) => {
    if (gameInfo.status.trim() === '') {
        return null
    }

    return gameInfo
}

export default prepareFootballThrill
