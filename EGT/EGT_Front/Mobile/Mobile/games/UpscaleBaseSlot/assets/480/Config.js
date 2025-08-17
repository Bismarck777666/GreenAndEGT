function Config() {
    this.reelWidth = 344.25
    this.reelHeight = 594
    this.reelSpacing = 6
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.reelCoordX = 199.875
    this.reelCoordY = 79.5
    this.landscapeMaskOffsetY = 0

    this.portraitReelsScaleFactor = 0.75862

    this.portraitReelWidth = 263.25
    this.portraitReelSpacing = 2.25
    this.portraitReelCoordX = 9
    this.portraitReelCoordY = 209
    this.portraitMaskOffsetY = 150

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 25
    this.doesGameSupportResourcesByResolution = false

    this.helpParams = {
        introIds: ['1', '2', '8'],
        rulesIds: ['1', '6', '5'],
        hasScatters: false,
        fixedLines: true,
        numSymbols: 9,
    }

    this.landscapeReelsBackgroundPosition = { x: 2, y: -3 }
    this.landscapeReelBorderPosition = { x: 2, y: -3 }

    this.portraitReelsBackgroundPosition = { x: -39.5, y: 18.5 }
    this.portraitReelBorderPosition = { x: 0, y: 10 }

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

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
    this.infoLineConfig = {
        portrait: {
            linePositionY: 669,
        },
        landscape: {
            linePositionY: 682.5,
        },
        desktop: {
            linePositionY: 688.5,
        },
    }

    this.gambleConfig = {
        offsetY: -26.5,
        portraitOffsetY: 102,
        portraitBackgroundScale: {
            x: 0.727272,
            y: 0.776,
        },
        backgroundScale: {
            x: 1,
            y: 1.01,
        },
    }

    this.gameLabelsConfig = {
        portrait: {
            maxCapOffset: { x: 0, y: 7.5 },
        },
    }

    this.scatterConfig = []

    this.multiPackMainResources = ['images/mainResources-0.json', 'images/mainResources-1.json']

    this.chanceOfMaxWinProbability = '1:3150'

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'backgroundPortrait.png'

    this.mobileLandscapeGameNameY = 0
    this.mobileLandscapeGameNameScale = 1

    this.spineLinesResourcePath = 'spines/winlines.json'
    this.winVisualizationType = 'spineLines'

    this.LITextTextureName = 'linesIndicator.png'

    this.LIpositionXLeft = 708.166
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1930
    this.LIpositionYRight = 0
    this.hasLinesIndicatorForBothSides = false

    this.shouldUseTextureForMask = true
    this.landscapeMaskName = 'Mask.png'
    this.portraitMaskName = 'MascPortrait.png'
    this.landscapeMaskOffset = { x: 0, y: -4.5 }

    this.shouldHideStaticLogo = true

    this.reelSpines = [
        { src: 'images/spines/00.json', name: '0', skin: 'default', repeatCount: 1 },
        { src: 'images/spines/01.json', name: '1', skin: 'default', repeatCount: 1 },
        { src: 'images/spines/02.json', name: '2', skin: 'default', repeatCount: 1 },
        { src: 'images/spines/03.json', name: '3', skin: 'default', repeatCount: 1 },
        { src: 'images/spines/04.json', name: '4', skin: 'default' },
        { src: 'images/spines/05.json', name: '5', skin: 'default' },
        { src: 'images/spines/06.json', name: '6', skin: 'default' },
        { src: 'images/spines/07.json', name: '7', skin: 'default' },
        { src: 'images/spines/08.json', name: '8', skin: 'default' },
    ]

    this.reelImages = ['reelImages.json']

    this.hasSeparatePortraitExtraWinAnimations = true
    this.spineLinesConfig = { offsetX: 0, offsetY: 25, portraitOffsetX: 0, portraitOffsetY: 70 }
    this.hasExtraWin = true
    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 1.5,
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 155],
            portraitOverride: {
                textOffset: [0, 0],
                counterOffset: [0, 130],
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
                    loopSoundDelay: 0.2,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'bigIn_Portrait',
                    idle: 'bigIdlePortrait',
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
                    loopSoundDelay: 0.2,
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
                    loopSoundDelay: 0.2,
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
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [157.5, 187.5],
            quantity: [25, 37, 50],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 1440],
            yRange: [0, 200],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [50, 50, 50],
                sizeRange: [157.5, 187.5],
                startXRange: [0, 810],
                yRange: [10, 350],
                endXMaxDeviation: 400,
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [157.5, 187.5],
            quantity: [25, 37, 50],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'fountain',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 1440],
            yRange: [450, 525],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [157.5, 187.5],
                animationType: 'fountain',
                startXRange: [0, 810],
                yRange: [870, 945],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
    ]

    this.hasBackgroundMusic = true
    this.shouldUseStandardWinSoundBehavior = false
    this.audioEngineType = 1 // @sound/AudioEngineType.TONE_AUDIO_ENGINE

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'bigWin',
                    start: 0,
                    duration: 7.5,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 7.55,
                    duration: 2.93,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 10.53,
                    duration: 1.259,
                    type: 'common',
                },
                {
                    name: 'hugeWin',
                    start: 11.838,
                    duration: 7.111,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 19,
                    duration: 2.778,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 21.827,
                    duration: 6.621,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 28.498,
                    duration: 2.586,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 31.134,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 33.184,
                    duration: 4.223,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 33.184,
                    duration: 4.223,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 33.184,
                    duration: 4.223,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 33.184,
                    duration: 4.223,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 37.458,
                    duration: 3.291,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 37.458,
                    duration: 3.291,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 40.799,
                    duration: 3.972,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 44.821,
                    duration: 5.042,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 49.913,
                    duration: 5.544,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 55.507,
                    duration: 3.556,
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
                    duration: 50.087,
                    type: 'ducking-slave',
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
        'tr',
        'pt-BR',
        'sk',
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
        'tr',
        'pt-BR',
        'sk',
        'sl',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.multiPackMainResources = [
            'images/externalUI/mainResources-0.json',
            'images/externalUI/mainResources-1.json',
        ]
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 4, y: 89 }
        this.portraitReelBorderPosition = { x: 0, y: 89 }
        this.portraitMaskOffset = { x: 0, y: 89 }
        this.mobileLandscapeGameNameY = 11
        this.portraitGameNameY = 190
        this.landscapeGameNameY = 11
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 411, y: 710 }
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.spineLinesConfig = { offsetX: 0, offsetY: 25, portraitOffsetX: 0, portraitOffsetY: 90 }
        this.gambleConfig = {
            offsetY: -28,
            portraitOffsetY: 195,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 288, y: 50 },
                winMoneyBounds: { width: 231, height: 72 }, // sets max cap reached label bounds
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

        this.idleAnimationsConfig = {
            externalAnimationConfigs: [
                {
                    name: 'backgroundAnimation',
                    src: 'images/idle/Idle.json',
                    animationName: 'Idle_Desktop',
                    animationNamePortrait: 'Idle_Mobile',
                    intervalBetweenLoops: 0,
                    landscape: {
                        x: 721.5,
                        y: 402,
                        scale: 1.1,
                    },
                    portrait: {
                        x: 562.5,
                        y: 1003.5,
                        scale: 1.85,
                    },
                },
                {
                    name: 'logoAnimation',
                    src: 'images/idle/logo.json',
                    staticAnimationName: 'Desktop static',
                    staticAnimationNamePortrait: 'Mobile static',
                    animationName: 'Desktop',
                    animationNamePortrait: 'Mobile',
                    landscape: {
                        x: 720,
                        y: 404,
                        scale: 1,
                    },
                    portrait: {
                        x: 546,
                        y: 1168,
                        scale: 1.5,
                    },
                },
                {
                    name: 'frameAnimation',
                    src: 'images/idle/Frame.json',
                    animationName: 'Desktop',
                    animationNamePortrait: 'Mobile',
                    intervalBetweenLoops: 1,
                    landscape: {
                        scale: 1,
                        x: 720,
                        y: 402,
                    },
                    portrait: {
                        scale: 1.32,
                        y: 1063.5,
                        x: 535,
                    },
                },
            ],
        }
    }
}

window['egtGlobal'].Config = Config
