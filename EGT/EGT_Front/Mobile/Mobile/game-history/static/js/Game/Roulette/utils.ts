import { NumberColor, NumberData, RouletteType } from './gameTypes'

export const AmericanRouletteGins: number[] = [591]

export const InvalidGameNumbersData: NumberData[] = [
    { value: '?' },
    { value: '?' },
    { value: '', isWin: true },
    { value: '?' },
    { value: '?' },
]

const NUMBERS_ORDER: Record<RouletteType, number[]> = {
    european: [
        6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15,
        19, 4, 21, 2, 25, 17, 34,
    ],
    american: [
        0, 28, 9, 26, 30, 11, 7, 20, 32, 17, 5, 22, 34, 15, 3, 24, 36, 13, 1, 37, 27, 10, 25, 29, 12, 8, 19, 31, 18, 6,
        21, 33, 16, 4, 23, 35, 14, 2,
    ],
}

const COLORS: Record<NumberColor, number[]> = {
    red: [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36],
    black: [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35],
    green: [0, 37],
}

const AmericanDoubleZeroNumber = 37

function getNumberData(number: number): NumberData {
    const value = number === AmericanDoubleZeroNumber ? '00' : `${number}`

    const color = Object.keys(COLORS).find((key) => COLORS[key as NumberColor].includes(number)) as NumberColor

    return { value, color }
}

function getNeigboursNumbersData(
    winNumber: number,
    position: 'left' | 'right',
    rouletteType: RouletteType
): NumberData[] {
    const numbersOrder = NUMBERS_ORDER[rouletteType]

    const winNumberIndex = numbersOrder.indexOf(winNumber)

    const neighboursOffsets = position === 'left' ? [-2, -1] : [1, 2]

    return neighboursOffsets.map((offset) =>
        getNumberData(numbersOrder[(winNumberIndex + offset + numbersOrder.length) % numbersOrder.length])
    )
}

export function isInvalidGame(winNumber: number, rouletteType: RouletteType) {
    return !NUMBERS_ORDER[rouletteType].includes(winNumber)
}

export function getNumbersData(winNumber: number, rouletteType: RouletteType): NumberData[] {
    if (isInvalidGame(winNumber, rouletteType)) {
        return InvalidGameNumbersData
    }

    const leftNumbersData = getNeigboursNumbersData(winNumber, 'left', rouletteType)

    const winNumberData = { ...getNumberData(winNumber), isWin: true }

    const rightNumbersData = getNeigboursNumbersData(winNumber, 'right', rouletteType)

    return [...leftNumbersData, winNumberData, ...rightNumbersData]
}
