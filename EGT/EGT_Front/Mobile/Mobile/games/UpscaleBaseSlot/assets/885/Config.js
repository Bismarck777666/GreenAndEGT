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

    this.portraitReelCoordY = 210

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        exceptScatters: true,
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        useWith: true,
        orMoreSymbols: true,
        useFS: true,
        pressStartToBegin: false,
        hasMultiplier: true,
        hasNumFreeSpins: true,
        hasFreeGames: false,
        hasFreeRespins: false,
        useMultiplier: 'multipliedBy',
        useFreeSpinsHu: 'one',
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
    }

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 3, 5, 7, 10]
    this.hasFreespins = true
    this.restoreReels = false
    this.freespinViewScale = 1.5
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xf9a600
    this.linesSelectInactiveColor = 0xb4adad
    this.linesSelectActiveGlowColor = 0x000000
    this.linesSelectInactiveGlowColor = 0x282128
    this.bonusPopUpStrokeColor = 0xa19028

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x928224
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x928224
    this.toolTipDateTextColor = 0x928224
    this.toolTipNumberOfWinnersTextColor = 0x928224

    this.portraitReelsBackgroundPosition = { x: 0, y: -7 }
    this.portraitReelBorderPosition = { x: 0, y: -7 }

    this.portraitGameNameY = 132
    this.portraitGameNameBackgroundColor = '#36190a'
    this.gambleBackgroundBorderColor = 0xa29129
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#894005'
    this.jackpotBackgroundBorderColor = '#a29129'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 13,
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
        { src: ['images/videos/10-0.json'], fps: 10 },
        { src: ['images/videos/11-0.json'], fps: 10 },
        { src: ['images/videos/12-0.json'], fps: 10 },
        { src: ['images/videos/13-0.json'], fps: 10 },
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

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine3' },
        { card: 8, name: 'fullLine3' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
        { card: 11, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 1, duration: 2.05 },
                { name: 'stopScatterSound', start: 0, duration: 0.4 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 3, duration: 1.8 },
                { name: 'win7', start: 5, duration: 4.4 },
                { name: 'win8', start: 0, duration: 2.3 },
                { name: 'win9', start: 13, duration: 3.1 },
                { name: 'win10', start: 10, duration: 2.2 },
                { name: 'win11', start: 17, duration: 2.35 },
                { name: 'win12', start: 20, duration: 1.25 },
                { name: 'winScatterFs', start: 22, duration: 6.3 },
                { name: 'creditAnimationSound', start: 29, duration: 10.0 },
            ],
        },
    ]
    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'retriggerSound', start: 9, duration: 7 },
                { name: 'outroSound', start: 17, duration: 6.4 },
                { name: 'freeSpinsBackgroundSound', start: 25, duration: 22.8 },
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
        'el',
        'uk',
        'de',
        'hr',
        'da',
        'it',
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
        'de',
        'hr',
        'it',
        'da',
        'hu',
        'cs',
        'sv',
        'ka',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    // this.portraitBackground = 'portraitBackground.png'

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
        this.portraitReelBorderPosition = { x: 2, y: 284 }
        this.landscapeReelBorderPosition = { x: 166, y: 74 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 14
        this.portraitGameNameY = 215
        this.landscapeGameNameY = 14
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
