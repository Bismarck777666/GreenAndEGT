function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.reelCoordX = 177
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameY = -9
    this.landscapeGameNameY = -9

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.freespinViewScale = 1.5

    this.shouldUseMobileResolutionOnDesktop = true

    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 158 }

    this.infoLineConfig = {
        desktop: {
            linePositionY: 685,
            smallImagesContainerOffsetY: 0,
            moneyLabelOffsetY: -1,
        },
        portrait: {
            linePositionY: 658,
            smallImagesContainerOffsetY: 0,
            moneyLabelOffsetY: -1,
        },
        landscape: {
            moneyLabelOffsetY: 0,
        },
    }

    this.gameLabelsConfig = {
        landscape: {
            maxCapOffset: { x: 0, y: 7 },
        },
        desktop: {
            maxCapOffset: { x: 0, y: 7 },
        },
    }

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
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
        { src: ['images/videos/00-0.json'], fps: 16 },
        { src: ['images/videos/01-0.json'], fps: 16 },
        { src: ['images/videos/02-0.json'], fps: 16 },
        { src: ['images/videos/03-0.json'], fps: 16 },
        { src: ['images/videos/04-0.json'], fps: 16 },
        { src: ['images/videos/05-0.json'], fps: 16 },
        { src: ['images/videos/06-0.json'], fps: 16 },
        {
            src: [
                'images/videos/07-0.json',
                'images/videos/07-1.json',
                'images/videos/07-2.json',
                'images/videos/07-3.json',
                'images/videos/07-4.json',
            ],
            fps: 28,
        },
        {
            src: [
                'images/videos/08-0.json',
                'images/videos/08-1.json',
                'images/videos/08-2.json',
                'images/videos/08-3.json',
                'images/videos/08-4.json',
            ],
            fps: 25,
        },
        {
            src: [
                'images/videos/09-0.json',
                'images/videos/09-1.json',
                'images/videos/09-2.json',
                'images/videos/09-3.json',
            ],
            fps: 12,
        },
    ]

    this.reelImages = ['reelImages.json']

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
                { name: 'reelAccelerateSound', start: 2, duration: 2.04 },
                { name: 'stopScatterSound', start: 0, duration: 1.266 },
                { name: 'bonusExpand', start: 5, duration: 0.035 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 4, duration: 2.04 },
                { name: 'win6', start: 0, duration: 3.024 },
                { name: 'win7', start: 12, duration: 3.8 },
                { name: 'win8', start: 7, duration: 4.4 },
                { name: 'win9', start: 16, duration: 9.02 },
                { name: 'winScatterFs', start: 16, duration: 9.02 },
                { name: 'creditAnimationSound', start: 26, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro', start: 0, duration: 9.125 },
                { name: 'leafSound', start: 10, duration: 0.956 },
                { name: 'splashOutro', start: 12, duration: 7.65 },
                { name: 'mistery', start: 20, duration: 9.89 },
                { name: 'bonusFirst', start: 30, duration: 0.721 },
                { name: 'bonusSecond', start: 31, duration: 0.805 },
                { name: 'bonusLast', start: 32, duration: 0.807 },
                { name: 'leafChanging', start: 33, duration: 0.541 },
                { name: 'cardSelected', start: 34, duration: 3.6 },
                { name: 'splashIntro2', start: 38, duration: 11.405 },
                { name: 'bang', start: 50, duration: 0.918 },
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
        'el',
        'de',
        'uk',
        'cs',
        'da',
        'fr',
        'hr',
        'hu',
        'it',
        'mk',
        'nl',
        'sv',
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
        'it',
        'hr',
        'da',
        'hu',
        'sv',
        'cs',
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
        'it',
        'hr',
        'da',
        'hu',
        'sv',
        'cs',
        'ka',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 285
        this.portraitReelsBackgroundPosition = { x: 0, y: 69 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.LIpositionXLeft = 75
        this.LIpositionYLeft = 325
        this.mobileLandscapeGameNameY = 23
        this.landscapeGameNameY = 23
        this.portraitGameNameY = 215
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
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
