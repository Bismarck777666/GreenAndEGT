function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18
    this.freespinViewScale = 1.5

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameScale = 1

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.helpParams = {
        introIds: ['1', '3', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['94', '5', '7', '70', '8', '9', '10', '71', '72', '73', '11', '74', '13', '14'],
        hasNumFreeSpins: true,
        useToPlay: true,
        orMoreSymbols: true,
        useWith: true,
        useFreeSpinsHu: 'two',
        useFS: true,
        orMoreRu: true,
        pressStartToBegin: false,
        useWITH: 'with_a',
        freeSpinSpecialSymbols: ['Special_Expanding_Symbol'],
        numFreeSpins: ['12'],
        hasScatters: true,
        fixedLines: false,
        numSymbols: 10,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
    }

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.coinAnimationCoef = 20
    this.doesGameSupportResourcesByResolution = false

    this.linesSelectActiveColor = 0xdc0100
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0xfff000
    this.linesSelectInactiveGlowColor = 0x13311a
    this.gameNumberTimeHelpColor = 0xfff63f
    this.labelsColor = 0xe7d271
    this.paytableExitColor = 0x240e00
    this.bonusPopUpStrokeColor = 0xfabb31

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xfabb31
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xfabb31
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xfabb31
    this.toolTipDateSeparator = '/'

    this.reelCoordY = 81
    this.portraitReelCoordY = 219

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#c58438'
    this.gambleBackgroundBorderColor = 0xfabb31
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#bb683d'
    this.jackpotBackgroundBorderColor = '#fabb31'

    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 160 }

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound_1',
                'stopScatterSound_2',
                'stopScatterSound_3',
                'stopScatterSound_4',
                'stopScatterSound_5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:76336'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10 },
        { src: ['images/videos/01-0.json'], fps: 10 },
        { src: ['images/videos/02-0.json'], fps: 10 },
        { src: ['images/videos/03-0.json'], fps: 10 },
        { src: ['images/videos/04-0.json'], fps: 10 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json', 'images/videos/05-2.json'], fps: 10 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json', 'images/videos/06-2.json'], fps: 10 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json', 'images/videos/07-2.json'], fps: 10 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 10 },
        { src: ['images/videos/09-0.json'], fps: 10 },
    ]

    this.reelImages = ['reelImages.json', 'reelImages-1.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 582, 1252.5, 582], color: 0x17e614 },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: 0xdf3d3d },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: 0xc90404 },
        { coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5], color: 0x60bad },
        { coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177], color: 0x1189ba },
        { coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5], color: 0xc86b07 },
        { coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366], color: 0x3bb108 },
        { coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5], color: 0x4a82f3 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine1' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine2' },
        { card: 7, name: 'fullLine3' },
        { card: 8, name: 'fullLine4' },
        { card: 9, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 10, duration: 3.1 },
                { name: 'stopScatterSound_1', start: 0, duration: 1.4 },
                { name: 'stopScatterSound_2', start: 2, duration: 1.4 },
                { name: 'stopScatterSound_3', start: 4, duration: 1.4 },
                { name: 'stopScatterSound_4', start: 6, duration: 1.4 },
                { name: 'stopScatterSound_5', start: 8, duration: 1.4 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 4, duration: 3.2 },
                { name: 'win6', start: 0, duration: 3.2 },
                { name: 'win7', start: 8, duration: 4 },
                { name: 'win8', start: 13, duration: 4.5 },
                { name: 'win9', start: 18, duration: 1.6 },
                { name: 'winScatterFs', start: 20, duration: 7.6 },
                { name: 'creditAnimationSound', start: 28, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro', start: 0, duration: 11.06 },
                { name: 'splashMonetSound', start: 12, duration: 1.56 },
                { name: 'splashMonetRotating', start: 14, duration: 0.68 },
                { name: 'splashCurtain', start: 15, duration: 1.04 },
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
        'cs',
        'ru',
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
        'hr',
        'it',
        'cs',
        'de',
        'el',
        'hu',
        'uk',
        'da',
        'sv',
        'ka',
        'pt-BR',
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
        'pt',
        'hr',
        'it',
        'cs',
        'de',
        'el',
        'hu',
        'uk',
        'da',
        'sv',
        'ka',
        'pt-BR',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelCoordY = 83
        this.portraitReelCoordY = 290
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.LIpositionXLeft = 90
        this.LIpositionYLeft = 325
        this.mobileLandscapeGameNameY = 8
        this.landscapeGameNameY = 8
        this.portraitGameNameY = 197
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.flipLIOnLeftHandMode = false
        this.hasSeparateGameNames = true
        this.freespinsAnimation = {
            portrait: {
                y: 189,
            },
        }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 180,
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
        this.externalUIComponentsToHideDuringFSAnimation = {
            portrait: {
                jpBoxes: true,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
        }
        this.linesConfig = { portraitOffsetY: 228 }
    }
}

window['egtGlobal'].Config = Config
