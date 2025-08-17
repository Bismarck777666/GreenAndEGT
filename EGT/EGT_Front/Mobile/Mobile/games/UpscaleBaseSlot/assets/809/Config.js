function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '6', '5'],
        hasScatters: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = true

    this.coinAnimationCoef = 25

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopCrown1', null, 'stopCrown3', null, 'stopCrown5'],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopKey1', 'stopKey2', 'stopKey3', 'stopKey4', 'stopKey5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:20791'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 12 },
        { src: ['images/videos/01-0.json'], fps: 12 },
        { src: ['images/videos/02-0.json'], fps: 12 },
        { src: ['images/videos/03-0.json'], fps: 12 },
        { src: ['images/videos/04-0.json'], fps: 12 },
        { src: ['images/videos/05-0.json'], fps: 12 },
        { src: ['images/videos/06-0.json'], fps: 12 },
        { src: ['images/videos/07-0.json'], fps: 12 },
        { src: ['images/videos/08-0.json'], fps: 12 },
        { src: ['images/videos/09-0.json'], fps: 12 },
        { src: ['images/videos/10-0.json'], fps: 12 },
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 24, scale: 1 }

    this.reelImages = ['reelImages-1.json', 'reelImages-2.json']

    this.linesCoords = [
        { coords: [186, 384, 1252, 384], color: 0xfff221 },
        { coords: [186, 186, 1252, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252, 591], color: 0x17e614 },
        { coords: [186, 193, 274, 193, 720, 603, 1162, 193, 1252, 193], color: 0xdf3d3d },
        { coords: [186, 601, 274, 601, 720, 174, 1162, 601, 1252, 601], color: 0xc90404 },
        { coords: [186, 177, 490, 177, 946, 580, 1252, 580], color: 0x060bad },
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
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine4' },
        { card: 8, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopWildSound', start: 1, duration: 1.5 },
                { name: 'stopKey1', start: 9, duration: 1.5 },
                { name: 'stopKey2', start: 11, duration: 1.4 },
                { name: 'stopKey3', start: 13, duration: 1.4 },
                { name: 'stopKey4', start: 15, duration: 1.4 },
                { name: 'stopKey5', start: 17, duration: 1.3 },
                { name: 'stopCrown1', start: 3, duration: 1.5 },
                { name: 'stopCrown3', start: 5, duration: 1.5 },
                { name: 'stopCrown5', start: 7, duration: 1.5 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win4', start: 34, duration: 3.5 },
                { name: 'win5', start: 24, duration: 3.4 },
                { name: 'win6', start: 17, duration: 5.6 },
                { name: 'win7', start: 11, duration: 5.35 },
                { name: 'win9', start: 2, duration: 8 },
                { name: 'win10', start: 28, duration: 4.8 },
                { name: 'creditAnimationSound', start: 38, duration: 10.0 },
                { name: 'expandSound', start: 0, duration: 1.65 },
            ],
        },
    ]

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
        'pt-BR',
        'ka',
        'fi',
        'sk',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0
    this.linesConfig = { portraitOffsetY: 161 }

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
        this.mobileLandscapeGameNameY = 5
        this.portraitGameNameY = 200
        this.landscapeGameNameY = 5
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
