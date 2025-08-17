function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.reelCoordY = 82

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.freespinViewScale = 1.5
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.shouldUseMobileResolutionOnDesktop = true
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.linesSelectActiveColor = 0xfefb51
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x023954
    this.linesSelectInactiveGlowColor = 0x00050c
    this.gameNumberTimeHelpColor = 0xc38703
    this.labelsColor = 0xad7601
    this.paytableExitColor = 0x533401
    this.bonusPopUpStrokeColor = 0xbf8302

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xbe8201
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xbe8201
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xbe8201
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#83bbec'
    this.gambleBackgroundBorderColor = 0xd79a1f
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#6e8a00 '
    this.jackpotBackgroundBorderColor = '#d79a1f'

    this.wildsOnHoldedReels = true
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

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 20 },
        { src: ['images/videos/06-0.json'], fps: 20 },
        { src: ['images/videos/07-0.json'], fps: 20 },
        { src: ['images/videos/08-0.json'], fps: 20 },
        { src: ['images/videos/09-0.json'], fps: 14 },
    ]

    this.freespinsAnimation = {
        portrait: {
            scale: 0.585,
            x: -11,
            y: 142,
        },
    }

    this.linesConfig = { portraitOffsetY: 160 }

    this.reelImages = ['reelImages.json', 'reelImages-2.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 576], color: 0x17e614 },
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
                { name: 'reelAccelerateSound', start: 11, duration: 2.1 },
                { name: 'stopScatterSound1', start: 1, duration: 1.6 },
                { name: 'stopScatterSound2', start: 3, duration: 1.4 },
                { name: 'stopScatterSound3', start: 5, duration: 1.6 },
                { name: 'stopScatterSound4', start: 7, duration: 1.6 },
                { name: 'stopScatterSound5', start: 9, duration: 1.7 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 4, duration: 3.7 },
                { name: 'win6', start: 0, duration: 3.6 },
                { name: 'win7', start: 8, duration: 4.2 },
                { name: 'win8', start: 13, duration: 3.9 },
                { name: 'winScatterFs', start: 17, duration: 5 },
                { name: 'creditAnimationSound', start: 23, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro0', start: 3, duration: 12.55 },
                { name: 'splashIntro1', start: 16, duration: 12 },
                { name: 'splashBlink', start: 0, duration: 1.55 },
                { name: 'splashMagic', start: 2, duration: 0.9 },
                { name: 'bonusExpanding', start: 51, duration: 0.03 },
                { name: 'splashOutro', start: 29, duration: 10 },
                { name: 'splashRustling', start: 51, duration: 2.154 },
                { name: 'freeSpinsBackgroundSound', start: 40, duration: 10.5 },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'ru',
        'de',
        'el',
        'uk',
        'it',
        'da',
        'sv',
        'cs',
        'fr',
        'nl',
        'hu',
        'mk',
        'hr',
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
        'de',
        'it',
        'el',
        'uk',
        'hr',
        'da',
        'hu',
        'sv',
        'cs',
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
        'de',
        'it',
        'el',
        'uk',
        'hr',
        'da',
        'hu',
        'sv',
        'cs',
        'ka',
        'pt-BR',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelCoordY = 83
        this.portraitReelCoordY = 290
        this.portraitReelsBackgroundPosition = { x: 8, y: 292 }
        this.portraitReelBorderPosition = { x: 4, y: 286 }
        this.landscapeReelBorderPosition = { x: 170, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.LIpositionXLeft = 90
        this.LIpositionYLeft = 325
        this.mobileLandscapeGameNameY = 12
        this.portraitGameNameY = 218
        this.landscapeGameNameY = 12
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
