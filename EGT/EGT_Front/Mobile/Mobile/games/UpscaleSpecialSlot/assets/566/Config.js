function Config() {
    this.reelWidth = 177
    this.reelHeight = 600
    this.reelSpacing = 6
    this.reelCoordX = 174
    this.reelCoordY = 78
    this.portraitReelCoordX = 3

    this.portraitReelWidth = 129
    this.portraitReelSpacing = 6

    this.helpParams = {
        rulesIds: ['1', '2', '29', '6', '5'],
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.numImages = 11
    this.numReels = 6
    this.numReelCards = 4
    this.wildIndex = 8
    this.linesCount = [1, 10, 20, 30, 40]
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 20

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [false, true, true, true, true, false],
            stopSounds: [null, 'stopScatterSound', 'stopScatterSound', 'stopScatterSound', 'stopScatterSound', null],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true, true],
            stopSounds: [
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:2798496'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/01-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/02-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/03-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/04-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/05-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/06-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/07-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/08-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/09-0.json'], fps: 11, loopIndex: 37 },
        { src: ['images/videos/10-0.json'], fps: 11, loopIndex: 37 },
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 11, scale: 1 }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [184, 303, 1261, 303], color: 0xb91511 },
        { coords: [184, 453, 1260, 453], color: 0x49b2d1 },
        { coords: [184, 153, 1260, 153], color: 0x1b52b3 },
        { coords: [184, 603, 1260, 603], color: 0x4faf9e },
        { coords: [184, 316, 282, 316, 622, 600, 820, 600, 1161, 316, 1260, 316], color: 0xcc9c62 },
        { coords: [184, 454, 282, 454, 621, 171, 820, 171, 1161, 454, 1260, 454], color: 0x42c68d },
        { coords: [184, 171, 283, 171, 624, 454, 819, 454, 1159, 171, 1260, 171], color: 0x83b0aa },
        { coords: [184, 600, 282, 600, 621, 318, 822, 318, 1162, 600, 1260, 600], color: 0xb47a87 },
        { coords: [184, 156, 448, 156, 1002, 613, 1260, 613], color: 0xa6d79b },
        { coords: [184, 615, 447, 615, 1002, 156, 1260, 156], color: 0xbf5455 },
        { coords: [184, 141, 631, 141, 1164, 585, 1260, 585], color: 0x3c7294 },
        { coords: [184, 621, 630, 621, 1164, 178, 1260, 178], color: 0x3e92d5 },
        { coords: [184, 178, 280, 178, 630, 468, 1260, 468], color: 0x4fd672 },
        { coords: [184, 592, 280, 592, 628, 303, 1260, 303], color: 0x665b3d },
        { coords: [184, 324, 280, 324, 639, 621, 1165, 186, 1260, 186], color: 0xc23659 },
        { coords: [184, 445, 280, 445, 639, 148, 1167, 585, 1260, 585], color: 0x249c49 },
        { coords: [184, 468, 280, 468, 456, 616, 996, 169, 1147, 297, 1260, 297], color: 0x5bcab2 },
        { coords: [184, 303, 279, 303, 457, 154, 996, 600, 1147, 475, 1260, 475], color: 0x721d8b },
        { coords: [184, 333, 279, 333, 447, 472, 820, 160, 1164, 447, 1260, 447], color: 0x8d1b18 },
        { coords: [184, 441, 277, 441, 448, 298, 819, 610, 1162, 325, 1260, 325], color: 0x84b0d2 },
        { coords: [184, 475, 276, 475, 442, 615, 991, 615, 1150, 483, 1260, 483], color: 0x7fb99e },
        { coords: [184, 295, 274, 295, 442, 156, 993, 156, 1150, 288, 1260, 288], color: 0x52c2b5 },
        { coords: [184, 339, 276, 339, 441, 475, 991, 475, 1165, 333, 1260, 333], color: 0xa13ba2 },
        { coords: [184, 433, 276, 433, 439, 297, 993, 297, 1167, 439, 1260, 439], color: 0x117497 },
        { coords: [184, 186, 277, 186, 403, 289, 1051, 289, 1168, 192, 1260, 192], color: 0x75406e },
        { coords: [184, 586, 276, 586, 403, 481, 1051, 481, 1168, 579, 1260, 579], color: 0x6c893b },
        {
            coords: [184, 192, 276, 192, 444, 331, 640, 168, 825, 318, 1014, 163, 1155, 280, 1260, 280],
            color: 0x7e1710,
        },
        {
            coords: [184, 579, 276, 579, 441, 439, 639, 603, 823, 451, 1014, 606, 1153, 490, 1260, 490],
            color: 0xa98943,
        },
        {
            coords: [184, 345, 273, 345, 441, 483, 637, 322, 823, 477, 1023, 312, 1168, 430, 1260, 430],
            color: 0x23863a,
        },
        {
            coords: [184, 424, 273, 424, 441, 286, 637, 447, 823, 294, 1023, 459, 1168, 339, 1260, 339],
            color: 0x7453ba,
        },
        { coords: [184, 142, 454, 142, 625, 280, 835, 280, 999, 148, 1260, 148], color: 0x3caf5e },
        { coords: [184, 627, 451, 627, 622, 489, 834, 489, 999, 621, 1260, 621], color: 0xae0808 },
        { coords: [184, 483, 457, 483, 627, 621, 819, 621, 970, 496, 1260, 496], color: 0x428f6e },
        { coords: [184, 289, 456, 289, 627, 148, 817, 148, 972, 274, 1260, 274], color: 0x4865 },
        { coords: [184, 135, 456, 135, 627, 276, 811, 276, 1087, 504, 1260, 504], color: 0x591270 },
        { coords: [184, 636, 457, 636, 627, 495, 813, 495, 1087, 265, 1260, 265], color: 0x939a56 },
        { coords: [184, 489, 318, 489, 451, 600, 1005, 141, 1260, 142], color: 0x6b9a5e },
        { coords: [184, 280, 316, 280, 451, 168, 1005, 628, 1260, 628], color: 0x5f0e43 },
        { coords: [184, 127, 393, 127, 996, 630, 1141, 510, 1260, 510], color: 0x4c5385 },
        { coords: [184, 643, 393, 643, 996, 139, 1143, 259, 1260, 259], color: 0x37a7ac },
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
                { name: 'stopWildSound', start: 0, duration: 0.6 },
                { name: 'stopScatterSound', start: 1, duration: 0.4 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.4 },
                { name: 'win1', start: 2, duration: 1.7 },
                { name: 'win2', start: 4, duration: 2.25 },
                { name: 'win3', start: 7, duration: 1.65 },
                { name: 'win4', start: 9, duration: 2.1 },
                { name: 'win5', start: 12, duration: 1.5 },
                { name: 'win6', start: 14, duration: 2.1 },
                { name: 'win7', start: 17, duration: 2.7 },
                { name: 'win9', start: 20, duration: 4.4 },
                { name: 'win10', start: 25, duration: 1.75 },
                { name: 'creditAnimationSound', start: 27, duration: 10.0 },
                { name: 'expandSound', start: 38, duration: 1.2 },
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
        'nl',
        'fr',
        'it',
        'hu',
        'uk',
        'da',
        'sv',
        'cs',
        'hr',
        'mk',
        'ka',
        'tr',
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
        'el',
        'it',
        'hu',
        'uk',
        'hr',
        'da',
        'cs',
        'sv',
        'ka',
        'pt-BR',
        'tr',
        'fi',
    ]
    this.hasResponsivePaytableLayout = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitReelCoordY = 215

    this.linesConfig = { portraitOffsetX: -122, portraitOffsetY: 156 }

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
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 2, y: 288 }
        this.portraitReelBorderPosition = { x: 1, y: 285 }
        this.landscapeReelBorderPosition = { x: 168, y: 72 }
        this.landscapeReelsBackgroundPosition = { x: 174, y: 78 }
        this.mobileLandscapeGameNameY = 22
        this.landscapeGameNameY = 22
        this.portraitGameNameY = 211
        this.shouldDisplayGameNameAboveGamble = true
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: -3 }
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -26,
            portraitOffsetY: 181,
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
