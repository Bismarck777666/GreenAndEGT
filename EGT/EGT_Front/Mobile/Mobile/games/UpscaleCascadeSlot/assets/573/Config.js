function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.helpParams = {
        rulesIds: ['1', '10', '21', '22', '23', '13', '17', '6', '5'],
        hasSubstitute: true,
        freeSpinIds: [],
        introIds: ['1', '4', '5', '8', '9'],
        cascadeGame: 'definedCascades',
        specialSymbolsCase: 'oneIs',
        lineGame: false,
        rwpBet: [20],
        exceptScatters: true,
        numCascades: 12,
        numCascades: 12,
        numFreeSpins: [],
        hasScatters: true,
        fixedLines: false,
        numSymbols: 10,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8

    this.fullScreenWinSymbol = 7

    this.linesCount = [1, 1, 1, 1, 243]
    this.comboColors = [0x000000, 0x0000ff, 0x0a0ebe, 0xd40160, 0xff0000]
    this.waysCells = [[], [], [], [], []]
    this.fixedLinesCount = true
    this.lineGame = false

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0xf5d20e
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0xd41a13
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0xffeb86
    this.labelsColor = 0xf1b250
    this.paytableExitColor = 0x000000
    this.bonusPopUpStrokeColor = 0xff9000

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xf1b250
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xf1b250
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xf1b250
    this.toolTipDateSeparator = '/'

    this.mobileLandscapeGameNameScale = 0.88

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.hasLinesIndicatorForBothSides = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -480
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1920
    this.LIpositionYRight = 0

    this.portraitGameNameBackgroundColor = '#198567'
    this.gambleBackgroundBorderColor = 0xf1b250
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#197813'
    this.jackpotBackgroundBorderColor = '#f1b250'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', 'stop_scatter_4', 'stop_scatter_5'],
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10 },
        { src: ['images/videos/01-0.json'], fps: 10 },
        { src: ['images/videos/02-0.json'], fps: 10 },
        { src: ['images/videos/03-0.json'], fps: 10 },
        { src: ['images/videos/04-0.json'], fps: 10 },
        { src: ['images/videos/05-0.json'], fps: 10 },
        { src: ['images/videos/06-0.json'], fps: 10 },
        { src: ['images/videos/07-0.json'], fps: 10 },
        { src: ['images/videos/08-0.json'], fps: 12 },
        { src: ['images/videos/09-0.json'], fps: 12 },
    ]

    this.hideVideoConfig = { src: ['images/videos/disappear_.json'], fps: 20 }

    this.reelImages = ['reelImages.json']

    this.linesCoords = []

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine3' },
        { card: 8, name: 'fullLine4' },
        { card: 9, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stop_scatter_1', start: 0, duration: 0.852 },
                { name: 'stop_scatter_2', start: 1, duration: 0.79 },
                { name: 'stop_scatter_3', start: 2, duration: 0.797 },
                { name: 'stop_scatter_4', start: 3, duration: 0.771 },
                { name: 'stop_scatter_5', start: 4, duration: 0.782 },
                { name: 'disappearSound', start: 5, duration: 2.245 },
                { name: 'reelAccelerateSound', start: 8, duration: 2.072 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 3.914 },
                { name: 'win1', start: 5, duration: 2.468 },
                { name: 'win2', start: 9, duration: 3.756 },
                { name: 'win3', start: 13, duration: 4.112 },
                { name: 'win4', start: 18, duration: 4.271 },
                { name: 'win5', start: 23, duration: 4.677 },
                { name: 'win6', start: 28, duration: 3.224 },
                { name: 'win7', start: 32, duration: 4.353 },
                { name: 'win8', start: 37, duration: 5.919 },
                { name: 'win9', start: 43, duration: 5.932 },
                { name: 'creditAnimationSound', start: 49, duration: 10.0 },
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
        'tr',
        'pt-BR',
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
    ]

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod

    this.portraitBackground = 'portraitBackground.png'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 7 }
    this.landscapeReelBorderPosition = { x: 0, y: 7 }

    this.portraitReelsBackgroundPosition = { x: 0, y: -2 }
    this.portraitReelBorderPosition = { x: 0, y: -2 }

    this.mobileLandscapeGameNameY = 7.5

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 303
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 303
        this.hasSeparateGameNames = true
        this.portraitBackground = 'background_Portrait.png'
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 9
        this.landscapeGameNameY = 9
        this.portraitGameNameY = 181
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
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

window['egtGlobal'].Config = Config
