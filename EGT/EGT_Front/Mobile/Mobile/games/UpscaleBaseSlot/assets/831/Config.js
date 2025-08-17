function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.portraitReelCoordY = 219

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '6', '5'],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 3,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = true
    this.iOSSelectedElements = [
        '#PaytableContent .paytableLine',
        '#PaytableContent .textLine.lineContent',
        '#PaytableContent .paytableLine.firstLine.seven',
    ]

    this.coinAnimationCoef = 25
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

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

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelBorderPosition = { x: 0, y: 0 }
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 0

    this.hasSeparateGameNames = true
    this.portraitGameNameBackgroundColor = '#500100'
    this.gambleBackgroundBorderColor = 0xc1b916
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#7a1700'
    this.jackpotBackgroundBorderColor = '#c1b916'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopStar1', null, 'stopStar2', null, 'stopStar3'],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopDollar1', 'stopDollar2', 'stopDollar3', 'stopDollar4', 'stopDollar5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:18051'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/01-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/02-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/03-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/04-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/05-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/06-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/07-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/08-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/09-0.json'], fps: 8, loopIndex: 30 },
        { src: ['images/videos/10-0.json'], fps: 8, loopIndex: 30 },
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 14 }

    this.reelImages = ['reelImages.json']

    this.winCellsOffset = { width: -1, height: -1 }
    this.linesConfig = { portraitOffsetY: 158 }

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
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
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine4' },
        { card: 8, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopWildSound', start: 0, duration: 0.6 },
                { name: 'stopDollar1', start: 2, duration: 0.7 },
                { name: 'stopDollar2', start: 4, duration: 0.75 },
                { name: 'stopDollar3', start: 6, duration: 0.8 },
                { name: 'stopDollar4', start: 8, duration: 0.7 },
                { name: 'stopDollar5', start: 10, duration: 0.75 },
                { name: 'stopStar1', start: 12, duration: 1.5 },
                { name: 'stopStar2', start: 14, duration: 1.55 },
                { name: 'stopStar3', start: 16, duration: 1.35 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 3, duration: 2.3 },
                { name: 'win1', start: 16, duration: 1.4 },
                { name: 'win2', start: 18, duration: 1.4 },
                { name: 'win3', start: 20, duration: 2 },
                { name: 'win4', start: 0, duration: 2.3 },
                { name: 'win5', start: 13, duration: 2.2 },
                { name: 'win6', start: 33, duration: 3 },
                { name: 'win7', start: 37, duration: 2.7 },
                { name: 'win9', start: 28, duration: 4.4 },
                { name: 'win10', start: 11, duration: 1.7 },
                { name: 'creditAnimationSound', start: 41, duration: 10.0 },
                { name: 'expandSound', start: 6, duration: 4.4 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            selectSpriteImagePositionY: 142,
            reelSpriteWithPaddingHeight: 83,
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
        'pt-BR',
        'tr',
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
        'pt-BR',
        'fi',
        'tr',
        'sk',
        'ko',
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
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 173, y: 78 }
        this.mobileLandscapeGameNameY = 14
        this.portraitGameNameY = 218
        this.landscapeGameNameY = 14
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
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
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
