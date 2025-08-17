function Config() {
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.configVariant = 10

    this.reelRotationSpeed = 60
    this.gameBetweenReelsDelay = 0
    this.gameInitialReelRotationTime = 0.6

    this.hasBackgroundMusic = true
    this.restoreReels = false

    this.spinStartBounceAmount = 0
    this.spinStartBounceDuration = 0

    this.reelWidth = 118
    this.reelHeight = 660
    this.reelSpacing = 4

    this.portraitReelWidth = 132
    this.portraitReelSpacing = 2

    this.helpParams = {
        introIds: ['1', '4', '15', '9', '16'],
        numSymbols: 11,
        specialSymbolsCase: 'oneIs',
        specialSymbols: ['Scatter', 'Multiplier'],
        NumWinCombinationSymbols: 8,
        cascadeGame: 'notDefinedCascades',
        canWinUpTo: ['25', '17', '23', '3'],
        rulesIds: ['1', '2', '37', '16', '6', '5'],
        skipRWPSentence: true,
        orWhich: true,
        skipWinSentence: true,
        hasScatters: true,
        hasAdditionalSymbol: true,
        freeSpinIds: [
            'scFree_Spins',
            '1',
            '8',
            '10',
            '38',
            '13',
            '14',
            'scBuy_Free_Spins',
            '2',
            'scDouble_Chance',
            '3',
        ],
        numScatters: ['4'],
        numFreeSpins: ['12'],
        numExtraFreeSpins: ['6'],
        buyFreeSpins: ['12'],
        hasNumFreeSpins: true,
        orMoreSymbols: true,
        useToPlay: true,
        freeSpinTitleId: 3,
        featureCosts: 75,
        useFreeSpinsHu: 'two',
        orFreeSpins: true,
        useWith: true,
        useFS: true,
        buyBonus: true,
        bonusDoubleChance: true,
    }

    this.reelCoordX = 356
    this.reelCoordY = 79
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }

    this.portraitReelCoordX = 3 // 7
    this.portraitReelCoordY = 243
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.portraitBackgroundY = 0

    this.hasSeparateGameNames = true
    this.portraitGameName = 'gameName_Portrait.png'
    this.mobileLandscapeGameNameScale = 1
    this.portraitGameNameScale = 1
    this.portraitGameNameY = 0

    this.numImages = 11
    this.numReels = 6
    this.numReelCards = 5
    this.hasFreespins = true

    this.fixedLinesCount = true
    this.lineGame = false
    this.linesCount = [1, 1, 1, 1, 243]
    this.comboColors = [0x000000, 0x0000ff, 0x0a0ebe, 0xd40160, 0xff0000]
    this.waysCells = [[], [], [], [], []]

    this.coinAnimationCoef = -1

    this.hasLinesIndicator = false

    this.spinButtonConfig = {
        portraitPosition: [356, 1118],
    }

    this.mainButtonsConfig = {
        stopAutoplayButton: {
            desktop: {
                x: 1316,
                y: 374.3,
            },
        },
        collectButton: {
            desktop: {
                x: 1316,
                y: 372,
            },
        },
        landscapeRedGambleButton: {
            desktop: {
                x: 1280,
                y: 225,
            },
        },
        landscapeBlackGambleButton: {
            desktop: {
                x: 1280,
                y: 435,
            },
        },
    }

    this.bonusSpinsInfoConfig = {
        infoLinePosition: {
            portrait: { x: 48, y: 1028 },
        },
    }

    this.buyBonusConfig = {
        globalFeatureOpacity: 0.0001,
        initialBuyBonusCount: 12,
        panelPositionPortraitY: 154,
        bbButtonPortraitPosY: 1120,
        bbButtonPosY: 650,
        bbButtonLandscapePosY: 626,
        shouldUseAnimatedPopup: true,
        declineButtonPlaySound: 'buttonBuyBonusDecline',
        acceptButtonPlaySound: 'buttonBuyBonusAccept',
        increaseButtonPlaySound: 'buttonBuyBonusIncrease',
        decreaseButtonPlaySound: 'buttonBuyBonusDecrease',
        buyBonusButtonPlaySound: 'buttonBuyBonus',
        featureTextStyle: {
            fontFamily: 'Arial',
            align: 'center',
            fontSize: 27,
            lineHeight: 0,
            fill: 0xffffff,
            fontWeight: 'normal',
            // This should be the only change compared to the component.
            // Remove when the wordWrap is disabled in the component.
            wordWrap: false,
            wordWrapWidth: 66,
            stroke: 0,
            strokeThickness: 0,
        },
        animatedPopUpConfig: {
            landscapeScale: 1.3334,
            portraitScale: 1,
            desktopScale: 1.3334,
            buyBonusCounterFont: {
                src: 'images/buyBonus/bonusPrizeMoney.fnt',
                name: 'buy-counter-export',
            },

            buyBonusSpine: {
                src: 'images/buyBonus/buyBonus.json',
                name: 'buyBonusSpine',
            },

            priceMoneyConfig: {
                fontFamily: 'bonusPrizeMoney',
                moneyFontSize: 72,
                align: 'center',
                bounds: { width: 470, height: 25 },
                offsetY: 20,
                slot: 'bonusPrizeMoney',
                letterSpacing: -6,
            },
            titleLanguages: [
                'bg',
                'cs',
                'da',
                'de',
                'el',
                'en',
                'es',
                'fr',
                'hr',
                'hu',
                'it',
                'mk',
                'nl',
                'pt',
                'ro',
                'ru',
                'sv',
                'uk',
                'ka',
                'tr',
                'pt-BR',
                'fi',
                'ko',
                'sl',
            ],

            betMoneyConfig: {
                fontFamily: 'ArialBold30Bitmap-scb',
                align: 'center',
                moneyFontSize: 45,
                bounds: { width: 190, height: 30 },
                offsetY: -77,
                debug: false,
                slot: 'betMoney',
            },

            betCurrencyConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 100, height: 12 },
                offsetY: -108,
                align: 'center',
                debug: false,
                slot: 'betCurrency',
            },

            betLabelConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 100, height: 12 },
                offsetY: -46,
                align: 'center',
                debug: false,
                slot: 'betLabel',
            },
        },
        freeBuyBonusConfig: {
            portraitScale: 1.3334,
            landscapeScale: 1.3334,
            desktopScale: 1.3334,
            titleLanguages: [
                'bg',
                'cs',
                'da',
                'de',
                'el',
                'en',
                'es',
                'fr',
                'hr',
                'hu',
                'it',
                'mk',
                'nl',
                'pt',
                'ro',
                'ru',
                'sv',
                'uk',
                'ka',
                'tr',
                'pt-BR',
                'fi',
                'ko',
                'sl',
            ],
            counterLanguagesPosition: {
                en: [0, 3],
                bg: [-100, 2],
                cs: [-104, 3],
                da: [-45, 1],
                de: [-114, 0],
                el: [-43, 0],
                es: [-106, 3],
                fr: [-106, 3],
                hr: [-114, 0],
                hu: [-103, 0],
                it: [-105, 3],
                mk: [-100, 3],
                nl: [-46, 0],
                pt: [-110, 3],
                ro: [-107, 2],
                ru: [-86, 20],
                sv: [-50, 1],
                ka: [-18, -10],
                uk: [-90, 2],
                fi: [-63, 0],
                'pt-BR': [-93, 3],
                tr: [-71, 30],
                sl: [-90, 3],
            },
        },
    }

    this.doubleChanceConfig = {
        globalFeatureOpacity: 0.0001,
        panelPositionLandscapeY: 93 * 1.5,
        panelPositionPortraitY: 226.6667 * 1.5,
        panelPositionDesktopY: 132 * 1.5,
        dcButtonPortraitPosY: 1120,
        declineButtonPlaySound: 'buttonDoubleChanceDecline',
        acceptButtonPlaySound: 'buttonDoubleChanceAccept',
        doubleChanceButtonPlaySound: 'buttonDoubleChance',
        betLabelStyle: {
            fontSize: 18,
            tint: 0xffffff,
            fill: 0xffffff,
            fontWeight: 'bold', // Should not work
            align: 'right',
            verticalAlign: 'bottom', // No longer working in PIXI 5
        },
        betCurrencyOffset: {
            x: 3 * 1.5,
            y: -6.6667 * 1.5,
        },
        betLabelOffset: {
            x: 15 * 1.5,
            y: -7 * 1.5,
        },
        doubleChancePopUpConfig: {
            priceMoneyConfig: {
                letterSpacing: -4,
            },
            priceLanguagesPositionConfig: {
                en: [0, -120],
            },
        },
    }

    this.tumbleWinLanguages = [
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'en',
        'es',
        'fi',
        'fr',
        'hr',
        'hu',
        'it',
        'ka',
        'mk',
        'nl',
        'pt-BR',
        'pt',
        'ro',
        'ru',
        'sk',
        'sv',
        'tr',
        'uk',
        'ko',
        'sl',
    ]

    this.buyBonusLanguages = [
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'en',
        'es',
        'fi',
        'fr',
        'hr',
        'hu',
        'it',
        'ka',
        'mk',
        'nl',
        'pt-BR',
        'pt',
        'ro',
        'ru',
        'sk',
        'sv',
        'tr',
        'uk',
        'ko',
        'sl',
    ]

    this.linesSelectActiveColor = 0xf5d20e
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0xd41a13
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0xffeb86
    this.labelsColor = 0xff7cf1
    this.paytableExitColor = 0x000000
    this.bonusPopUpStrokeColor = 0xff9000

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xff7cf1
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xff7cf1
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xff7cf1
    this.toolTipDateSeparator = '/'

    this.portraitGameNameBackgroundColor = '#a085c8'
    this.gambleBackgroundBorderColor = 0xf1b250
    this.jackpotBackgroundColorStart = '#84007c'
    this.jackpotBackgroundColorEnd = '#ff7cf1'
    this.jackpotBackgroundBorderColor = '#bfbfbf'

    this.freespinOutroDuration = 5

    this.spritesAboveAll = [9, 10]
    this.topOverlapsBottom = true

    this.gambleConfig = {
        portraitOffsetY: 90 * 1.5,
    }

    this.gameSelectorConfig = {
        portraitPositions: {
            openedX: 427 * 1.5,
            closedX: 515 * 1.5,
            y: 650 * 1.5,
        },
    }

    this.scatterConfig = [
        {
            index: 9,
            freespinVideoIndex: 9,
            minCount: 4,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true, true],
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5', 'scatterHit6'],
            freespinSound: 'winLineScatter',
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00.json'], fps: 30, loaderId: '00_win', frameName: '00_', loop: false },
        { src: ['images/videos/01.json'], fps: 30, loaderId: '01_win', frameName: '01_', loop: false },
        { src: ['images/videos/02.json'], fps: 30, loaderId: '02_win', frameName: '02_', loop: false },
        { src: ['images/videos/03.json'], fps: 30, loaderId: '03_win', frameName: '03_', loop: false },
        { src: ['images/videos/04.json'], fps: 30, loaderId: '04_win', frameName: '04_', loop: false },
        { src: ['images/videos/05.json'], fps: 30, loaderId: '05_win', frameName: '05_', loop: false },
        { src: ['images/videos/06.json'], fps: 30, loaderId: '06_win', frameName: '06_', loop: false },
        { src: ['images/videos/07.json'], fps: 30, loaderId: '07_win', frameName: '07_', loop: false },
        { src: ['images/videos/08.json'], fps: 30, loaderId: '08_win', frameName: '08_', loop: false },
        { src: ['images/videos/09.json'], fps: 30 },
    ]

    this.stopVideos = [
        {
            src: ['images/videos/00_land.json'],
            fps: 30,
            loaderId: '00_land',
            frameName: 'land_00_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/01_land.json'],
            fps: 30,
            loaderId: '01_land',
            frameName: 'land_01_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/02_land.json'],
            fps: 30,
            loaderId: '02_land',
            frameName: 'land_02_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/03_land.json'],
            fps: 30,
            loaderId: '03_land',
            frameName: 'land_03_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/04_land.json'],
            fps: 30,
            loaderId: '04_land',
            frameName: 'land_04_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/05_land.json'],
            fps: 30,
            loaderId: '05_land',
            frameName: 'land_05_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/06_land.json'],
            fps: 30,
            loaderId: '06_land',
            frameName: 'land_06_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/07_land.json'],
            fps: 30,
            loaderId: '07_land',
            frameName: 'land_07_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/08_land.json'],
            fps: 30,
            loaderId: '08_land',
            frameName: 'land_08_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/09_land.json'],
            fps: 30,
            loaderId: '09_land',
            frameName: 'land_09_',
            shouldLoadInitially: true,
        },
        {
            src: ['images/videos/10_land.json'],
            fps: 30,
            loaderId: '10_land',
            frameName: 'land_10_',
            shouldLoadInitially: true,
        },
    ]

    this.hideVideoConfig = { src: ['images/videos/disappear_effect.json'], fps: 30 }

    this.frameEffect = {
        src: ['images/frameEffect_0.5-0.json', 'images/frameEffect_0.5-1.json', 'images/frameEffect_0.5-2.json'],
        fps: 30,
        frameName: 'frame_effect_',
    }

    this.scatterLandEffectConfig = {
        src: ['images/videos/09_land_effect_add.json'],
        fps: 30,
        frameName: '09_land_effect_',
        blendMode: 'ADD',
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [250, 50],
            quantity: [25, 40, 60],
            rotationRange: [1, -1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 150],
            yRange: [0, 200],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [25, 25, 25],
                durationRange: [1.3, 1.8],
                sizeRange: [100, 200],
                animationType: 'falling',
                startXRange: [0, 810],
                yRange: [15, 525],
                endXMaxDeviation: 150,
            },
        },
        {
            asset: 'coin',
            sizeRange: [250, 50],
            quantity: [25, 40, 60],
            rotationRange: [1, -1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [1290, 1440],
            yRange: [0, 200],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [25, 25, 25],
                durationRange: [1.3, 1.8],
                sizeRange: [100, 200],
                animationType: 'falling',
                startXRange: [0, 810],
                yRange: [15, 525],
                endXMaxDeviation: 150,
            },
        },
    ]

    this.hasExtraWin = true
    this.extraWinConfig = {
        hasTopCoins: true,
        isBigWinSkinBased: false,
        hasAdditionalParticles: false,
        isFreespinOutro: false,
        hasBackgroundFade: false,
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        enableTwoColorTint: false,
        loader: 'extraWinResources',
        scale: 1,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 1,
        portraitScale: 1,
        font: {
            name: 'counter',
            src: 'extraWin/counter-export.fnt',
        },
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 34,
            align: 'center',
            portraitScale: 1,
            shouldFitToBounds: true,
            bounds: {
                width: 120,
                height: 150,
            },
        },
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [-10.5, 150],
            portraitOverride: {
                textOffset: [0, -110],
                counterOffset: [0, 8],
            },
        },
        stagesConfig: {
            total: {
                intro: 'Total_intro',
                idle: 'Total_idle',
                outro: 'Total_outro',
                transition: '',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
            big: {
                intro: 'Big_intro',
                idle: '',
                outro: 'Big_outro',
                transition: 'Total_Big',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
            huge: {
                intro: '',
                idle: 'Huge_idle',
                outro: 'Huge_outro',
                transition: 'Big_Huge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
            mega: {
                intro: '',
                idle: 'Mega_idle',
                outro: 'Mega_outro',
                transition: 'Huge_Mega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
        },
    }

    this.multiplierConfig = {
        index: 10,
        minValue: 2,
        maxValue: 100,
        font: { name: 'multiply_font', src: 'freespins/images/multiply_font.fnt' },
        valueFontSize: 50,
        xFontSize: 50,
        valueTextLetterSpacing: -4, //-5
        valueTextOffsetX: 0,
        multiplierOffsetY: -6,
        explosionVideo: {
            name: 'candy_boom',
            src: 'freespins/images/candy_boom.json',
            frameName: 'candyBoom_',
            fps: 30,
        },
        explosionEffect: {
            name: 'hit_vfx_add',
            src: 'freespins/images/hit_vfx_add.json',
            frameName: 'hit_vfx_',
            fps: 30,
        },
        mergeVideo: {
            name: 'hit_vfx_add',
            src: 'freespins/images/hit_vfx_add.json',
            frameName: 'hit_vfx_',
            fps: 30,
        },
        particle: {
            name: 'particle',
            src: 'freespins/images/particle.png',
            numberOfParticles: 100,
        },
    }

    this.reelImages = ['reelImages.json']

    this.linesCoords = []

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'bigWin',
                    start: 0,
                    duration: 3.667,
                    type: 'ducking-master',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 3.717,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusAccept',
                    start: 5.767,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecline',
                    start: 7.817,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecrease',
                    start: 9.867,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusIncrease',
                    start: 11.417,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'buttonDoubleChance',
                    start: 12.967,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonDoubleChanceAccept',
                    start: 15.017,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonDoubleChanceDecline',
                    start: 17.067,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'cascade1',
                    start: 19.117,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade2',
                    start: 21.167,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade3',
                    start: 23.217,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade4',
                    start: 25.267,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade5',
                    start: 27.317,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade6',
                    start: 29.367,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade7',
                    start: 31.417,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'cascade8',
                    start: 33.467,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 35.517,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSoundMaxcap',
                    start: 37.567,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'freeBuyBonusSplash',
                    start: 39.617,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 41.667,
                    duration: 14.769,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinSplash',
                    start: 56.486,
                    duration: 4.929,
                    type: 'ducking-master',
                },
                {
                    name: 'fsInFs',
                    start: 61.465,
                    duration: 3.683,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 65.198,
                    duration: 3.667,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 68.915,
                    duration: 3.667,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 72.632,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSoundMaxcap',
                    start: 73.682,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'multiplierHit',
                    start: 74.732,
                    duration: 1.25,
                    type: 'common',
                },
                {
                    name: 'scatterHit1',
                    start: 76.032,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 76.582,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 77.132,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 77.682,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 78.232,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit6',
                    start: 78.782,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'spinSound',
                    start: 79.332,
                    duration: 0.241,
                    type: 'common',
                },
                {
                    name: 'spinSoundFall',
                    start: 79.623,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'spinSoundFallFast',
                    start: 80.673,
                    duration: 0.688,
                    type: 'common',
                },
                {
                    name: 'spinSoundFallStopAll',
                    start: 81.41,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'stopReelAllSound',
                    start: 81.96,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 83.01,
                    duration: 1.332,
                    type: 'common',
                },
                {
                    name: 'stopReelSoundFast',
                    start: 84.392,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'symbolsFall',
                    start: 85.442,
                    duration: 1.25,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 86.742,
                    duration: 5.948,
                    type: 'ducking-master',
                },
                {
                    name: 'totalWinEnd',
                    start: 92.74,
                    duration: 2.769,
                    type: 'ducking-master',
                },
                { name: 'tumbleFlyBy', start: 95.56, duration: 2, type: 'common' },
                {
                    name: 'tumbleWin',
                    start: 97.61,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'winLineScatter',
                    start: 100.66,
                    duration: 2.5,
                    type: 'ducking-master',
                },
            ],
        },
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [{ name: 'mainTheme', start: 0.013, duration: 38.4 }],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'de',
        'cs',
        'it',
        'ru',
        'el',
        'da',
        'hr',
        'sv',
        'fr',
        'hu',
        'mk',
        'nl',
        'uk',
        'ka',
        'tr',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]
    this.paytableLanguages = [
        'en',
        'bg',
        'ru',
        'mk',
        'fr',
        'nl',
        'es',
        'ro',
        'pt',
        'de',
        'cs',
        'da',
        'sv',
        'el',
        'hr',
        'hu',
        'it',
        'uk',
        'ka',
        'tr',
        'pt-BR',
        'fi',
        'sk',
        'ko',
        'sl',
    ]
    this.freespinLanguages = [
        'en',
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'es',
        'fr',
        'hr',
        'hu',
        'it',
        'mk',
        'nl',
        'pt',
        'ro',
        'ru',
        'sv',
        'uk',
        'ka',
        'tr',
        'pt-BR',
        'fi',
        'sk',
        'ko',
        'sl',
    ]
    this.hasResponsivePaytableLayout = true
    this.jackpotDropDownConfig = {
        landscapeSize: [
            { width: 149 * 1.5, height: 40 * 1.5 },
            { width: 149 * 1.5, height: 80 * 1.5 },
            { width: 149 * 1.5, height: 80 * 1.5 },
            { width: 149 * 1.5, height: 40 * 1.5 },
        ],
    }

    this.infoLineConfig = {
        portrait: {
            linePositionY: 664.3334 * 1.5,
        },
        landscape: {
            linePositionY: 453 * 1.5,
        },
        desktop: {
            linePositionY: 683,
        },
    }

    this.gameLabelsBackgroundConfig = {
        portrait: {
            hasPortraitBorders: false,
        },
    }

    this.gameLabelsConfig = {
        portrait: {
            winMoneyPosition: { x: null, y: 918 },
            winLabelsBackground: {
                height: 200,
            },
            maxCapOffset: { x: 0, y: -2 },
            totalSessionWinConfig: { x: 720 },
            totalSessionBetConfig: { x: 720 },
        },
        landscape: {
            maxCapOffset: { x: 0, y: -3.5 },
        },
    }

    this.betButtonsConfig = {
        buttonsPosition: {
            desktop: { x: 268 * 1.5, y: 480 * 1.5 },
            landscape: { x: 252 * 1.5, y: 474 * 1.5 },
            portrait: { x: 0, y: 686 * 1.5 },
        },
    }

    this.speedButtonConfig = {
        portraitCoords: {
            x: null,
            y: -61 * 1.5,
        },
    }
}

window['egtGlobal'].Config = Config
