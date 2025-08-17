function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.numImages = 8
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 6
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true
    this.hasFreespins = false
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.winCellsOffset = { width: -1, height: -1 }

    this.linesConfig = {
        portraitOffsetY: 161,
    }

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.hasLinesIndicatorForBothSides = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.linesSelectActiveColor = 0xffca41
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0x0031c5
    this.linesSelectInactiveGlowColor = 0xb88f01
    this.gameNumberTimeHelpColor = 0xffc20d
    this.labelsColor = 0xb48e1c
    this.paytableExitColor = 0x230605
    this.bonusPopUpStrokeColor = 0xad8516

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xb79318
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xb79318
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xb79318
    this.toolTipDateSeparator = '/'

    // this.landscapeReelsBackgroundPosition = { x: 81, y: 76.5 }
    // this.portraitReelsBackgroundPosition = { x: 1.5, y: 210 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#2c0706'
    this.gambleBackgroundBorderColor = 0xad8516
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#973416'
    this.jackpotBackgroundBorderColor = '#ad8516'

    this.scatterConfig = [
        {
            index: 7,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
            ],
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/01-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/02-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/03-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/04-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/05-0.json'], fps: 15, loopIndex: 14 },
        null,
        { src: ['images/videos/07-0.json'], fps: 15 },
    ]

    this.wildVideos = [
        null,
        { src: ['images/videos/wildVideo_01-0.json'], fps: 15 },
        { src: ['images/videos/wildVideo_02-0.json'], fps: 15 },
        { src: ['images/videos/wildVideo_03-0.json', 'images/videos/wildVideo_03-1.json'], fps: 15 },
    ]

    this.expandVideos = [
        null,
        { src: ['images/videos/expandVideo_01-0.json'], fps: 15, shouldClearCells: false },
        { src: ['images/videos/expandVideo_02-0.json'], fps: 15, shouldClearCells: false },
        { src: ['images/videos/expandVideo_03-0.json'], fps: 15, shouldClearCells: false },
    ]

    this.stopVideos = [null, null, null, null, null, null, null, { src: ['images/videos/stopVideo_07.json'], fps: 30 }]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        {
            coords: [186, 384, 1252.5, 384],
            color: '0xfff221',
        },
        {
            coords: [186, 186, 1252.5, 186],
            color: '0xf9af0c',
        },
        {
            coords: [186, 591, 1252.5, 591],
            color: '0x17e614',
        },
        {
            coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5],
            color: '0xdf3d3d',
        },
        {
            coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5],
            color: '0xc90404',
        },
        {
            coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5],
            color: '0x60bad',
        },
        {
            coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177],
            color: '0x1189ba',
        },
        {
            coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5],
            color: '0xc86b07',
        },
        {
            coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366],
            color: '0x3bb108',
        },
        {
            coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5],
            color: '0x4a82f3',
        },
        {
            coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1138.5, 570, 1252.5, 570],
            color: '0xce0089',
        },
        {
            coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411],
            color: '0xce52a1',
        },
        {
            coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357],
            color: '0xaf2dc5',
        },
        {
            coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201],
            color: '0x3a9e26',
        },
        {
            coords: [186, 612, 247.5, 612, 489, 375, 720, 591, 951, 378, 1191, 612, 1252.5, 612],
            color: '0x227ab3',
        },
        {
            coords: [186, 394.5, 516, 394.5, 720, 583.5, 925.5, 394.5, 1252.5, 394.5],
            color: '0x6e0cb3',
        },
        {
            coords: [186, 373.5, 493.5, 373.5, 720, 160.5, 937.5, 373.5, 1252.5, 373.5],
            color: '0xce00ba',
        },
        {
            coords: [186, 211.5, 280.5, 211.5, 484.5, 594, 720, 169.5, 966, 591, 1155, 211.5, 1252.5, 211.5],
            color: '0xcba303',
        },
        {
            coords: [186, 561, 285, 561, 499.5, 175.5, 720, 592.5, 943.5, 175.5, 1152, 561, 1252.5, 561],
            color: '0xbc3500',
        },
        {
            coords: [186, 348, 280.5, 348, 501, 169.5, 720, 582, 943.5, 171, 1143, 348, 1252.5, 348],
            color: '0xa2a2a2',
        },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine2' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopWildSound', start: 1, duration: 0.76 },
                { name: 'stopScatterSound', start: 0, duration: 0.38 },
                { name: 'expandSound', start: 2, duration: 1.28 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.55 },
                { name: 'win1', start: 6, duration: 1.35 },
                { name: 'win2', start: 4, duration: 1.65 },
                { name: 'win3', start: 8, duration: 1.7 },
                { name: 'win4', start: 15, duration: 1.72 },
                { name: 'win5', start: 2, duration: 1.35 },
                { name: 'win6', start: 17, duration: 1.5 },
                { name: 'win7', start: 10, duration: 4.1 },
                { name: 'creditAnimationSound', start: 19, duration: 10.0 },
            ],
        },
    ]

    this.helpLanguages = [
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
    ]
    this.paytableLanguages = [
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
    ]
    this.hasResponsivePaytableLayout = true

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitBackground = 'background_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'

        this.hasSeparateGameNames = true

        this.portraitReelCoordX = 9 // default
        this.portraitReelCoordY = 288
        this.portraitGameNameY = 216
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }

        this.reelCoordX = 177 // default
        this.reelCoordY = 82
        this.landscapeGameNameY = 12
        this.mobileLandscapeGameNameY = 12
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }

        this.hasLinesIndicatorForBothSides = false
        this.LIpositionXLeft = 86
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1354
        this.LIpositionYRight = 325

        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -117, portraitOffsetY: 230 }

        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 183,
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
                portrait: { x: 48, y: 870 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
