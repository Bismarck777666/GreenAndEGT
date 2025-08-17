function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.portraitReelCoordY = 213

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

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.numImages = 8
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.bonusPopUpStrokeColor = 0xff000e

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xff000e
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xff000e
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xff000e

    this.portraitBackgroundY = -10
    this.portraitReelsBackgroundPosition = { x: 0, y: -7 }
    this.portraitReelBorderPosition = { x: 0, y: -7 }

    this.portraitGameNameBackgroundColor = '#e4ae3b'
    this.gambleBackgroundBorderColor = 0xff000e
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#ce431b'
    this.jackpotBackgroundBorderColor = '#ff000e'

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

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 15 },
        { src: ['images/videos/01-0.json'], fps: 15 },
        { src: ['images/videos/02-0.json'], fps: 15 },
        { src: ['images/videos/03-0.json'], fps: 15 },
        { src: ['images/videos/04-0.json'], fps: 15 },
        { src: ['images/videos/05-0.json'], fps: 15 },
        { src: ['images/videos/06-0.json'], fps: 15 },
        { src: ['images/videos/07-0.json'], fps: 15 },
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
            selectSpriteImagePositionY: 150,
            reelSpriteWithPaddingHeight: 83.5,
        },
    }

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
    this.paytableLanguages = ['en', 'bg', 'ru', 'mk', 'fr', 'nl', 'es', 'ro']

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
        this.portraitReelsBackgroundPosition = { x: 12, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 284 }
        this.landscapeReelBorderPosition = { x: 171, y: 75 }
        this.landscapeReelsBackgroundPosition = { x: 175, y: 80 }
        this.mobileLandscapeGameNameY = 3
        this.portraitGameNameY = 205
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -118, portraitOffsetY: 228 }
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

        this.externalUIComponentsToHideDuringFSAnimation = {
            landscape: {
                jpBoxes: false,
                infoline: false,
                buttons: false,
                playerInfo: false,
            },
            portrait: {
                jpBoxes: false,
                infoline: false,
                buttons: false,
                playerInfo: false,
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
