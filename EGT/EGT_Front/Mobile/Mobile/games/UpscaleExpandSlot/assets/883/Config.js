function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.reelCoordY = 80

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0xdc0100
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0xffe138
    this.linesSelectInactiveGlowColor = 0x13311a
    this.gameNumberTimeHelpColor = 0xf9f5c9
    this.labelsColor = 0xfee037
    this.paytableExitColor = 0x240e00
    this.bonusPopUpStrokeColor = 0xfee037

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xffe138
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe7d271
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xffe138
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.freespinViewScale = 1.5
    this.freespinViewPositionYPortrait = 141

    this.portraitGameNameBackgroundColor = '#cb0404'
    this.gambleBackgroundBorderColor = 0xffe138
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#ac0236'
    this.jackpotBackgroundBorderColor = '#ffe138'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound_1',
                'stopScatterSound_2',
                'stopScatterSound_3',
                'stopScatterSound_4',
                'stopScatterSound_5',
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
        { src: ['images/videos/06-0.json'], fps: 15 },
        { src: ['images/videos/07-0.json'], fps: 15 },
        { src: ['images/videos/08-0.json'], fps: 15 },
        { src: ['images/videos/09-0.json'], fps: 15 },
    ]

    this.reelImages = ['reelImages.json', 'reelImages-1.json']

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
        { card: 9, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 10, duration: 3.1 },
                { name: 'stopScatterSound_1', start: 0, duration: 1.4 },
                { name: 'stopScatterSound_2', start: 2, duration: 1.4 },
                { name: 'stopScatterSound_3', start: 4, duration: 1.4 },
                { name: 'stopScatterSound_4', start: 6, duration: 1.4 },
                { name: 'stopScatterSound_5', start: 8, duration: 1.4 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 4, duration: 3.2 },
                { name: 'win6', start: 0, duration: 3.2 },
                { name: 'win7', start: 8, duration: 4 },
                { name: 'win8', start: 13, duration: 4.5 },
                { name: 'win9', start: 18, duration: 1.6 },
                { name: 'winScatterFs', start: 20, duration: 7.6 },
                { name: 'creditAnimationSound', start: 28, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro', start: 0, duration: 11.06 },
                { name: 'splashMonetSound', start: 12, duration: 1.56 },
                { name: 'splashMonetRotating', start: 14, duration: 0.68 },
                { name: 'splashCurtain', start: 15, duration: 1.04 },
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
    this.paytableLanguages = ['en', 'bg', 'fr', 'nl', 'es', 'mk', 'ru']
    this.freespinLanguages = ['en', 'bg', 'fr', 'nl', 'es', 'mk', 'ru', 'ro']

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.flipLIOnLeftHandMode = false
    this.portraitBackground = 'portraitBackground.png'
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.linesConfig = {
        portraitOffsetY: 160,
    }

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
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.mobileLandscapeGameNameY = 5
        this.portraitGameNameY = 180
        this.landscapeGameNameY = 5
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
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
                x: -11,
                y: 189,
            },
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
