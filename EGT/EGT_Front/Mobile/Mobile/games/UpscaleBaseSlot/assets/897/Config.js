function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordX = 177
    this.reelCoordY = 81

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.portraitReelCoordX = 7.5
    this.portraitReelCoordY = 219
    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 8,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 8
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 6
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 20
    this.doesGameSupportResourcesByResolution = true

    this.linesSelectActiveColor = 0xfefeff
    this.linesSelectInactiveColor = 0xfffffe
    this.linesSelectActiveGlowColor = 0x263afe
    this.linesSelectInactiveGlowColor = 0xe7be17
    this.gameNumberTimeHelpColor = 0xffce62
    this.labelsColor = 0xffce62
    this.paytableExitColor = 0x57381a
    this.bonusPopUpStrokeColor = 0xf6c45d

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xffce62
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xffce62
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xffce62
    this.toolTipDateSeparator = '/'

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.freespinViewScale = 1.5

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#840105'
    this.gambleBackgroundBorderColor = 0xf6c45d
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#63090b'
    this.jackpotBackgroundBorderColor = '#f6c45d'

    this.scatterConfig = [
        {
            index: 7,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:322581'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/01-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/02-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/03-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/04-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/05-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/06-0.json'], fps: 20, loopIndex: 0 },
        { src: ['images/videos/07-0.json'], fps: 20, loopIndex: 0 },
    ]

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

    this.linesConfig = {
        portraitOffsetY: 160,
    }

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine2' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine4' },
        { card: 7, name: 'fullLine3' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound1', start: 0, duration: 1 },
                { name: 'stopScatterSound2', start: 2, duration: 1 },
                { name: 'stopScatterSound3', start: 4, duration: 1 },
                { name: 'stopScatterSound4', start: 6, duration: 1 },
                { name: 'stopScatterSound5', start: 8, duration: 1.1 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2 },
                { name: 'win1', start: 5, duration: 1.9 },
                { name: 'win2', start: 3, duration: 1.6 },
                { name: 'win3', start: 8, duration: 2.65 },
                { name: 'win4', start: 11, duration: 2.6 },
                { name: 'win5', start: 14, duration: 1.9 },
                { name: 'win6', start: 17, duration: 2.9 },
                { name: 'win7', start: 20, duration: 4.7 },
                { name: 'creditAnimationSound', start: 26, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            selectSpriteImagePositionY: 147,
            reelSpriteWithPaddingHeight: 83.5,
        },
    }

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
        'it',
        'ru',
        'de',
        'el',
        'fr',
        'hu',
        'uk',
        'hr',
        'mk',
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
        'da',
        'hu',
        'sv',
        'cs',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'pt-BR',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitBackground = 'portraitBackground.png'

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 286 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 200
        this.landscapeGameNameY = 0
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -11,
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
