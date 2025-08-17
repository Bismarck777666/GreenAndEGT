function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.reelCoordX = 177
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        exceptScatters: 'true',
        fixedLines: true,
        hasScatters: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
        rulesIds: ['1', '2', '6', '5'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 25

    this.freespinViewScale = 1.5

    this.mobileLandscapeGameNameScale = 1

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }

    this.shouldUseMobileResolutionOnDesktop = true

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopScatterSound', null, 'stopScatterSound', null, 'stopScatterSound'],
        },
        {
            index: 10,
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
        { src: ['images/videos/00-0.json', 'images/videos/00-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/01-0.json', 'images/videos/01-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/02-0.json', 'images/videos/02-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/03-0.json', 'images/videos/03-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/04-0.json', 'images/videos/04-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json'], fps: 15, loopIndex: 15 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 20 },
        {
            src: [
                'images/videos/08-0.json',
                'images/videos/08-1.json',
                'images/videos/08-2.json',
                'images/videos/08-3.json',
                'images/videos/08-4.json',
                'images/videos/08-5.json',
            ],
            fps: 25,
            onWholeReel: true,
            offsetY: -9,
        },
        { src: ['images/videos/09-0.json'], fps: 15 },
        { src: ['images/videos/10-0.json'], fps: 15 },
    ]

    this.expandVideo = {
        src: [
            'images/videos/expand-0.json',
            'images/videos/expand-1.json',
            'images/videos/expand-2.json',
            'images/videos/expand-3.json',
        ],
        fps: 25,
        onWholeReel: true,
        offsetY: -9,
    }

    this.stopVideos = [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        { src: ['images/videos/08_stopVideo-0.json'], fps: 30 },
        { src: ['images/videos/09_stopVideo-0.json'], fps: 30 },
        { src: ['images/videos/10_stopVideo-0.json'], fps: 30 },
    ]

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
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopWildSound', start: 0, duration: 0.583 },
                { name: 'stopScatterSound', start: 1, duration: 0.36 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.364 },
                { name: 'win1', start: 2, duration: 1.602 },
                { name: 'win2', start: 4, duration: 2.162 },
                { name: 'win3', start: 7, duration: 1.606 },
                { name: 'win4', start: 9, duration: 2.085 },
                { name: 'win5', start: 12, duration: 1.446 },
                { name: 'win6', start: 14, duration: 2 },
                { name: 'win7', start: 17, duration: 2.64 },
                { name: 'win9', start: 20, duration: 4.37 },
                { name: 'win10', start: 25, duration: 1.7 },
                { name: 'creditAnimationSound', start: 27, duration: 10.0 },
                { name: 'expandSound', start: 38, duration: 1.2 },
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
    this.paytableLanguages = ['en', 'bg', 'ru', 'mk', 'fr', 'nl', 'es', 'ro']

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitBackground = 'portraitBackground.png'
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 0
    this.hasSeparateGameNames = true
    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 160 }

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
        this.portraitBackground = 'background_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 3
        this.portraitGameNameY = 197
        this.landscapeGameNameY = 3
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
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
