import jackpotCardsLogoLandscape from '@assets/jackpot-cards/jackpot-cards-logo-l.png'
import jackpotCardsLogoPortrait from '@assets/jackpot-cards/jackpot-cards-logo-p.png'
import panelBronzeLandscape from '@assets/jackpot-eq/panel-bronze-l.png'
import panelBronzePortrait from '@assets/jackpot-eq/panel-bronze-p.png'
import panelSilverLandscape from '@assets/jackpot-eq/panel-silver-l.png'
import panelSilverPortrait from '@assets/jackpot-eq/panel-silver-p.png'
import panelGoldLandscape from '@assets/jackpot-eq/panel-gold-l.png'
import panelGoldPortrait from '@assets/jackpot-eq/panel-gold-p.png'
import panelPlatinumLandscape from '@assets/jackpot-eq/panel-platinum-l.png'
import panelPlatinumPortrait from '@assets/jackpot-eq/panel-platinum-p.png'

import { JackpotEQConfigType } from './types'
import { JackpotEQLevels, ViewportType } from 'game-ui-types'

const jackpotEQConfigFactory = (type: JackpotEQLevels = JackpotEQLevels.BRONZE): JackpotEQConfigType => ({
    [ViewportType.MOBILE_PORTRAIT]: {
        jackpotStatistics: {
            topRowMargin: { bottom: 26 },
            panelOuter: {
                width: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 330 : 242,
                height: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 72 : 62,
                marginBetween: 0,
            },
            amountBox: {
                width: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 288 : 182,
                height: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 56 : 55,
                fontSize: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 48 : 38,
                leftSymbolPadding: -10,
                top: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? -1 : -2,
            },
            odometer: {
                winActiveTop: 5,
                fontSize: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 52 : 46,
                fontColor: '#ffffff',
                lineHeight: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 64 : 59,
                fontWeight: '900',
                digitWidthPadding: 3,
                spaces: {
                    width: 8,
                },
            },
            winningUser: {
                top: -2,
                fontWeight: '700',
                fontSize: 16,
                fontColor: '#ffffff',
                lineHeight: 18,
            },
            currency: {
                paddingBottom: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 11 : 10,
                right: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 13 : 10,
                fontWeight: '700',
                fontSize: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 15.1 : 13,
                fontColor: '#DFDFDF',
                lineHeight: type === JackpotEQLevels.PLATINUM || type === JackpotEQLevels.GOLD ? 13.94 : 12,
                width: 12,
            },
        },
        images: {
            logo: jackpotCardsLogoPortrait,
            panel: {
                [JackpotEQLevels.BRONZE]: panelBronzePortrait,
                [JackpotEQLevels.SILVER]: panelSilverPortrait,
                [JackpotEQLevels.GOLD]: panelGoldPortrait,
                [JackpotEQLevels.PLATINUM]: panelPlatinumPortrait,
            }[type],
        },
        extended: {},
    },
    [ViewportType.MOBILE_LANDSCAPE]: {
        jackpotStatistics: {
            panelOuter: {
                width: 261,
                height: 62,
                marginBetween: type === JackpotEQLevels.SILVER || type === JackpotEQLevels.GOLD ? 10 : 0,
            },
            amountBox: {
                width: 224,
                height: 50,
                fontSize: 38,
                leftSymbolPadding: -7,
                top: -3,
            },
            odometer: {
                winActiveTop: 2,
                fontSize: 38,
                fontColor: '#ffffff',
                lineHeight: 61,
                fontWeight: '900',
                digitWidthPadding: 3,
                spaces: {
                    width: 8,
                },
            },
            winningUser: {
                top: -1,
                fontWeight: '700',
                fontSize: 16,
                fontColor: '#ffffff',
                lineHeight: 18,
            },
            currency: {
                paddingBottom: 9,
                right: 11,
                fontWeight: '700',
                fontSize: 13,
                lineHeight: 12,
                fontColor: '#DFDFDF',
                width: 12,
            },
        },
        images: {
            logo: jackpotCardsLogoLandscape,
            panel: {
                [JackpotEQLevels.BRONZE]: panelBronzeLandscape,
                [JackpotEQLevels.SILVER]: panelSilverLandscape,
                [JackpotEQLevels.GOLD]: panelGoldLandscape,
                [JackpotEQLevels.PLATINUM]: panelPlatinumLandscape,
            }[type],
        },
        extended: {},
    },
    [ViewportType.DESKTOP]: {
        jackpotStatistics: {
            panelOuter: {
                width: 348,
                height: 83,
                marginBetween: type === JackpotEQLevels.SILVER || type === JackpotEQLevels.GOLD ? 12 : 0,
            },
            amountBox: {
                width: 300,
                height: 67,
                fontSize: 51,
                leftSymbolPadding: -10,
                top: -3,
            },
            odometer: {
                winActiveTop: 4,
                fontSize: 51,
                fontColor: '#ffffff',
                lineHeight: 77,
                fontWeight: '900',
                digitWidthPadding: 3,
                spaces: {
                    width: 8,
                },
            },
            winningUser: {
                top: -1,
                fontWeight: '700',
                fontSize: 22,
                fontColor: '#ffffff',
                lineHeight: 24,
            },
            currency: {
                paddingBottom: 12,
                right: 14,
                fontWeight: '700',
                fontSize: 17.4,
                lineHeight: 16,
                fontColor: '#DFDFDF',
                width: 17,
            },
        },
        images: {
            logo: jackpotCardsLogoLandscape,
            panel: {
                [JackpotEQLevels.BRONZE]: panelBronzeLandscape,
                [JackpotEQLevels.SILVER]: panelSilverLandscape,
                [JackpotEQLevels.GOLD]: panelGoldLandscape,
                [JackpotEQLevels.PLATINUM]: panelPlatinumLandscape,
            }[type],
        },
        extended: {},
    },
})

export const jackpotEQConfig = {
    [JackpotEQLevels.BRONZE]: jackpotEQConfigFactory(JackpotEQLevels.BRONZE),
    [JackpotEQLevels.SILVER]: jackpotEQConfigFactory(JackpotEQLevels.SILVER),
    [JackpotEQLevels.GOLD]: jackpotEQConfigFactory(JackpotEQLevels.GOLD),
    [JackpotEQLevels.PLATINUM]: jackpotEQConfigFactory(JackpotEQLevels.PLATINUM),
}

export const defaultJackpotEQConfig = jackpotEQConfig[JackpotEQLevels.BRONZE]
