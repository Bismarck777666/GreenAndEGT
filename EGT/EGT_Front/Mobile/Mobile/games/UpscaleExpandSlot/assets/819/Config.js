function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.reelCoordX = 178
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18
    this.portraitReelCoordX = 9
    this.portraitReelCoordY = 214

    this.freespinViewScale = 1.5
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitBackgroundY = -6

    this.helpParams = {
        introIds: ['1', '3', '8'],
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['94', '5', '7', '70', '8', '9', '10', '71', '72', '73', '11', '13', '14'],
        pressStartToBegin: true,
        useFreeSpinsHu: 'two',
        hasNumFreeSpins: true,
        useFS: true,
        orMoreRu: true,
        useToPlay: true,
        useWITH: 'with_a',
        orMoreSymbols: true,
        freeSpinSpecialSymbols: ['Special_Expanding_Symbol'],
        numFreeSpins: ['10'],
        hasScatters: true,
        fixedLines: false,
        numSymbols: 10,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
    }

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.hasFreespins = true
    this.androidSelectedElements = ['#PaytableContent .arrowImage']
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0xfefb51
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x123a4a
    this.linesSelectInactiveGlowColor = 0x00050c
    this.gameNumberTimeHelpColor = 0x503909
    this.labelsColor = 0xb8e2f1
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xb8e2f1

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xebf460
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xebf460
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xebf460
    this.toolTipDateSeparator = '/'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: -6 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#6891a0'
    this.gambleBackgroundBorderColor = 0xb8e2f1
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#6891a0'
    this.jackpotBackgroundBorderColor = '#b8e2f1'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:87720'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10 },
        { src: ['images/videos/01-0.json'], fps: 10 },
        { src: ['images/videos/02-0.json'], fps: 10 },
        { src: ['images/videos/03-0.json'], fps: 10 },
        { src: ['images/videos/04-0.json'], fps: 10 },
        { src: ['images/videos/05-0.json'], fps: 10 },
        { src: ['images/videos/06-0.json'], fps: 10 },
        { src: ['images/videos/07-0.json'], fps: 10 },
        { src: ['images/videos/08-0.json'], fps: 10 },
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
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 13, duration: 3.1 },
                { name: 'stopScatterSound1', start: 0, duration: 1.9 },
                { name: 'stopScatterSound2', start: 2, duration: 1.95 },
                { name: 'stopScatterSound3', start: 5, duration: 2 },
                { name: 'stopScatterSound4', start: 8, duration: 1.95 },
                { name: 'stopScatterSound5', start: 10, duration: 1.95 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 0, duration: 5.7 },
                { name: 'win6', start: 6, duration: 6.1 },
                { name: 'win7', start: 13, duration: 7.2 },
                { name: 'win8', start: 21, duration: 4.8 },
                { name: 'winScatterFs', start: 26, duration: 9.8 },
                { name: 'creditAnimationSound', start: 36, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro', start: 0, duration: 16 },
                { name: 'splashBlink', start: 27.04, duration: 1.2 },
                { name: 'splashRotating', start: 29, duration: 0.5 },
                { name: 'splashOutro', start: 17, duration: 9.5 },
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
        'cs',
        'de',
        'uk',
        'el',
        'da',
        'hr',
        'hu',
        'sv',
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
        'it',
        'de',
        'uk',
        'el',
        'hr',
        'hu',
        'da',
        'sv',
        'cs',
        'pt-BR',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelCoordY = 83
        this.portraitReelCoordY = 290
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 4, y: 284 }
        this.landscapeReelBorderPosition = { x: 169, y: 75 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.LIpositionXLeft = 90
        this.LIpositionYLeft = 325
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 201
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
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
