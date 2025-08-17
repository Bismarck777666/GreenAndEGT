function Config() {
    this.reelWidth = 210
    this.reelHeight = 576

    this.reelCoordX = 191
    this.reelCoordY = 93
    this.reelSpacing = 2

    this.portraitReelsScaleFactor = 0.7552
    this.mobileLandscapeGameNameScale = 1

    this.portraitReelWidth = 159
    this.portraitReelSpacing = 3
    this.portraitReelCoordX = 2
    this.portraitReelCoordY = 205

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '6', '5'],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 3,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.customResultConfig = {
        commonTabConfig: {
            additionalImages: 10,
            reelSpriteScale: 0.3,
            reelsPaddingLeft: 25,
            reelSymbolWithPaddingWidth: 50,
            reelSymbolWithPaddingHeight: 50,
        },
    }

    this.reelBackgroundLandscapeTexture = 'reelBackground.png'
    this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9

    this.hasLinesIndicatorForBothSides = false
    this.useLIImage = true
    this.LIpositionXLeft = 722
    this.LIpositionXRight = 1928

    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true
    this.iOSSelectedElements = [
        '#PaytableContent .paytableLine',
        '#PaytableContent .textLine.lineContent',
        '#PaytableContent .paytableLine.firstLine.seven',
    ]

    this.infoLineConfig = {
        moneyLabelTextSettings: {
            fontFamily: 'ArialBitmap-scb',
            moneyFontSize: 24,
            align: 'left',
            currencyPositionOffsetPercentY: 0,
            shouldFitToBounds: false,
            shouldHideWhenMoneyValueIsZero: true,
            bounds: { width: 0, height: 24 },
            keepCurrencySize: true,
        },
        desktop: {
            moneyLabelOffsetY: -3,
        },
        landscape: { linePositionY: 683 },
    }

    this.coinAnimationCoef = -1

    this.hasSeparatePortraitExtraWinAnimations = true
    this.shouldHideStaticLogo = true

    this.shouldDisplayCurrentWinAmount = true

    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        shouldStopWinEndSoundOnBet: true,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: {
            big: 0.5,
            huge: 0.5,
            mega: 0.62,
        },
        backgroundFadeColor: {
            big: 0x071150,
            huge: 0x564b00,
            mega: 0x560d00,
        },
        fadeOutDuration: 1.5,
        completionDelay: 4,
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 217.5],
            portraitOverride: {
                textOffset: [0, -10.5],
                counterOffset: [0, 255],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIn',
                idle: 'bigIdle',
                outro: '',
                transition: '',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.324,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'bigIn_Portrait',
                    idle: 'bigIdle_Portrait',
                },
            },
            huge: {
                intro: 'hugeIn',
                idle: 'hugeIdle',
                outro: '',
                transition: 'bigHuge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.322,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeIn_Portrait',
                    idle: 'hugeIdle_Portrait',
                    transition: 'bigHuge_Portrait',
                },
            },
            mega: {
                intro: 'megaIn',
                idle: 'megaIdle',
                outro: '',
                transition: 'hugeMega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.322,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaIn_Portrait',
                    idle: 'megaIdle_Portrait',
                    transition: 'hugeMega_Portrait',
                },
            },
        },
        portraitScale: 1,
        counterTextConfig: {
            fontFamily: 'counter',
            moneyFontSize: 30,
            align: 'center',
            portraitScale: 1,
        },
        font: {
            src: 'extraWin/counter-export.fnt',
            name: 'counter',
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            animationType: 'cannon',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            sizeRange: [100, 300],
            startXRange: [720, 725],
            endXMaxDeviation: 400,
            portraitOverride: {
                sizeRange: [90, 270],
                quantity: [50, 50, 50],
                startXRange: [382.5, 427.5],
                yRange: [15, 525],
                endXMaxDeviation: 600,
            },
        },
    ]

    this.idleAnimationConfig = {
        reelBorderAnimationSrc: null,
        reelBorderAnimation: false,
        idleAnimationSrc: { name: 'idleAnimation', path: 'images/idle/idle.json' },
        idleAnimation: {
            animationName: 'idle',
            portraitAnimationName: 'idle_Portrait',
            intervalBetweenLoops: 15,
            landscape: {
                x: 720,
                y: 387,
                scale: 1,
            },
            portrait: {
                x: 534,
                y: 954,
                scale: 1.3334,
            },
        },
        logoAnimation: {
            animationName: 'idle',
            portraitAnimationName: 'idle_Portrait',
            landscape: {
                x: 720,
                y: 405,
                scale: 1,
            },
            portrait: {
                x: 538,
                y: 955,
                scale: 1.3334,
            },
        },
    }

    this.gambleConfig = {
        portraitOffsetY: 96,
        portraitBackgroundScale: { x: 0.72727272, y: 0.73737373 },
    }

    this.scatterConfig = [
        {
            index: 10,
            minCount: 3,
            shouldPlaySequentally: true,
            validReels: [true, true, true, true, true],
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5'],
        },
    ]

    this.reelSpines = [
        { src: 'images/spines/00.json', name: '0', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/01.json', name: '1', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/02.json', name: '2', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/03.json', name: '3', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/04.json', name: '4', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/05.json', name: '5', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/06.json', name: '6', skin: 'default', idleAnimation: 'win' },
        {
            src: 'images/spines/07.json',
            name: '7',
            skin: 'default',
            idleAnimation: 'win',
            shouldCoverNeighboringCards: true,
        },
        {
            src: 'images/spines/08.json',
            name: '8',
            skin: 'default',
            idleAnimation: 'win',
            shouldCoverNeighboringCards: true,
        },
        {
            src: 'images/spines/09.json',
            name: '9',
            skin: 'default',
            idleAnimation: 'win',
            stopAnimation: 'stop',
            expandAnimation: 'expand',
            shouldCoverNeighboringCards: true,
        },
        {
            src: 'images/spines/10.json',
            name: '10',
            skin: 'default',
            idleAnimation: 'win',
            stopAnimation: 'land',
            shouldCoverNeighboringCards: true,
        },
    ]

    this.backgroundMusicConfig = {
        inactivityLimit: 15000,
        mainMusic: {
            playTweenDuration: 0.5,
            normalStopTweenDuration: 0.5,
            slowStopTweenDuration: 20,
            stopVolume: 0.5,
        },
        additionalMusic: {
            threshold: 8,
            numberOfSpinsWithoutWin: 3,
            playTweenDuration: 0.5,
            normalStopTweenDuration: 0.5,
            slowStopTweenDuration: 5,
            completeStopTweenDuration: 5,
            stopVolume: 0.5,
        },
    }

    this.chanceOfMaxWinProbability = '1:18051'

    this.hasLinesIndicator = true
    this.reelImages = ['reelImages.json']
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'background_Portrait.png'
    this.portraitBackgroundY = 0

    this.expandSoundFadeTime = 0.75
    this.hasBackgroundMusic = true
    this.wildSoundsConfig = [null, 'wildHit', 'wildHit', 'wildHit', null]
    this.expandSound = 'wildExpand'
    this.disappearSound = 'symbolDestroy'
    this.cascadeDropSound = 'cascadeDrop'
    this.fullLineSounds = [
        { card: 0, name: 'fullLineLow' },
        { card: 1, name: 'fullLineLow' },
        { card: 2, name: 'fullLineLow' },
        { card: 3, name: 'fullLineLow' },
        { card: 4, name: 'fullLineMap' },
        { card: 5, name: 'fullLineChest' },
        { card: 6, name: 'fullLineParrot' },
        { card: 7, name: 'fullLineMale' },
        { card: 8, name: 'fullLineFemale' },
    ]
    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 65.455,
                    type: 'ducking-slave',
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'bigWin',
                    start: 0,
                    duration: 6.957,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 7.007,
                    duration: 3.581,
                    type: 'ducking-master',
                },
                {
                    name: 'cascadeDrop',
                    start: 10.638,
                    duration: 0.98,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSound',
                    start: 11.668,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'fullLineChest',
                    start: 13.718,
                    duration: 3.412,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineFemale',
                    start: 17.18,
                    duration: 2.845,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineLow',
                    start: 20.075,
                    duration: 2.727,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineMale',
                    start: 22.852,
                    duration: 2.816,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineMap',
                    start: 25.717,
                    duration: 3.4,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineParrot',
                    start: 29.167,
                    duration: 3.2,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 32.417,
                    duration: 6.487,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 38.954,
                    duration: 3.339,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 42.343,
                    duration: 6.162,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 48.555,
                    duration: 4.511,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 53.116,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit1',
                    start: 54.666,
                    duration: 0.974,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 54.666,
                    duration: 0.974,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 54.666,
                    duration: 0.974,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 54.666,
                    duration: 0.974,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 54.666,
                    duration: 0.974,
                    type: 'common',
                },
                {
                    name: 'symbolDestroy',
                    start: 55.69,
                    duration: 1.537,
                    type: 'common',
                },
                {
                    name: 'wildExpand',
                    start: 57.278,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                { name: 'wildHit', start: 59.828, duration: 1.547, type: 'common' },
                {
                    name: 'win0',
                    start: 61.424,
                    duration: 1.986,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 63.46,
                    duration: 1.986,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 65.496,
                    duration: 1.986,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 67.532,
                    duration: 1.986,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 69.568,
                    duration: 3.715,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 73.332,
                    duration: 3.31,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 76.692,
                    duration: 3.346,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 80.088,
                    duration: 3.046,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 83.184,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 86.234,
                    duration: 3.067,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 89.351,
                    duration: 4.459,
                    type: 'ducking-master',
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'it',
        'da',
        'sv',
        'cs',
        'ru',
        'de',
        'el',
        'nl',
        'fr',
        'hu',
        'uk',
        'hr',
        'mk',
        'ka',
        'pt-BR',
        'sk',
        'ko',
        'tr',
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
        'da',
        'hu',
        'sv',
        'de',
        'cs',
        'el',
        'uk',
        'hr',
        'ka',
        'pt-BR',
        'sk',
        'ko',
        'tr',
        'sl',
    ]

    this.hasResponsivePaytableLayout = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitGameNameY = 127.5
    this.mobileLandscapeGameNameY = 0
    this.portraitReelsBackgroundPosition = { x: 0, y: -9 }
    this.portraitReelBorderPosition = { x: 0, y: -9 }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelCoordY = 90
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.hasSeparateGameNames = true
        this.portraitBackground = 'background_Portrait.png'
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 2, y: 284 }
        this.portraitReelBorderPosition = { x: 0, y: 209 }
        this.landscapeReelBorderPosition = { x: 144, y: 0 }
        this.landscapeReelsBackgroundPosition = { x: 190, y: 90 }
        this.mobileLandscapeGameNameY = 9
        this.landscapeGameNameY = 9
        this.portraitGameNameY = 208
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 252, y: 31 }
        this.linesConfig = { offsetX: 6, offsetY: 0, portraitOffsetX: -110, portraitOffsetY: 220 }
        this.idleAnimationConfig = {
            reelBorderAnimationSrc: null,
            reelBorderAnimation: false,
            idleAnimationSrc: { name: 'idleAnimation', path: 'images/idle/idle.json' },
            logoAnimationSrc: { name: 'logoAnimation', path: 'images/externalUI/idle/logo.json' },
            idleAnimation: {
                animationName: 'idle',
                portraitAnimationName: 'idle_Portrait',
                intervalBetweenLoops: 15,
                landscape: {
                    x: 720,
                    y: 387,
                    scale: 1,
                },
                portrait: {
                    x: 534,
                    y: 954,
                    scale: 1.3334,
                },
            },
            logoAnimation: {
                animationName: 'idle',
                portraitAnimationName: 'idle_portrait',
                landscape: {
                    x: 722,
                    y: 405,
                    scale: 1,
                },
                portrait: {
                    x: 535,
                    y: 961,
                    scale: 1.3246,
                },
            },
        }

        this.gambleConfig = {
            offsetY: -23,
            portraitOffsetY: 180,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 50 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window.egtGlobal.Config = Config
