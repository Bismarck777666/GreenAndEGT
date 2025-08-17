import { Card } from './Card'

export const jackpots = {
    MLM: ['clubs', 'diamonds', 'hearts', 'spades'],
    EQ: ['bronze', 'silver', 'gold', 'platinum'],
    GC: ['mini', 'minor', 'major', 'grand'],
}

export const Jackpot = ({ jackpot }: { jackpot: { name: string; level: number } }) => {
    const { name, level } = jackpot

    if (name.match(/EQ|Egypt/)) {
        return <div>{jackpots.EQ[level]}</div>
    }

    return name.match(/GOLDEN/) ? <div>{jackpots.GC[level]}</div> : <Card name={jackpots.MLM[level]} />
}
