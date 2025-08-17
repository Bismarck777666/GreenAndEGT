/* eslint-disable no-multi-assign */
/* eslint-disable no-param-reassign */
import GINS, { JACKPOTS, SPECIAL_SLOT_GINS } from 'common/gins'
import { BaseGame, Gamble } from 'common/types'
import { type SlotComplexOptional, type SlotComplex, GameSettings, SlotGame } from '../../gameTypes'
import { WaterSpin, SpartaSpin, BaseSpin, CavemenSpin } from '../../spins'

const environment = window.location.hostname.replace(/\.cdn\.amusnet\.io/, '')

const FEATURES_INCOMPATIBLE_WITH_FREESPINS = ['respinsUsed', 'pickMultipliers']

type GameName = keyof typeof GINS
type GameMutation<T extends BaseSpin = BaseSpin> = (
    gameInfo: BaseGame & SlotComplex<T> & SlotComplexOptional,
    firstSpin: T
) => void

const fixImages = ({ settings }: { settings: GameSettings }) => {
    settings.imageURLs = settings.imageURLs.map((e: string, i: any) => e.replace(/\/(0\.png|null)$/, `/${i}.png`))
}

const setImages = ({ settings }: { settings: GameSettings }) => {
    settings.imageURLs = settings.imageURLs.map((e: string, i: any) => e.replace(/\/[^/]*$/, `/${i}.png`))
}

const gameSpecifics: Partial<Record<GameName, GameMutation<any>>> = {
    DROPS_OF_WATER: (({ spins }) => {
        let drops = {} as any
        const scattersWinAmount: Record<number, number> = {}

        spins.forEach((spin: any) => {
            if (Object.hasOwn(spin, 'scattersWinAmount')) {
                Object.assign(scattersWinAmount, spin.scattersWinAmount)
                spin.scattersWinAmount = { ...scattersWinAmount }
            }

            drops = spin.scatterWinamount = { ...drops, ...spin.scatterWinamount }
        })
    }) as GameMutation<WaterSpin>,

    VIKING_RISING: fixImages,
    DICE_VIKINGS: fixImages,

    CAVEMEN_AND_DINOSAURS: ((gameInfo, firstSpin) => {
        if (firstSpin?.instantWinMultiplier) {
            gameInfo.instantWinMultiplier = firstSpin.instantWinMultiplier
        }

        fixImages(gameInfo)
    }) as GameMutation<CavemenSpin>,

    ETERNAL_HOT: (gameInfo) => {
        if (!gameInfo.mysteryWheelWinAmount) {
            delete gameInfo.mysteryWheelWinAmount
        }
    },

    MIGHTY_SPARTA: ((gameInfo) => {
        const bonusSpins = gameInfo.spins.filter((spin: { bonusSpin: any }) => spin.bonusSpin).length

        gameInfo.bonusSpinsAvailable ||= bonusSpins
        gameInfo.bonusSpinsUsed ||= bonusSpins
    }) as GameMutation<SpartaSpin>,

    ORIENT_STORY: ({ spins }) => {
        spins.forEach((spin) => {
            if ('modifiedBonusPrizes' in spin) {
                spin.bonusPrizes = spin.modifiedBonusPrizes
            }
        })
    },
}

gameSpecifics.DICE_AND_DINOS = gameSpecifics.CAVEMEN_AND_DINOSAURS
gameSpecifics.ORIENT_STORY_DELUXE = gameSpecifics.ORIENT_STORY
gameSpecifics.EXTRA_CROWN_DELUXE = gameSpecifics.ORIENT_STORY

Object.keys(GINS)
    .filter((name) => name.startsWith('EQ_'))
    .forEach((name) => {
        gameSpecifics[name as GameName] = setImages
    })

export default function prepareV1Data(gameInfo: SlotGame) {
    gameInfo.gambles = {
        available: gameInfo.gamblesAvailable,
        used: gameInfo.gamblesUsed,
        gambles: gameInfo.gambles as unknown as Gamble[],
    }

    // v1 returns levels from 1-4 instead of 0-3, so we should decrease level by 1
    // in order to match with jackpots object
    if (typeof gameInfo.jackpot?.level === 'number') {
        gameInfo.jackpot.level -= 1
    }

    const { spins } = gameInfo

    const gameName = Object.keys(GINS).find((name) => GINS[name as GameName] === gameInfo.gin)

    if ('specialExpand' in gameInfo) {
        spins.slice(1).forEach((spin: any) => {
            spin.extraWild = gameInfo.specialExpand
        })
    }

    if (FEATURES_INCOMPATIBLE_WITH_FREESPINS.some((name) => name in gameInfo) && !gameInfo.freespinsAvailable) {
        delete (gameInfo as any).freespinsAvailable
        delete (gameInfo as any).freespinsUsed
    }

    const firstSpin = spins?.[0] as any

    ;(['grandPrize', 'majorPrize', 'coinsWin'] as const).forEach((name) => {
        if (firstSpin[name]) {
            gameInfo[name] = firstSpin[name]
        }

        spins?.forEach((spin: any) => {
            if (spin[name] === 0) {
                delete spin[name]
            }
        })
    })

    gameSpecifics[gameName as GameName]?.(gameInfo, firstSpin)

    if (gameInfo.settings?.imageURLs?.length && /staging|prod/.test(environment)) {
        gameInfo.settings.imageURLs = gameInfo.settings.imageURLs.map((e) => e.replace('demo.', `${environment}.`))
    }

    if (gameInfo.jackpot?.gin === JACKPOTS.EQ) {
        gameInfo.freespinsAvailable += gameInfo.jackpot.jackpotSpinsAvailable ?? 0
        gameInfo.freespinsUsed += gameInfo.jackpot.jackpotSpinsUsed ?? 0
        ;[0, 1, 2, 3, 4].forEach((value) => {
            gameInfo.settings.imageURLs[
                JACKPOTS.EQ * 100 + value
            ] = `https://prod.cdn.amusnet.io/resources/protected/images/game_images/${JACKPOTS.EQ}/${value}.png`
        })
        gameInfo.jackpot.spins?.forEach(({ reels, ...rest }) => {
            gameInfo.spins.push({ ...rest, reels: reels.map((value) => JACKPOTS.EQ * 100 + value) } as any)
        })
    }

    gameInfo.settings.canToggleExpands = Object.values(SPECIAL_SLOT_GINS).includes(gameInfo.gin)
}
