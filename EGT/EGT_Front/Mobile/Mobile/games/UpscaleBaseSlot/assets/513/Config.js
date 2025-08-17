function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.reelCoordX = 177
    this.reelCoordY = 81

    this.portraitReelCoordY = 215

    this.helpParams = {
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        useMultiplier: 'multipliedBy',
        orMoreSymbols: true,
        useToPlay: true,
        useFreeSpinsHu: 'one',
        useFS: true,
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        hasNumFreeSpins: true,
        numFreeSpins: ['25'],
        freeSpinsMultiplier: 2,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
        hasMultiplier: true,
    }

    this.linesConfig = { offsetY: 0, portraitOffsetY: 157 }

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 3, 5, 7, 10]
    this.hasFreespins = true
    this.freespinViewScale = 1.5
    this.androidSelectedElements = ['#PaytableContent .arrowImage']
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 15

    this.linesSelectActiveColor = 0xfefeff
    this.linesSelectInactiveColor = 0xc1e1fd
    this.linesSelectActiveGlowColor = 0x2d60f1
    this.linesSelectInactiveGlowColor = 0x0143a9
    this.bonusPopUpStrokeColor = 0x9accff

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x4b83e2
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x4b83e2
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0x4b83e2

    this.portraitReelsBackgroundPosition = { x: 0, y: -2 }
    this.portraitReelBorderPosition = { x: 0, y: -2 }
    this.portraitBackgroundY = -2

    this.portraitGameNameBackgroundColor = '#1978b3'
    this.gambleBackgroundBorderColor = 0x9accff
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#11328f'
    this.jackpotBackgroundBorderColor = '#9accff'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 14,
            freespinSound: 'winScatterFs',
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
        { src: ['images/videos/00-0.json'], fps: 12 },
        { src: ['images/videos/01-0.json'], fps: 12 },
        { src: ['images/videos/02-0.json'], fps: 12 },
        { src: ['images/videos/03-0.json'], fps: 12 },
        { src: ['images/videos/04-0.json'], fps: 12 },
        { src: ['images/videos/05-0.json'], fps: 12 },
        { src: ['images/videos/06-0.json'], fps: 12 },
        { src: ['images/videos/07-0.json'], fps: 12 },
        { src: ['images/videos/08-0.json'], fps: 10 },
        { src: ['images/videos/09-0.json'], fps: 12 },
        { src: ['images/videos/10-0.json'], fps: 10 },
        { src: ['images/videos/11-0.json'], fps: 12 },
        { src: ['images/videos/12-0.json'], fps: 12 },
        { src: ['images/videos/13-0.json'], fps: 12 },
        { src: ['images/videos/14-0.json'], fps: 12 },
    ]

    this.reelImages = ['reelImages.json']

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

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 1, duration: 2.05 },
                { name: 'stopScatterSound', start: 0, duration: 0.38 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 0, duration: 6.15 },
                { name: 'win7', start: 7, duration: 4 },
                { name: 'win8', start: 16, duration: 7.45 },
                { name: 'win9', start: 30, duration: 5.25 },
                { name: 'win10', start: 24, duration: 5.8 },
                { name: 'win11', start: 36, duration: 1.526 },
                { name: 'win12', start: 38, duration: 4.9 },
                { name: 'winScatterFs', start: 43, duration: 9.6 },
                { name: 'creditAnimationSound', start: 53, duration: 10 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'introSound', start: 9, duration: 10.1 },
                { name: 'outroSound', start: 20, duration: 9.9 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelsSpritesPaddingTop: 235,
            selectSpriteImagePositionY: 142,
            reelSpriteWithPaddingHeight: 87,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'ru',
        'el',
        'de',
        'uk',
        'it',
        'da',
        'sv',
        'cs',
        'hr',
        'fr',
        'nl',
        'hu',
        'mk',
        'ka',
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
        'hr',
        'it',
        'el',
        'uk',
        'da',
        'hu',
        'cs',
        'sv',
        'ka',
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
        'el',
        'uk',
        'it',
        'de',
        'hr',
        'da',
        'hu',
        'cs',
        'sv',
        'ka',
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
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 8
        this.portraitGameNameY = 198
        this.landscapeGameNameY = 8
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -14,
                y: 186,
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
