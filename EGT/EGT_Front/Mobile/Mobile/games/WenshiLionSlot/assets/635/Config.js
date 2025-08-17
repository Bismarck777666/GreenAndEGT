function Config() {
    this.hasBackgroundMusic = true
    this.shouldUseFakeReelTextures = true
    this.expandSound = 'wildExpand'

    this.reelCoordX = 351
    this.reelWidth = 154 // 146 for landscape but it seems like it gets scaled by the `landscapeReelsScaleFactor`
    this.reelHeight = 616 // 616 for portrait, 584 for landscape
    this.reelSpacing = 2

    this.portraitReelCoordX = 14
    this.portraitReelWidth = 154
    this.portraitReelSpacing = 3

    this.portraitReelsScaleFactor = 1
    this.landscapeReelsScaleFactor = 0.94805194

    this.helpParams = {
        introIds: ['1', '4', '8'],
        rulesIds: ['1', '30', '3', '6', '5'],
        hasScatters: false,
        fixedLines: true,
        numSymbols: 9,
        numSpecialSymbols: 1,
        specialSymbols: ['Wild'],
    }

    this.popupWinMoneyPortraitPosY = 310
    this.portraitBackgroundY = 0

    this.jackpotConfig = {
        portrait: {
            podiumGradientBottom: {
                y: 6,
                height: 400,
            },
        },
    }

    this.spineLinesConfig = {
        offsetX: 13,
        offsetY: 180,
        portraitOffsetX: -10,
        portraitOffsetY: 206.5,
    }

    this.hasSeparateGameNames = true

    this.gameNameIdleAnimation = 'landscape idle'
    this.gameNameIdleAnimationStatic = 'landscape static'
    this.gameNameIdleAnimationPortrait = 'portrait idle'
    this.gameNameIdleAnimationPortraitStatic = 'portrait static'
    this.gameNameAnimationTimeSpan = [30, 60]

    this.portraitBackground = 'backgroundPortrait.png'

    this.numImages = 9
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 8
    this.linesCount = [40]
    this.winVisualizationType = 'spineLines'
    this.spineLinesResourcePath = 'winline.json'
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.customResultConfig = { scaleCorrection: 0.33 }

    this.gameLabelsBackgroundConfig = {
        portrait: {
            bottomBackground: {
                y: 1299.5,
            },
        },
    }

    this.coinAnimationCoef = -1

    this.reelVideos = []

    this.reelSpines = [
        { src: 'spines/royals.json', name: '0', skin: 'default', winAnimation: '00win', idleAnimation: '00win' },
        { src: 'spines/royals.json', name: '1', skin: 'default', winAnimation: '01win', idleAnimation: '01win' },
        { src: 'spines/royals.json', name: '2', skin: 'default', winAnimation: '02win', idleAnimation: '02win' },
        { src: 'spines/royals.json', name: '3', skin: 'default', winAnimation: '03win', idleAnimation: '03win' },
        { src: 'spines/04.json', name: '4', skin: 'default', winAnimation: 'win' },
        { src: 'spines/05.json', name: '5', skin: 'default', winAnimation: 'win' },
        { src: 'spines/06.json', name: '6', skin: 'default', winAnimation: 'win' },
        { src: 'spines/07.json', name: '7', skin: 'default', winAnimation: 'win' },
        {
            src: 'spines/08.json',
            name: '8',
            skin: 'default',
            winAnimation: 'win',
            largeWinAnimation: 'win 3x3',
            fullWinAnimation: 'win Full',
            stopAnimation: 'land',
            triggerAnimation: 'trigger',
            largeTriggerAnimation: 'trigger 3x3',
            fullTriggerAnimation: 'trigger Full',
            expandAnimation: 'expand',
            disappearAnimation: 'disappear',
            largeFrameAnimation: 'trigger 3x3 Frame',
            fullFrameAnimation: 'trigger Full Frame',
            shouldCoverNeighboringCards: true,
        },
    ]

    this.reelImages = ['reelImages.json']

    this.scatterConfig = []

    this.chanceOfMaxWinProbability = '1:267'

    this.extraWinConfig = {
        shouldSkipToFinalStage: true,
        isSkinBased: false,
        enableTwoColorTint: false,
        loader: 'extraWinResources',
        scale: 1,
        portraitScale: 1,
        hasBackgroundFade: false,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 2,
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 240],
            portraitOverride: {
                textOffset: [0, 0],
                counterOffset: [0, 340],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIn',
                idle: 'bigIdle',
                outro: '',
                transitions: [],
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.451,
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
                transitions: ['bigHuge'],
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.419,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeIn_Portrait',
                    idle: 'hugeIdle_Portrait',
                    transitions: ['bigHuge_Portrait'],
                },
            },
            mega: {
                intro: 'megaIn',
                idle: 'megaIdle',
                outro: '',
                transitions: ['hugeMega', 'bigMega'],
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.435,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaIn_Portrait',
                    idle: 'megaIdle_Portrait',
                    transitions: ['hugeMega_Portrait', 'bigMega_Portrait'],
                },
            },
        },
        counterTextConfig: {
            fontFamily: 'counter',
            moneyFontSize: 20,
            align: 'center',
            portraitScale: 1,
            portraitOverride: {
                moneyFontSize: 24,
            },
        },
        font: {
            src: 'extraWin/counter.fnt',
            name: 'counter',
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [127, 180],
            quantity: [20, 30, 40],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'cannon',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin_particle.json', fps: 30, loop: true },
            startXRange: [720, 725],
            endXMaxDeviation: 400,
            particlesGroup: 'extraWinParticles',
            portraitOverride: {
                sizeRange: [127, 180],
                quantity: [40, 60, 80],
                startXRange: [385, 400],
                yRange: [15, 525],
            },
        },
    ]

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
    ]

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 52.364,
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
                    duration: 7.111,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 7.161,
                    duration: 3.739,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 10.95,
                    duration: 1.6,
                    type: 'common',
                },
                {
                    name: 'fullLineHigh',
                    start: 12.6,
                    duration: 4.602,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineLow',
                    start: 17.252,
                    duration: 3.539,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 20.841,
                    duration: 6,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 26.891,
                    duration: 3.893,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 30.834,
                    duration: 6.4,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 37.284,
                    duration: 3.995,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 41.329,
                    duration: 1.653,
                    type: 'common',
                },
                {
                    name: 'sfxFrame',
                    start: 43.031,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'sfxLogo',
                    start: 45.581,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'spinSound',
                    start: 48.631,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'stopWildSound',
                    start: 49.181,
                    duration: 1.375,
                    type: 'common',
                },
                {
                    name: 'wildExpand',
                    start: 50.606,
                    duration: 4.375,
                    type: 'ducking-master',
                },
                {
                    name: 'win0',
                    start: 55.031,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 57.581,
                    duration: 2.738,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 60.369,
                    duration: 2.75,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 63.169,
                    duration: 3.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 66.719,
                    duration: 3.969,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 70.738,
                    duration: 3.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 74.288,
                    duration: 4.061,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 78.399,
                    duration: 5.075,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 83.524,
                    duration: 4.744,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 88.318,
                    duration: 4.897,
                    type: 'ducking-master',
                },
                {
                    name: 'winLineEffect',
                    start: 93.265,
                    duration: 2,
                    type: 'common',
                },
            ],
        },
    ]

    this.helpLanguages = [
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
        'ka',
        'ko',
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
    ]
    this.paytableLanguages = [
        'en',
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'es',
        'fi',
        'fr',
        'hr',
        'hu',
        'it',
        'ka',
        'ko',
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
    ]
    this.hasResponsivePaytableLayout = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.reelCoordY = 84
    this.portraitReelCoordY = 207
    this.LIpositionXRight = 1800
    this.portraitReelBorderPosition = { x: -13, y: 0 }
    this.portraitGameNameY = 91.333
    this.gambleConfig = {
        portraitOffsetY: 95,
        portraitBackgroundScale: { x: 0.72727272, y: 1.05 },
        mainCardOffsetY: 80,
    }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigB'
        this.reelCoordY = 86
        this.portraitReelCoordY = 268
        this.LIpositionXLeft = 173
        this.LIpositionYLeft = 292
        this.LIpositionXRight = 1264
        this.LIpositionYRight = 292
        this.portraitGameName = 'gameNamePortrait.png'
        this.portraitReelsBackgroundPosition = { x: 14, y: 268 }
        this.portraitReelBorderPosition = { x: 0, y: 253 }
        this.landscapeReelBorderPosition = { x: 315, y: 69 }
        this.landscapeReelsBackgroundPosition = { x: 349, y: 85 }
        this.mobileLandscapeGameNameY = 5
        this.landscapeGameNameY = 5
        this.portraitGameNameY = 70
        this.gameNameAnimationPortraitOffsetY = 480
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundPortraitTexture = 'reelsBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 179, y: 0 }
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            height: 598,
            offsetY: -27,
            portraitOffsetY: 154,
            portraitBackgroundScale: { x: 0.72727272, y: 1.0645 },
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 30, y: -5 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 39 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -23 },
            },
        }
        this.bonusSpinsInfoConfig = {
            variants: {
                5: {
                    infoLinePosition: {
                        portrait: { y: 1017 },
                    },
                },
            },
        }
        this.reelAnimatedFramePortraitOffsetY = 61
        this.reelAnimatedFrameOffsetY = 3
        this.shouldDisplayGameNameAboveGamble = true
    }
}

window.egtGlobal.Config = Config
