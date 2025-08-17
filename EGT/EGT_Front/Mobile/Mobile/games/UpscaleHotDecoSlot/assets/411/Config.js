function Config() {
    this.reelWidth = 348
    this.reelHeight = 594
    this.reelSpacing = 3

    this.reelCoordX = 195
    this.reelCoordY = 79

    this.portraitReelWidth = 264
    this.portraitReelSpacing = 4

    this.portraitReelCoordX = 8
    this.portraitReelCoordY = 200

    this.portraitReelsScaleFactor = 0.75862

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.hasBackgroundMusic = true
    this.shouldUseStandardWinSoundBehavior = false
    this.hasBulbs = false
    this.lineGame = false
    this.coinAnimationCoef = -1
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.hasLinesIndicatorForBothSides = false
    this.fixedLinesCount = true
    this.hasBulbs = false
    this.useLIImage = true
    this.LIValuePosX = 20
    this.LIValuePosY = 12
    this.leftHandOffsetX = -1
    this.LIpositionXLeft = 723
    this.LIpositionYLeft = 1
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 1

    this.customResultConfig = {
        commonTabConfig: {
            shouldSupportSetGamble: false,
        },
    }

    this.extraWinConfig = {
        hasTopCoins: true,
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 2,
        offsetConfig: {
            textOffset: [5, 10],
            counterOffset: [0, 130],
            portraitOverride: {
                textOffset: [198, 50],
                counterOffset: [200, 200],
            },
        },
        stagesConfig: {
            multiplier: {
                intro: 'x2_Intro',
                idle: 'x2_Idle',
                outro: '',
                transition: '',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'intro_big_portrait',
                    idle: 'idle_big_portrait',
                },
            },
            big: {
                intro: 'Big_Intro',
                idle: 'Big_Idle',
                outro: '',
                transition: 'x2_Big',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'intro_big_portrait',
                    idle: 'idle_big_portrait',
                },
            },
            huge: {
                intro: 'Huge_Idle',
                idle: 'Huge_Idle',
                outro: '',
                transition: 'Big_Huge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'intro_huge_portrait',
                    idle: 'idle_huge_portrait',
                    transition: 'big_huge_portait',
                },
            },
            mega: {
                intro: 'Mega_Idle',
                idle: 'Mega_Idle',
                outro: '',
                transition: 'Huge_Mega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'intro_mega_portrait',
                    idle: 'idle_mega_portrait',
                    transition: 'huge_mega_portait',
                    portraitScale: 1,
                },
            },
        },
        portraitScale: 0.68,
        font: {
            name: 'counter',
            src: 'extraWin/counter.fnt',
        },
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 22,
            align: 'center',
            portraitScale: 1,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [100, 130],
            quantity: [20, 30, 40],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'falling', // or AnimationType.FALLING if you insist on overriding this in GameSettings.
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 300],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [100, 130],
                animationType: 'falling',
                quantity: [20, 20, 20],
                startXRange: [0, 810],
                yRange: [870, 975],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [100, 130],
            quantity: [20, 30, 40],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'falling', // or AnimationType.FALLING if you insist on overriding this in GameSettings.
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [1140, 1470],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [100, 130],
                animationType: 'falling',
                quantity: [20, 20, 20],
                startXRange: [0, 810],
                yRange: [870, 975],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
    ]

    this.landscapeReelsBackgroundPositionDesktop = { x: 0, y: 0 }

    this.helpParams = {
        introIds: ['1', '2', '5', '6', '10'],
        rulesIds: ['1', '10', '11', '13', '14', '6', '5'],
        hasScatters: false,
        fixedLines: false,
        numSymbols: 9,
        numSpecialSymbols: 0,
    }

    this.infoLineConfig = {
        portrait: {
            linePositionY: 662,
            smallImagesContainerOffsetY: -1,
        },
        landscape: {
            linePositionY: 682,
            smallImagesContainerOffsetY: -1,
        },
    }

    this.smallImagesScale = 0.125

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.portraitBackgroundY = 0

    this.mobileLandscapeGameNameScale = 0.98
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 1
    this.landscapeGameNameY = -1

    this.portraitReelBorderPosition = { x: -8, y: 0 }
    this.portraitReelsBackgroundPosition = { x: -94, y: 0 }

    this.gambleConfig = {
        offsetY: -28,
        portraitOffsetY: 103,
    }

    this.portraitReelsMaskScale = [0.7553, 0.7553]

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 1, 1, 1, 27] // this.lineGame = true;
    this.linesCountConfig = [1, 1, 1, 1, 27]
    this.comboColors = [0xffd200, 0x0099ff, 0x68ff1e]
    this.waysCells = [
        [0, 0, 0, 2, 1, 0, 1, 2, 2, 0, 2, 2],
        [0, 2, 1, 0, 1, 2, 2, 0, 2, 2],
        [1, 0, 1, 2, 2, 0, 2, 2],
        [2, 0, 2, 2],
        [],
    ]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']

    this.scatterConfig = []

    this.winVisualizationType = 'videoPads'

    this.gameLabelsConfig = {
        uiBoxStrokeColor: 0xe2981a,
        landscape: {
            maxCapOffset: { x: 0, y: 3 },
        },
    }

    this.reelVideos = [
        { src: ['images/videos/00-0.json', 'images/videos/00-1.json'], fps: 30 },
        { src: ['images/videos/01-0.json', 'images/videos/01-1.json'], fps: 30 },
        { src: ['images/videos/02-0.json', 'images/videos/02-1.json'], fps: 30 },
        { src: ['images/videos/03-0.json', 'images/videos/03-1.json'], fps: 30 },
        { src: ['images/videos/04-0.json', 'images/videos/04-1.json'], fps: 30 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json'], fps: 30 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json', 'images/videos/06-2.json'], fps: 30 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 30 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json', 'images/videos/08-2.json'], fps: 30 },
    ]

    this.videoPad = {
        src: ['images/videos/videoPad.json'],
        name: 'videoPad',
        fps: 30,
        loop: true,
        shouldClearCells: false,
    }

    this.reelImages = ['reelImages.json']
    this.chanceOfMaxWinProbability = '1:237724300800'

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0.013,
                    duration: 19.2,
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'bigWin',
                    start: 0.013,
                    duration: 13.714,
                },
                {
                    name: 'bigWinStart',
                    start: 13.727,
                    duration: 2.376,
                },
                {
                    name: 'creditAnimationSound',
                    start: 16.103,
                    duration: 1.714,
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 17.817,
                    duration: 1.714,
                },
                {
                    name: 'winEnd',
                    start: 19.532,
                    duration: 4.286,
                },
                {
                    name: 'hugeWin',
                    start: 23.817,
                    duration: 13.714,
                },
                {
                    name: 'hugeWinStart',
                    start: 37.532,
                    duration: 2.575,
                },
                {
                    name: 'megaWin',
                    start: 40.106,
                    duration: 13.714,
                },
                {
                    name: 'megaWinStart',
                    start: 53.821,
                    duration: 3.455,
                },
                {
                    name: 'win0',
                    start: 57.276,
                    duration: 2.571,
                },
                {
                    name: 'win1',
                    start: 59.847,
                    duration: 2.571,
                },
                {
                    name: 'win2',
                    start: 62.419,
                    duration: 2.786,
                },
                {
                    name: 'win3',
                    start: 65.205,
                    duration: 2.571,
                },
                {
                    name: 'win4',
                    start: 67.776,
                    duration: 5.143,
                },
                {
                    name: 'win5',
                    start: 72.919,
                    duration: 5.143,
                },
                {
                    name: 'win6',
                    start: 78.062,
                    duration: 9.0,
                },
                {
                    name: 'win7',
                    start: 87.062,
                    duration: 9.429,
                },
                {
                    name: 'win8',
                    start: 96.49,
                    duration: 8.571,
                },
                {
                    name: 'x2Multiplier',
                    start: 105.062,
                    duration: 3.429,
                },
            ],
        },
        {
            src: 'newMainSounds.mp3',
            id: 'newMainSounds',
            sounds: [
                {
                    name: 'stopReelAllSound',
                    start: 0.0,
                    duration: 0.375,
                },
                {
                    name: 'stopReelSound',
                    start: 0.375,
                    duration: 0.375,
                },
                {
                    name: 'unmuteSound',
                    start: 0.75,
                    duration: 2.0,
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'it',
        'pt',
        'da',
        'sv',
        'de',
        'cs',
        'ru',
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
        'ko',
        'sl',
    ]
    this.paytableLanguages = [
        'en',
        'bg',
        'ru',
        'mk',
        'fr',
        'it',
        'nl',
        'es',
        'ro',
        'pt',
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
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]
    this.hasResponsivePaytableLayout = true

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 271
        this.LIpositionXLeft = 121
        this.LIpositionYLeft = 300
        this.LIpositionXRight = 1321
        this.LIpositionYRight = 300
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 271 }
        this.portraitReelBorderPosition = { x: 0, y: 262 }
        this.landscapeReelBorderPosition = { x: 103, y: 61 }
        this.landscapeReelsBackgroundPosition = { x: 189, y: 74 }
        this.mobileLandscapeGameNameY = 2
        this.portraitGameNameY = 199
        this.landscapeGameNameY = 2
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 198, y: 0 }
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 170,
            portraitBackgroundScale: { x: 0.72727272, y: 0.75 },
        }
        this.multiplierOffsetConfig = { landscape: { x: 450, y: 215 }, portrait: { x: 637, y: 250 } }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 53 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }

        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 870 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
