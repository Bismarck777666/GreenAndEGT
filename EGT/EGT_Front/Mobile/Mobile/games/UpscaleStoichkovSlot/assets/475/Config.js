function Config() {
    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        numSymbols: 10,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatter'],
        fixedLines: false,
        fixedScatters: true,
        hasScatters: true,
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '65', '9', '10', '18', '13', '14'],
        cannotRetriggered: true,
        useWith: true,
        expandsOnAllPositions: true,
        numFreeSpins: ['3', '5', '7'],
        numScatters: ['3', '4', '5'],
        useFreeSpinsHu: 'one',
    }

    this.backgroundConfig = {
        isFreespinBackgroundEnabled: true,
        freespinBackgroundResourcePath: 'freespins/images/background.json'
    }

    this.hasDoubleChance = false
    this.shouldUseBuyBonusComponent = true
    this.hasFreeBuyBonus = true

    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
        isBuyBonusComponentActive: true,
    }

    this.buyBonusConfig = {
        currentFeatureId: 'BUY_FREESPINS',
        animatedMultipleChoicePopUpConfig: {
            choiceOptionsCount: 0,
            choiceOption: [
                {
                    featureId: 'BUY_FREESPINS',
                    label: {
                        bg: 'Шанс да започнете с 3, 4 или 5 БОНУС символа',
                        cs: 'Šance začít se 3, 4 nebo 5 symboly BONUS',
                        da: 'Chance for at starte med 3, 4 eller 5 BONUS-symboler',
                        de: 'Chance, mit 3, 4 oder 5 BONUS-Symbolen zu beginnen',
                        el: 'Πιθανότητα για έναρξη με 3, 4 ή 5 σύμβολα ΜΠΟΝΟΥΣ',
                        en: 'Chance to start with 3, 4 or 5 BONUS symbols',
                        fi: 'Mahdollisuus käynnistää 3, 4 tai 5 BONUS-symbolilla',
                        es: 'Posibilidad de comenzar con 3, 4 o 5 símbolos BONUS',
                        fr: 'Possibilité de commencer avec 3, 4 ou 5 symboles BONUS',
                        hr: 'Prilika za početak s 3, 4 ili 5 simbola BONUS',
                        hu: 'Esély van arra, hogy 3, 4 vagy 5 BONUS szimbólummal kezd',
                        it: 'Possibilità di iniziare con 3, 4 o 5 simboli BONUS',
                        ka: '3, 4 ან 5 ბონუს სიმბოლოთი დაწყების შანსი',
                        ko: '3, 4 또는 5개 보너스 심볼로 시작할 찬스',
                        mk: 'Шанса да започнете со 3, 4 или 5 БОНУС симболи',
                        nl: 'Kans om te starten met 3, 4 of 5 BONUS-symbolen',
                        'pt-BR': 'Chance de começar com 3, 4 ou 5 símbolos de BÔNUS',
                        pt: 'Oportunidade de começar com 3, 4 ou 5 símbolos de BÓNUS',
                        ro: 'Șansa de a începe cu 3, 4 sau 5 simboluri BONUS',
                        ru: 'Шанс начать с 3, 4 или 5 БОНУСНЫМИ символами',
                        sk: 'Šanca na spustenie 3, 4 alebo 5 symbolov BONUS',
                        sl: 'Priložnost za začetek s 3, 4 ali 5 simboli BONUS',
                        sv: 'Chans att börja med 3, 4 eller 5 BONUS-symboler',
                        tr: '3, 4 veya 5 BONUS sembolüyle başlama şansı',
                        uk: 'Шанс почати з 3, 4 або 5 БОНУСНИМИ символами',
                    },
                },
            ],
        },
        externalUIConfig: {
            headerColors: ['#213A68 0%', '#0C65DD 50%', '#213A68 100%'],
            bodyColors: ['#161F32 0%', '#2E4F8C 100%'],
            footerColors: ['#213A68 0%', '#0C65DD 50%', '#213A68 100%'],
            amountInputBackgroundColors: ['#240205'],
            moneyColor: '#FDDA3C',
            labelColor: '#FFFFFF',
            modalWidth: '746px'
        },
        freeBuyBonusConfig: {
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
                'ka',
                'mk',
                'nl',
                'pt',
                'ro',
                'ru',
                'sv',
                'uk',
                'pt-BR',
            ],
            counterLanguagesPosition: {
                en: [-125, 160],
                bg: [-90, 2],
                cs: [-100, 3],
                da: [-45, 1],
                de: [-103, 0],
                el: [-35, 0],
                es: [-100, 3],
                fr: [-100, 3],
                hr: [-100, 0],
                hu: [-95, 0],
                it: [-100, 3],
                ka: [-125, 160],
                mk: [-95, 3],
                nl: [-40, 0],
                pt: [-100, 3],
                ro: [-100, 2],
                ru: [-97, 2],
                sv: [-50, 1],
                uk: [-99, 2],
            },

            counterLanguagesScale: {
                en: 1.5,
                bg: 1.5,
            },
            freeBuyBonusCounterFont: {
                src: 'images/buyBonus/freeBonusPrizeMoney.fnt',
                name: 'freeBonusPrizeMoney',
                size: 50,
                slot: 'betMoney',
            },
            buyBonusButtons: {
                src: 'images/buyBonus/buttonsFreeBuyBonus_',
                name: 'freeBuyBonusButtons',
            },
            buyBonusSpine: {
                src: 'images/buyBonus/freeBuyBonus.json',
                name: 'freeBuyBonusSplash',
            },
            buttonsConfig: {
                continue: {
                    regularTextures: {
                        up: 'buttonIdle.png',
                        down: 'buttonClicked.png',
                        over: 'buttonHover.png',
                        disabled: 'acceptInactive.png',
                        hitArea: 'buttonIdle.png',
                    },
                    slot: 'plusButton',
                    name: 'continueButton',
                },
            },
            spineAnimationNames: {
                idle: 'idle',
                intro: 'intro',
                outro: 'outro',
            },
            portraitScale: 1.334,
            landscapeScale: 1,
            desktopScale: 1.334,

            defaultButtonHitAreaConfig: {
                shouldPerfectPixelBeUsedForHitArea: true,
                thresholdAlpha: 0.05,
                debug: false,
            },

            textConfig: {
                text: {
                    textureName: 'text.png',
                    textureNamePlural: 'textPlural.png',
                    slot: 'buyBonusTitle',
                },
            },
        },
    }

    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1.5,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 1.5,
        offsetConfig: {
            textOffset: [-240, -115],
            counterOffset: [-240, 62],
            portraitOverride: {
                textOffset: [-199, -382],
                counterOffset: [-200, -210],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIntro',
                idle: 'bigIdle',
                outro: '',
                transition: '',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.2,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'bigIntro_portrait',
                    idle: 'bigIdle_portrait',
                },
            },
            huge: {
                intro: 'hugeIntro',
                idle: 'hugeIdle',
                outro: '',
                transition: 'bigHuge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.2,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeIntro_portrait',
                    idle: 'hugeIdle_portrait',
                    transition: 'bigHuge_portrait',
                },
            },
            mega: {
                intro: 'megaIntro',
                idle: 'megaIdle',
                outro: '',
                transition: 'hugeMega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.2,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaIntro_portrait',
                    idle: 'megaIdle_portrait',
                    transition: 'hugeMega_portait',
                },
            },
        },
        portraitScale: 1.995,
        counterTextConfig: {
            fontFamily: 'counter',
            moneyFontSize: 13.4,
            align: 'center',
            portraitScale: 0.995,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [97, 127],
            quantity: [15, 20, 30],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [1170, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [105, 135],
                animationType: 'fountain',
                quantity: [10, 15, 20],
                startXRange: [0, 810],
                yRange: [580, 650],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [97, 127],
            quantity: [15, 20, 30],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 270],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [105, 135],
                animationType: 'falling',
                quantity: [20, 30, 40],
                startXRange: [0, 810],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'ball_particle.png',
            sizeRange: [60, 90],
            quantity: [0, 5, 0],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            videoConfig: null,
            animationType: 'falling',
            loaderName: 'gameImages',
            startXRange: [0, 270],
            endXMaxDeviation: 100,
            portraitOverride: {
                quantity: [0, 7, 0],
                startXRange: [0, 810],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'ball_particle.png',
            sizeRange: [60, 90],
            quantity: [0, 5, 0],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            videoConfig: null,
            animationType: 'falling',
            loaderName: 'gameImages',
            startXRange: [1170, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                animationType: 'fountain',
                quantity: [0, 3, 0],
                startXRange: [0, 810],
                yRange: [580, 650],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'goldenball_particle.png',
            sizeRange: [60, 90],
            quantity: [0, 0, 7],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            videoConfig: null,
            animationType: 'falling',
            loaderName: 'gameImages',
            startXRange: [1170, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 11],
                startXRange: [0, 810],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'goldenball_particle.png',
            sizeRange: [60, 90],
            quantity: [0, 0, 7],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            videoConfig: null,
            animationType: 'falling',
            loaderName: 'gameImages',
            startXRange: [0, 270],
            endXMaxDeviation: 150,
            portraitOverride: {
                animationType: 'fountain',
                quantity: [0, 0, 4],
                startXRange: [0, 810],
                yRange: [580, 650],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'confetti_blue',
            sizeRange: [97, 127],
            quantity: [5, 8, 10],
            rotationRange: [-1, 1],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'confetti_blue',
            videoConfig: { src: 'extraWin/confetti_blue.json', fps: 25, loop: true },
            startXRange: [720, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [157, 202],
                animationType: 'falling',
                quantity: [7, 10, 13],
                startXRange: [0, 810],
                durationRange: [3, 4],
            },
        },
        {
            asset: 'confetti_blue',
            sizeRange: [97, 127],
            quantity: [5, 8, 10],
            rotationRange: [-1, 1],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'confetti_blue',
            videoConfig: { src: 'extraWin/confetti_blue.json', fps: 25, loop: true },
            startXRange: [0, 720],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        },
        {
            asset: 'confetti_red',
            sizeRange: [97, 127],
            quantity: [5, 8, 10],
            rotationRange: [-1, 1],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'confetti_red',
            videoConfig: { src: 'extraWin/confetti_red.json', fps: 25, loop: true },
            startXRange: [720, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [105, 135],
                animationType: 'falling',
                quantity: [7, 10, 13],
                startXRange: [0, 810],
                durationRange: [3, 4],
            },
        },
        {
            asset: 'confetti_red',
            sizeRange: [97, 127],
            quantity: [5, 8, 10],
            rotationRange: [-1, 1],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'confetti_red',
            videoConfig: { src: 'extraWin/confetti_red.json', fps: 25, loop: true },
            startXRange: [0, 720],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        },
    ]

    this.mobileLandscapeGameNameScale = 1

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 8
    this.linesCount = [1, 10, 20, 30, 40]
    this.hasFreespins = true
    this.androidSelectedElements = ['#PaytableContent .arrowImage']

    this.reelBackgroundLandscapeTexture = 'reelsBackground_Landscape.png'

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.useLIImage = true

    this.LIpositionXLeft = 720
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1933
    this.LIpositionYRight = 0

    this.portraitBackgroundY = 0

    this.portraitReelBorderPosition = { x: 0, y: 12 }

    this.coinAnimationCoef = 20

    this.portraitGameNameX = -672.5
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameY = -1.5

    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x381204
    this.bonusPopUpStrokeColor = 0xa37f4c

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xe7d271
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe7d271
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xe7d271
    this.toolTipDateSeparator = '/'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 12 }

    this.portraitGameNameBackgroundColor = '#5875E1'
    this.gambleBackgroundBorderColor = 0xb09055
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#447c2f'
    this.jackpotBackgroundBorderColor = '#b09055'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            maxScatterOnReel: 1,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
            freespinSound: 'win9',
            stopSounds: ['stopScatter1', 'stopScatter2', 'stopScatter3', 'stopScatter4', 'stopScatter5'],
        },
    ]

    this.gambleConfig = {
        portraitOffsetY: 147,
        portraitBackgroundScale: { x: 0.72727272, y: 0.8 }
    }

    this.chanceOfMaxWinProbability = '1:454546'

    this.shouldUseSpritesInsteadOfSpines = false
    this.shouldShowSpritesNotSpinesForStatics = false

    this.fullLineSounds = [
        { card: 0, name: 'fullLineLow' },
        { card: 1, name: 'fullLineLow' },
        { card: 2, name: 'fullLineLow' },
        { card: 3, name: 'fullLineLow' },
        { card: 4, name: 'fullLineHigh' },
        { card: 5, name: 'fullLineHigh' },
        { card: 6, name: 'fullLineHigh' },
        { card: 7, name: 'fullLineHigh' },
        { card: 8, name: 'fullLineHigh' },
        { card: 9, name: 'fullLineHigh' },
    ]

    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']

    this.audioEngineType = 1 // @sound/AudioEngineType.TONE_AUDIO_ENGINE
    this.shouldUseStandardWinSoundBehavior = false
    this.bigWinLoopSoundDelay = 0.2
    this.hugeWinLoopSoundDelay = 0.2
    this.megaWinLoopSoundDelay = 0.2

    this.gameSounds = [
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'anticipation1',
                    start: 0,
                    duration: 2.625,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation2',
                    start: 2.675,
                    duration: 2.471,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation3',
                    start: 5.196,
                    duration: 2.595,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 7.84,
                    duration: 6.857,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 14.747,
                    duration: 2.571,
                    type: 'ducking-master',
                },
                {
                    name: 'bonusAcceptButton',
                    start: 17.369,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'bonusCancelButton',
                    start: 18.918,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 19.968,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSound',
                    start: 22.018,
                    duration: 1.715,
                    type: 'common',
                },
                {
                    name: 'expandWild',
                    start: 23.783,
                    duration: 5.28,
                    type: 'ducking-master',
                },
                {
                    name: 'expandWildFS',
                    start: 29.113,
                    duration: 1.2,
                    type: 'ducking-master',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 30.363,
                    duration: 30.72,
                    type: 'ducking-slave',
                },
                {
                    name: 'fsSplash',
                    start: 61.133,
                    duration: 6.618,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineHigh',
                    start: 67.801,
                    duration: 4.154,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineLow',
                    start: 72.005,
                    duration: 4.154,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 76.208,
                    duration: 6.857,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 83.115,
                    duration: 2.786,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 85.951,
                    duration: 6.4,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 92.401,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'minusButton',
                    start: 95.451,
                    duration: 1.006,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 96.506,
                    duration: 1.286,
                    type: 'common',
                },
                {
                    name: 'plusButton',
                    start: 97.842,
                    duration: 1.187,
                    type: 'common',
                },
                {
                    name: 'startButton',
                    start: 99.08,
                    duration: 1.765,
                    type: 'common',
                },
                {
                    name: 'stopScatter1',
                    start: 100.894,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'stopScatter2',
                    start: 102.444,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'stopScatter3',
                    start: 103.994,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'stopScatter4',
                    start: 105.544,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'stopScatter5',
                    start: 107.094,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 109.144,
                    duration: 4.92,
                    type: 'ducking-master',
                },
                {
                    name: 'totalWinEnd',
                    start: 114.114,
                    duration: 1.14,
                    type: 'ducking-master',
                },
                { name: 'wildHit', start: 115.304, duration: 1.44, type: 'common' },
                {
                    name: 'win0',
                    start: 116.794,
                    duration: 2.308,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 119.152,
                    duration: 2.769,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 121.971,
                    duration: 3.231,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 125.252,
                    duration: 3.692,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 128.994,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 133.544,
                    duration: 4.615,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 138.21,
                    duration: 6,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 144.26,
                    duration: 5.538,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 149.848,
                    duration: 4.615,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 154.514,
                    duration: 1.929,
                    type: 'ducking-master',
                },
            ],
        },
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 73.143,
                    type: 'ducking-slave',
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ru',
        'ro',
        'es',
        'pt',
        'it',
        'cs',
        'de',
        'el',
        'fr',
        'hu',
        'uk',
        'da',
        'hr',
        'mk',
        'nl',
        'sv',
        'ka',
        'tr',
        'pt-BR',
        'ko',
        'sl'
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
        'it',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'cs',
        'ka',
        'pt-BR',
        'fi',
        'tr',
        'sl'
    ]
    this.freespinLanguages = [
        'en',
        'bg',
        'ru',
        'mk',
        'fr',
        'ka',
        'nl',
        'es',
        'ro',
        'pt',
        'it',
        'de',
        'el',
        'hu',
        'uk',
        'cs',
        'sv',
        'hr',
        'da',
        'pt-BR',
        'fi',
        'tr',
        'sl'
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    // this.portraitBackground = 'portraitBackground.png'
    this.spineLinesConfig = { offsetX: 515.5, offsetY: 315.5, portraitOffsetX: 325.5, portraitOffsetY: 595.5 }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 290, y: 17 }
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 277
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 339
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 339
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
        this.landscapeBackgroundFreespins = 'backgroundFS.png'
        this.portraitBackgroundFreespins = 'backgroundFs_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 14, y: 277 }
        this.portraitReelBorderPosition = { x: 3, y: 266 }
        this.landscapeReelBorderPosition = { x: 193, y: 73 }
        this.landscapeReelsBackgroundPosition = { x: 199, y: 78 }
        this.gameNamePositionPortrait = [405, 741]
        this.reelAnimationPositionPortrait = [404, 740]
        this.mobileLandscapeGameNameY = 6
        this.portraitGameNameY = 160
        this.landscapeGameNameY = 4
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg', 'images/externalUI/backgroundFS.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json', 'images/externalUI/backgroundFS.json']
        this.spineLinesConfig = { offsetX: 515.5, offsetY: 315.5, portraitOffsetX: 325.5, portraitOffsetY: 595.5 }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 177,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 3 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -11,
                y: 185,
            },
        }

        this.backgroundConfig = {
            isFreespinBackgroundEnabled: true,
            freespinBackgroundResourcePath: 'images/externalUI/backgroundFS.json'
        }

        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }

        this.portraitFreespinBackground = 'backgroundFs_Portrait.png'

        this.externalUIComponentsToHideDuringFSAnimation = {
            landscape: {
                jpBoxes: true,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
            portrait: {
                jpBoxes: true,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
        }
    }
}

window['egtGlobal'].Config = Config
