import { useTranslation } from 'react-i18next'
import pageParams from 'common/pageParams'
import { t as tRoot } from 'i18next'
import { formatDate } from 'i18n'
import { BaseGame } from './types'
import { Jackpot } from './Jackpot'
import { Card } from './Card'

const fields = {
    money: [
        'betAmount',
        'winAmount',
        'bet',
        'totalBet',
        'grandPrize',
        'majorPrize',
        'coinsWin',
        'choiceWinAmount',
        'winAmountBefore',
        'winAmountAfter',
        'mysteryWheelWinAmount',
        'mysteryWinAmount',
        'totalWinFromSpecialSymbols',
        'juggleWinAmount',
        'bombJackpotWinAmount',
    ],
    boolean: ['exclusiveBet', 'exclusiveWin', 'maxExposureReached'],
    time: ['time', 'timeKeno', 'pickEventTime'],
    usage: [
        'gamblesUsed',
        'freespinsUsed',
        'respinsUsed',
        'bonusSpinsUsed',
        'supergamesUsed',
        'freespinsGame',
        'respinsGame',
    ],
    cards: ['color', 'card'],
    jackpot: ['jackpot'],
    betBonus: ['instantWinMultiplier'],
    freespinBonus: ['freespinBonusWinAmount'],
    collect: ['winMultiplier', 'loseMultiplier'],
    status: ['status'],
}
const types = Object.keys(fields) as (keyof typeof fields)[]

export const format = {
    money(value?: number, name?: string, maxCharacters?: number) {
        if (value === undefined) {
            return name === 'winAmount' ? tRoot('pending') : ''
        }

        const main = `${Math.floor(value / 100)}`
            .split('')
            .map((e, i, arr) => `${(arr.length - i) % 3 === 0 ? ' ' : ''}${e}`)
            .join('')
            .trim()

        const cents = pageParams.hideCents ? '' : `.${(value % 100).toString().padStart(2, '0')}`

        const scale = maxCharacters
            ? Math.min(1, maxCharacters / (main.length + cents.length - Math.floor(main.length / 4) * 0.5))
            : 1

        const money = (
            <strong style={{ fontSize: `${scale}em`, whiteSpace: 'nowrap' }}>
                {main}
                {cents}
            </strong>
        )

        if (name === 'basic') {
            return money
        }

        return (
            <div>
                {money}
                <span style={{ fontSize: '0.8em', fontWeight: 'normal', marginLeft: '0.5em' }}>
                    {pageParams.currency}
                </span>
            </div>
        )
    },
    time(value: string | Date) {
        if (typeof value === 'string') {
            // eslint-disable-next-line no-param-reassign
            value = `${value.replace(/\s+/g, ' ')}+0:00`
        }

        return formatDate(new Date(value))
    },
    usage(value: number, name: string, data: any) {
        return `${value}/${data[name.replace(/(Used|Game)$/, 'Available')]}`
    },
    jackpot(jackpot: BaseGame['jackpot']) {
        if (!jackpot) {
            return null
        }

        return (
            <>
                <Jackpot jackpot={jackpot} />
                <div>{format.money(jackpot.win)}</div>
            </>
        )
    },
    cards(value: number, name: string) {
        const type = {
            // supposed to be red + black
            color: ['hearts', 'spades'],
            // supposed to be clubs, diamonds, hearts, spades
            card: ['spades', 'hearts', 'hearts', 'spades'],
        }[name as 'color' | 'card'][value]

        return <Card name={type} />
    },
    betBonus(value: number, name: string, data: any) {
        return (
            <div style={{ display: 'flex', whiteSpace: 'pre' }}>
                {value} x {format.money(data.totalBet, 'basic')} = {format.money(value * data.totalBet)}
            </div>
        )
    },
    freespinBonus(value: number, name: string, data: any) {
        if (data.freespinBonusWinType === 'BETBONUS') {
            return format.betBonus(value, name, data)
        }

        return 0
    },
    collect(value: number) {
        const { t } = useTranslation('pickMeBonus')

        if (value === 0) {
            return t('collect')
        }

        return value
    },
    default: (value: any) => value,
    boolean(value: boolean) {
        const { t } = useTranslation()

        return value ? t('yes') : t('no')
    },
    status(value: string) {
        const { t } = useTranslation('status')

        const key = value
            .split(' ')
            .map((word, i) => `${word[0][i === 0 ? 'toLowerCase' : 'toUpperCase']()}${word.slice(1)}`)
            .join('')

        // V2 uses values as INPROGRESS and MYSTERYWHEELEND

        return t(key.toUpperCase()) || value
    },
}

const Value = ({ data, name }: { data: any; name: string }) => {
    const type = types.find((t) => fields[t].includes(name)) || 'default'

    return format[type](data[name], name, data)
}

export default Value
