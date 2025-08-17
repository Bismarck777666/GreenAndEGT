function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        rulesIds: ['1', '2', '20', '3', '6', '5'],
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        hasScatters: true,
        fixedLines: true,
        numSymbols: 10,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatter'],
    }

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 3, 5, 7, 10]
    this.iOSSelectedElements = [
        '#PaytableContent .textLine.lineContent',
        '#PaytableContent .image-container.small-scatter',
    ]

    this.centerExpandVideoSameAsExpandVideo = true

    this.coinAnimationCoef = 20

    this.hasSeparateGameNames = true

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopScatter1', 'stopScatter2', 'stopScatter3', 'stopScatter4', 'stopScatter5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:1250000'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 15 },
        { src: ['images/videos/01-0.json'], fps: 15 },
        { src: ['images/videos/02-0.json'], fps: 15 },
        { src: ['images/videos/03-0.json'], fps: 15 },
        { src: ['images/videos/04-0.json'], fps: 15 },
        { src: ['images/videos/05-0.json'], fps: 15 },
        { src: ['images/videos/06-0.json'], fps: 15 },
        { src: ['images/videos/07-0.json'], fps: 15 },
        { src: ['images/videos/08-0.json'], fps: 15 },
        { src: ['images/videos/09-0.json'], fps: 15 },
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 15, scale: 1 }

    this.specialExpandVideo = {
        src: [
            'images/videos/specialExpand-0.json',
            'images/videos/specialExpand-1.json',
            'images/videos/specialExpand-2.json',
        ],
        fps: 20,
        scale: 1,
    }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 378, 1252, 378], color: 0xfff221 },
        { coords: [186, 180, 1252, 180], color: 0xf9af0c },
        { coords: [186, 576, 1252, 576], color: 0x17e614 },
        { coords: [186, 193, 274, 193, 720, 603, 1162, 193, 1252, 193], color: 0xdf3d3d },
        { coords: [186, 601, 274, 601, 720, 174, 1162, 601, 1252, 601], color: 0xc90404 },
        { coords: [186, 177, 490, 177, 946, 580, 1252, 580], color: 0x60bad },
        { coords: [186, 580, 505, 580, 951, 177, 1252, 177], color: 0x1189ba },
        { coords: [186, 403, 274, 403, 489, 600, 966, 600, 1162, 403, 1252, 403], color: 0xc86b07 },
        { coords: [186, 366, 274, 366, 511, 175, 936, 175, 1153, 366, 1252, 366], color: 0x3bb108 },
        { coords: [186, 166, 258, 166, 496, 393, 940, 393, 1186, 166, 1252, 166], color: 0x4a82f3 },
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
        { card: 8, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'expandSound', start: 0, duration: 3 },
                { name: 'stopWildSound', start: 4, duration: 1.1 },
                { name: 'stopScatter1', start: 6, duration: 1.4 },
                { name: 'stopScatter2', start: 8, duration: 1.3 },
                { name: 'stopScatter3', start: 10, duration: 1.3 },
                { name: 'stopScatter4', start: 12, duration: 1.3 },
                { name: 'stopScatter5', start: 14, duration: 1.3 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 3.2 },
                { name: 'win1', start: 4, duration: 2.4 },
                { name: 'win2', start: 7, duration: 2.6 },
                { name: 'win3', start: 10, duration: 3.2 },
                { name: 'win4', start: 14, duration: 2.5 },
                { name: 'win5', start: 17, duration: 2.8 },
                { name: 'win6', start: 20, duration: 3.1 },
                { name: 'win7', start: 24, duration: 2.7 },
                { name: 'win8', start: 27, duration: 5.1 },
                { name: 'win9', start: 33, duration: 3.2 },
                { name: 'creditAnimationSound', start: 37, duration: 10.0 },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'es',
        'ro',
        'pt',
        'it',
        'da',
        'sv',
        'de',
        'cs',
        'ru',
        'el',
        'fr',
        'nl',
        'hu',
        'uk',
        'hr',
        'mk',
        'ka',
        'pt-BR',
        'tr',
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
        'hr',
        'el',
        'uk',
        'ka',
        'pt-BR',
        'tr',
        'sk',
    ]

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitReelCoordY = 220
    this.portraitGameNameY = 0

    this.linesConfig = { portraitOffsetY: 158 }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 311
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 311
        this.portraitBackground = 'background_Portrait.png'
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.portraitGameNameY = 196
        this.shouldDisplayGameNameAboveGamble = true
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -23,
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
