function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordX = 177
    this.reelCoordY = 81.5

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '6', '5'],
        fixedLines: true,
        hasScatters: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xf3c138
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0x3169f2
    this.linesSelectInactiveGlowColor = 0x3b3530
    this.gameNumberTimeHelpColor = 0xb3914b
    this.labelsColor = 0xe4bc6a
    this.paytableExitColor = 0x0e1d40
    this.bonusPopUpStrokeColor = 0xe4bc6a

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xe4bc6a
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe4bc6a
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xe4bc6a
    this.toolTipDateSeparator = '/'

    this.landscapeReelsBackgroundPosition = { x: -0.5, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 158 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.landscapeBackgroundX = 100

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.reelBackgroundPortraitTexture = 'reelsBackground_Portrait.png'

    this.hasSeparateGameNames = true
    this.portraitGameNameY = -3

    this.portraitGameNameBackgroundColor = '#251d2c'
    this.gambleBackgroundBorderColor = 0xc5a155
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#3f677b'
    this.jackpotBackgroundBorderColor = '#c5a155'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopScatterMap1', null, 'stopScatterMap3', null, 'stopScatterMap5'],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterBook1',
                'stopScatterBook2',
                'stopScatterBook3',
                'stopScatterBook4',
                'stopScatterBook5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:23981'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 15 },
        { src: ['images/videos/05-0.json'], fps: 15 },
        { src: ['images/videos/06-0.json'], fps: 15 },
        { src: ['images/videos/07-0.json'], fps: 15 },
        { src: ['images/videos/08-0.json'], fps: 15 },
        { src: ['images/videos/09-0.json'], fps: 15 },
        { src: ['images/videos/10-0.json'], fps: 15 },
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 15, scale: 1 }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: 0xdf3d3d },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: 0xc90404 },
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
                { name: 'stopWildSound', start: 21, duration: 1.26 },
                { name: 'stopScatterBook1', start: 0, duration: 1.37 },
                { name: 'stopScatterBook2', start: 3, duration: 1.5 },
                { name: 'stopScatterBook3', start: 6, duration: 1.4 },
                { name: 'stopScatterBook4', start: 8, duration: 1.5 },
                { name: 'stopScatterBook5', start: 11, duration: 1.42 },
                { name: 'stopScatterMap1', start: 14, duration: 1 },
                { name: 'stopScatterMap3', start: 16, duration: 1.13 },
                { name: 'stopScatterMap5', start: 18, duration: 1.01 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win4', start: 0, duration: 3.217 },
                { name: 'win5', start: 4, duration: 3.3 },
                { name: 'win6', start: 8, duration: 5.365 },
                { name: 'win7', start: 14, duration: 5.19 },
                { name: 'win8', start: 20, duration: 3.92 },
                { name: 'win9', start: 30, duration: 4.775 },
                { name: 'win10', start: 25, duration: 4.57 },
                { name: 'creditAnimationSound', start: 36, duration: 10.0 },
                { name: 'expandSound', start: 47, duration: 1.7 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            selectSpriteImagePositionY: 140,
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
        'sk',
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
        'sk',
    ]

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
        this.portraitReelsBackgroundPosition = { x: -2, y: 284 }
        this.portraitReelBorderPosition = { x: 4, y: 285 }
        this.landscapeReelBorderPosition = { x: 164, y: 71 }
        this.landscapeReelsBackgroundPosition = { x: 155, y: 65 }
        this.reelCoordX = 170
        this.reelCoordY = 76
        this.mobileLandscapeGameNameY = 11
        this.portraitGameNameY = 217
        this.landscapeGameNameY = 11
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
            portraitOffsetY: 180,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 288, y: 50 },
                winMoneyBounds: { width: 231, height: 72 }, // sets max cap reached label bounds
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
