function Config() {
    this.reelWidth = 132 * 1.5
    this.reelHeight = 396 * 1.5
    this.reelSpacing = 16 * 1.5
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 96 * 1.5
    this.portraitReelSpacing = 12 * 1.5

    this.reelCoordY = 81
    this.portraitReelCoordY = 220 - 7

    this.helpParams = {
        rulesIds: ['1', '2', '6', '5'],
        introIds: ['1', '4', '8'],
        allWinsSentence: 'exceptScatters',
        hasScatters: true,
        fixedLines: true,
        numSymbols: 8,
        numSpecialSymbols: 1,
        specialSymbols: ['Scatter'],
    }

    this.numImages = 8
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0xfe9c3c
    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xd16d00

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xfe9c3c
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xfe9c3c
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xfe9c3c
    this.toolTipDateSeparator = '/'

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    // this.landscapeReelsBackgroundPosition = { x: 0, y: 0 };
    this.portraitReelsBackgroundPosition = { x: 0, y: -7 }
    this.portraitReelBorderPosition = { x: 0, y: -7 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameBackgroundColor = '#56000b'
    this.gambleBackgroundBorderColor = 0xd16d00
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#a3141d'
    this.jackpotBackgroundBorderColor = '#d16d00'

    this.scatterConfig = [
        {
            index: 6,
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

    this.chanceOfMaxWinProbability = '1:54946'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/01-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/02-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/03-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/04-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/05-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/06-0.json'], fps: 14, loopIndex: 37 },
        { src: ['images/videos/07-0.json'], fps: 14, loopIndex: 37 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
        { coords: [186, 184.5, 274.5, 184.5, 720, 672, 1162.5, 184.5, 1252.5, 184.5], color: 0xdf3d3d },
        { coords: [186, 612, 274.5, 612, 720, 118.5, 1162.5, 612, 1252.5, 612], color: 0xc90404 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine2' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine3' },
        { card: 5, name: 'fullLine3' },
        { card: 7, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound', start: 0, duration: 0.36 },
                { name: 'reelAccelerateSound', start: 1, duration: 2.04 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.56 },
                { name: 'win1', start: 6, duration: 1.36 },
                { name: 'win2', start: 4, duration: 1.67 },
                { name: 'win3', start: 8, duration: 1.88 },
                { name: 'win4', start: 10, duration: 1.7 },
                { name: 'win5', start: 2, duration: 1.335 },
                { name: 'win6', start: 16, duration: 4.04 },
                { name: 'win7', start: 12, duration: 3.29 },
                { name: 'creditAnimationSound', start: 21, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            selectSpriteImagePositionY: 140,
            reelSpriteWithPaddingHeight: 84.5,
            reelsSpritesPaddingTop: 240,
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
        'sl',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 286
        this.reelCoordX = 170
        this.reelCoordY = 78
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 0, y: 274 }
        this.portraitReelBorderPosition = { x: 0, y: 276 }
        this.landscapeReelBorderPosition = { x: 155, y: 65 }
        this.landscapeReelsBackgroundPosition = { x: 150, y: 65 }

        this.mobileLandscapeGameNameY = 11
        this.portraitGameNameY = 209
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
