function Config() {
    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = true

    this.reelWidth = 194
    this.reelHeight = 576
    this.reelSpacing = 0

    this.reelCoordX = 234.5
    this.reelCoordY = 96

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.reelBorderLandscapeTexture = 'reelBorder.png'

    this.portraitReelWidth = 159
    this.portraitReelSpacing = 1
    this.portraitReelCoordX = 6
    this.portraitReelCoordY = 195

    this.portraitReelBorderPosition = { x: 0, y: -18 }

    this.portraitBackgroundY = 0
    this.portraitReelsScaleFactor = 0.822966

    this.hasBulbs = false
    this.hasLinesIndicator = true

    this.crownExpandAnimationOffsets = [170, 169]

    this.hasLinesIndicatorForBothSides = false
    this.LIpositionXLeft = 720
    this.LIpositionXRight = 1320

    this.LIpositionYLeft = 309
    this.LIpositionYRight = 309

    this.hasSeparateBackgrounds = true
    this.hasSeparateGameNames = true

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.mobileLandscapeGameNameY = 0
    this.mobileLandscapeGameNameScale = 1
    this.portraitGameNameY = -8

    this.coinAnimationCoef = -1

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: -17.5 }

    this.linesSelectActiveColor = 0xf08947
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0x671300
    this.linesSelectInactiveGlowColor = 0x01060f
    this.bonusPopUpStrokeColor = 0xcec51b

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xcec51b
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xcec51b
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xcec51b

    this.portraitGameNameBackgroundColor = '#500100'
    this.gambleBackgroundBorderColor = 0xc1b916
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#7a1700'
    this.jackpotBackgroundBorderColor = '#c1b916'

    this.paytableMinWidth = 720
    this.paytableMaxWidth = 1280

    this.multiPackMainResources = ['images/mainResources-0.json', 'images/mainResources-1.json']

    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1.2,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 1.5,
        offsetConfig: {
            textOffset: [-125, -60],
            counterOffset: [-125, 160],
            portraitOverride: {
                textOffset: [-135, -240],
                counterOffset: [-105, -140],
            },
        },
        stagesConfig: {
            big: {
                intro: 'Big_intro',
                idle: 'Big_idle',
                skin: 'default',
                threshold: 20,
                portraitOverride: {
                    intro: 'Big_intro_portrait',
                    idle: 'Big_idle_portrait',
                },
            },
            huge: {
                intro: 'Huge_Intro',
                idle: 'Huge_idle',
                transition: 'Big_Huge',
                skin: 'default',
                threshold: 40,
                portraitOverride: {
                    intro: 'Huge_intro_portrait',
                    idle: 'Huge_idle_portrait',
                    transition: 'Big_Huge_portrait',
                },
            },
            mega: {
                intro: 'Mega_Intro',
                idle: 'Mega_idle',
                transition: 'Huge_Mega',
                skin: 'default',
                threshold: 80,
                portraitOverride: {
                    intro: 'Mega_intro_portrait',
                    idle: 'Mega_idle_portrait',
                    transition: 'Huge_Mega_portrait',
                },
            },
        },
        portraitScale: 1.5,
        counterTextConfig: {
            fontFamily: 'counter',
            moneyFontSize: 18,
            align: 'center',
            portraitScale: 0.9,
        },
    }

    this.gambleConfig = {
        portraitBackgroundScale: { x: 0.8, y: 0.8 },
        portraitOffsetX: -185,
        portraitOffsetY: 92,
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [50, 80],
            quantity: [20, 16, 12],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'bigWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 180],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [20, 16, 16],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [50, 80],
            quantity: [20, 16, 12],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'bigWin/coin.json', fps: 30, loop: true },
            startXRange: [1250, 1430],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [20, 16, 16],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },

        {
            asset: 'blueGem',
            sizeRange: [50, 80],
            quantity: [8, 6, 2],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'blueGemResource',
            videoConfig: { src: 'bigWin/blueGem.json', fps: 30, loop: true },
            startXRange: [0, 180],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [8, 6, 4],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'blueGem',
            sizeRange: [50, 80],
            quantity: [8, 6, 2],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'blueGemResource',
            videoConfig: { src: 'bigWin/blueGem.json', fps: 30, loop: true },
            startXRange: [1250, 1430],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [8, 6, 4],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },

        {
            asset: 'greenGem',
            sizeRange: [50, 80],
            quantity: [0, 6, 4],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'greenGemResource',
            videoConfig: { src: 'bigWin/greenGem.json', fps: 30, loop: true },
            startXRange: [0, 180],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [0, 8, 6],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'greenGem',
            sizeRange: [50, 80],
            quantity: [0, 6, 4],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'greenGemResource',
            videoConfig: { src: 'bigWin/greenGem.json', fps: 30, loop: true },
            startXRange: [1250, 1430],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [0, 8, 6],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },

        {
            asset: 'redGem',
            sizeRange: [50, 80],
            quantity: [0, 0, 8],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'redGemResource',
            videoConfig: { src: 'bigWin/redGem.json', fps: 30, loop: true },
            startXRange: [0, 180],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [0, 0, 8],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'redGem',
            sizeRange: [50, 80],
            quantity: [0, 0, 8],
            rotationRange: [-1, 1],
            durationRange: [1, 1.5],
            animationType: 'falling',
            loaderName: 'redGemResource',
            videoConfig: { src: 'bigWin/redGem.json', fps: 30, loop: true },
            startXRange: [1250, 1430],
            endXMaxDeviation: 100,
            portraitOverride: {
                sizeRange: [75, 120],
                animationType: 'fountain',
                quantity: [0, 0, 8],
                startXRange: [0, 810],
                yRange: [900, 1100],
                rotationRange: [-1, 1],
                durationRange: [1.5, 2.5],
            },
        },
    ]

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: -1,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopStar1', 'stopStar2', 'stopStar3'],
        },
        {
            index: 10,
            minCount: 3,
            freespinMinCount: -1,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopDollar1', 'stopDollar2', 'stopDollar3', 'stopDollar4', 'stopDollar5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:18051'

    this.reelVideos = [
        { src: ['reels/videos/00-0.json'], fps: 30 },
        { src: ['reels/videos/01-0.json'], fps: 30 },
        { src: ['reels/videos/02-0.json'], fps: 30 },
        { src: ['reels/videos/03-0.json'], fps: 30 },
        { src: ['reels/videos/04-0.json'], fps: 30 },
        { src: ['reels/videos/05-0.json'], fps: 30 },
        { src: ['reels/videos/06-0.json'], fps: 30 },
        { src: ['reels/videos/07-0.json'], fps: 30 },
        null,
        { src: ['reels/videos/09-0.json'], fps: 30 },
        { src: ['reels/videos/10-0.json'], fps: 30 },
    ]

    this.stopVideos = [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        { src: ['reels/videos/08PopUp.json'], fps: 30, frameName: '08_popUp_' },
        { src: ['reels/videos/09PopUp.json'], fps: 30, frameName: '09PopUp_' },
        { src: ['reels/videos/10PopUp.json'], fps: 30, frameName: '10PopUp_', offsetX: -1 },
    ]

    this.reelImagesPath = 'images/'
    this.reelImages = ['reelImages.json']

    this.bigWinResources = [
        {
            src: 'bigWin/animations/bigWin.json',
            name: 'bigWin',
        },
    ]

    this.bigWinCounterTextConfig = {
        fontFamily: 'counter',
        moneyFontSize: 14,
        align: 'center',
    }

    this.hasBackgroundMusic = true
    this.audioEngineType = 1 // @sound/AudioEngineType.TONE_AUDIO_ENGINE
    this.shouldUseStandardWinSoundBehavior = false
    this.fullLineSounds = [
        { card: 0, name: 'fullLine01' },
        { card: 1, name: 'fullLine01' },
        { card: 2, name: 'fullLine01' },
        { card: 3, name: 'fullLine01' },
        { card: 4, name: 'fullLine01' },
        { card: 5, name: 'fullLine01' },
        { card: 6, name: 'fullLine01' },
        { card: 7, name: 'fullLine01' },
        { card: 8, name: 'fullLine01' },
    ]

    this.bigWinLoopSoundDelay = 0.5
    this.hugeWinLoopSoundDelay = 0.41
    this.megaWinLoopSoundDelay = 0.33

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 69.818,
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
                    duration: 6.857,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 6.907,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 10.957,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'expandSound',
                    start: 12.007,
                    duration: 5.524,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine01',
                    start: 17.581,
                    duration: 7.035,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 24.665,
                    duration: 6.761,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 31.476,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 35.526,
                    duration: 6.621,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 42.197,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 46.247,
                    duration: 1.5,
                    type: 'common',
                },
                { name: 'stopDollar1', start: 47.797, duration: 1, type: 'common' },
                { name: 'stopDollar2', start: 48.847, duration: 1, type: 'common' },
                { name: 'stopDollar3', start: 49.897, duration: 1, type: 'common' },
                { name: 'stopDollar4', start: 50.947, duration: 1, type: 'common' },
                { name: 'stopDollar5', start: 51.997, duration: 1, type: 'common' },
                { name: 'stopStar1', start: 53.047, duration: 1, type: 'common' },
                { name: 'stopStar2', start: 54.097, duration: 1, type: 'common' },
                { name: 'stopStar3', start: 55.147, duration: 1, type: 'common' },
                {
                    name: 'stopWildSound',
                    start: 56.197,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 58.247,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 60.797,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 63.347,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 66.397,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 69.447,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 73.497,
                    duration: 4.404,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 77.951,
                    duration: 4.615,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 82.616,
                    duration: 5.511,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 88.177,
                    duration: 5.32,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 93.547,
                    duration: 6.621,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 100.217,
                    duration: 4.138,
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
        'fi',
        'tr',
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
        this.reelCoordX = 232
        this.portraitReelCoordX = 5
        this.portraitReelCoordY = 271
        this.reelCoordY = 91
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 105
        this.LIpositionYLeft = 319
        this.LIpositionXRight = 1334
        this.LIpositionYRight = 319
        this.portraitGameName = 'gameName_Portrait.png'
        this.landscapeBackground = 'background.jpg'
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.landscapeReelBorderPosition = { x: 195, y: 71 }
        this.landscapeReelsBackgroundPosition = { x: 231, y: 93 }
        this.portraitReelsBackgroundPosition = { x: 4, y: 272 }
        this.portraitReelBorderPosition = { x: 0, y: 257 }
        this.mobileLandscapeGameNameY = 6
        this.landscapeGameNameY = 6
        this.portraitGameNameY = 205
        this.multiPackMainResources = [
            'images/externalUI/mainResources-0.json',
            'images/externalUI/mainResources-1.json',
        ]
        this.reelBorderLandscapeTexture = 'reelBorder.png'
        this.reelBorderPortraitTexture = 'reelBorder_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 252, y: 11 }
        this.gambleConfig = {
            portraitBackgroundScale: { x: 0.735, y: 0.735 },
            offsetY: -29,
            portraitOffsetY: 185,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 285, y: 60 },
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
        this.spineLinesConfig = {
            offsetX: 0,
            offsetY: 20,
            portraitOffsetX: -190,
            portraitOffsetY: 200,
        }
        this.expandOffset = [-0.3, -66]
        this.crownExpandAnimationOffsets = [170, 170]
    }
}

window['egtGlobal'].Config = Config
