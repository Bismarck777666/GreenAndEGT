function Config() {
    this.reelWidth = 342
    this.reelHeight = 594
    this.reelSpacing = 30
    this.reelCoordY = 83

    this.portraitReelWidth = 250.5
    this.portraitReelSpacing = 21

    this.helpParams = {
        rulesIds: ['1', '10', '11', '13', '14', '6', '5'],
        introIds: ['1', '4', '5', '8'],
        lineGame: false,
        rwpBet: [10],
        freeSpinIds: ['27', '5', '7', '8', '9', '10', '28', '13', '14'],
        pressStartToBegin: false,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 9,
        numSpecialSymbols: 1,
        specialSymbols: ['Wild'],
        hasRulesFruits: true,
        rulesFruits: ['Cherry', 'Orange', 'Lemon', 'Plum'],
    }

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [0, 0, 0, 0, 27]
    this.linesCountConfig = [1, 1, 1, 1, 27]
    this.comboColors = [0x913cfa, 0xe59406, 0xd5008d, 0x4783d2, 0x353e9a, 0xcc1b1c]
    this.waysCells = [[], [], [], [], []]
    this.hasMultiplierImages = true
    this.lineGame = false
    this.fixedLinesCount = true
    this.restoreReels = false
    this.hasFreespins = true

    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = -1

    this.hasBackgroundMusic = true

    this.linesSelectActiveColor = 0xf9a600
    this.linesSelectInactiveColor = 0xb4adad
    this.linesSelectActiveGlowColor = 0x000000
    this.linesSelectInactiveGlowColor = 0x282128

    this.gameNumberTimeHelpColor = 0x3238ff
    this.labelsColor = 0xf2c000

    this.paytableExitColor = 0x000000
    this.bonusPopUpStrokeColor = 0xfab82a

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xf2c000
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xf2c000
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xf2c000
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 6
    this.paytableGamblePage = 3

    this.portraitGameNameBackgroundColor = '#d71920'
    this.gambleBackgroundBorderColor = 0xfab82a
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#b60b07'
    this.jackpotBackgroundBorderColor = '#fab82a'

    this.cardsOnTopIndexes = [8]

    this.scatterConfig = [
        {
            index: 0,
            isContinuousScatter: true,
            minCount: 1,
            freespinMinCount: 1,
            validReels: [true, true, true],
            freespinSound: 'win0',
            stopSounds: ['stopCherrySound1', 'stopCherrySound2', 'stopCherrySound3'],
        },
        {
            index: 6,
            isContinuousScatter: true,
            minCount: 1,
            freespinMinCount: 1,
            validReels: [true, true, true],
            freespinSound: 'win6',
            stopSounds: ['stopStarSound1', 'stopStarSound2', 'stopStarSound3'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:135136'

    this.hasSeparateBackgrounds = true

    this.portraitReelsBackgroundPosition = { x: 0, y: 54 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }

    this.hasLinesIndicator = true

    this.hasSeparateGameNames = true
    this.landscapeGameName = 'gameName.png'
    this.portraitGameName = 'gameNamePortrait.png'

    this.portraitGameNameY = 0

    this.linesConfig = { offsetX: 0.5, offsetY: 0, portraitOffsetX: -119, portraitOffsetY: 158 }
    this.wildConfig = []

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 11 },
        { src: ['images/videos/01-0.json'], fps: 11 },
        { src: ['images/videos/02-0.json'], fps: 11 },
        { src: ['images/videos/03-0.json'], fps: 11 },
        { src: ['images/videos/04-0.json'], fps: 11 },
        { src: ['images/videos/05-0.json'], fps: 11 },
        { src: ['images/videos/06-0.json'], fps: 11 },
        { src: ['images/videos/07-0.json'], fps: 11 },
        {
            top: {
                src: ['images/videos/08top-0.json', 'images/videos/08top-1.json', 'images/videos/08top-2.json'],
                fps: 17,
                loopIndex: 10,
                offsetY: -10,
            },
        },
    ]

    this.expandVideos = []

    this.reelImages = ['reelImages.json', 'reelImages_1.json']

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopCherrySound1', start: 0, duration: 1.037 },
                { name: 'stopCherrySound2', start: 2, duration: 1.025 },
                { name: 'stopCherrySound3', start: 4, duration: 1.018 },
                { name: 'stopStarSound1', start: 6, duration: 0.89 },
                { name: 'stopStarSound2', start: 7, duration: 0.891 },
                { name: 'stopStarSound3', start: 8, duration: 0.75 },
                { name: 'reelAccelerateSound', start: 9, duration: 2.074 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.241 },
                { name: 'win1', start: 2, duration: 1.972 },
                { name: 'win2', start: 4, duration: 1.604 },
                { name: 'win3', start: 6, duration: 2.051 },
                { name: 'win4', start: 13, duration: 3.391 },
                { name: 'win5', start: 9, duration: 3.159 },
                { name: 'win6', start: 17, duration: 5.056 },
                { name: 'win7', start: 23, duration: 2.649 },
                { name: 'win8', start: 37, duration: 5.521 },
                { name: 'creditAnimationSound', start: 26, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'introSound', start: 0, duration: 6.047 },
                { name: 'outroSound', start: 7, duration: 5.96 },
                { name: 'pressStartSound', start: 20, duration: 8.031 },
                { name: 'retriggerSound', start: 29, duration: 1.515 },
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
        'mk',
        'nl',
        'pt',
        'ro',
        'ru',
        'sv',
        'uk',
        'ka',
        'pt-BR',
        'tr',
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
        'cs',
        'it',
        'pt',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'pt-BR',
        'tr',
        'sk',
        'sl',
    ]
    this.freespinLanguages = [
        'en',
        'bg',
        'ru',
        'mk',
        'fr',
        'nl',
        'es',
        'ro',
        'cs',
        'it',
        'pt',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'tr',
        'sk',
        'pt-BR',
        'sl',
    ]

    this.hasResponsivePaytableLayout = true

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 287
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 287
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 10, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 284 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 2
        this.portraitGameNameY = 202
        this.landscapeGameNameY = 2
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -29,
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -14,
                y: 185,
            },
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
