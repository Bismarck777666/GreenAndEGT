function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIsOneIs',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        numSymbols: 9,
        fixedLines: true,
        hasScatters: true,
        numSpecialSymbols: 3,
        specialSymbols: ['Wild', 'Scatter', 'Special_Symbol'],
        rulesIds: ['1', '2', '31', '3', '6', '5'],
        oneSpecialSymbol: true,
    }

    this.numImages = 9
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 7
    this.linesCount = [1, 5, 10, 15, 20]
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.centerExpandVideoSameAsExpandVideo = true
    this.expandEventControlledBySpecialVideo = true
    this.nonWinningExpandImagesBelowFrameBorder = true

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0

    this.scatterConfig = [
        {
            index: 8,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopScatter1', 'stopScatter2', 'stopScatter3', 'stopScatter4', 'stopScatter5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:212766'

    this.specialExpandVideoFramesStartexpandVideo = []

    this.specialExpandVideoFramesStartexpandVideo[1] = [-1, 0]
    this.specialExpandVideoFramesStartexpandVideo[2] = [-1, 1]
    this.specialExpandVideoFramesStartexpandVideo[3] = [0, 1]
    this.specialExpandVideoFramesStartexpandVideo[4] = [1, 1]
    this.specialExpandVideoFramesStartexpandVideo[5] = [1, 0]
    this.specialExpandVideoFramesStartexpandVideo[6] = [1, -1]
    this.specialExpandVideoFramesStartexpandVideo[7] = [0, -1]
    this.specialExpandVideoFramesStartexpandVideo[8] = [-1, -1]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 20 },
        { src: ['images/videos/06-0.json'], fps: 10 },
        { src: ['images/videos/07-0.json'], fps: 20 },
        { src: ['images/videos/08-0.json'], fps: 20 },
    ]

    this.useStaticImageForWildExpandDuringTurboSpin = true
    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 20, scale: 1, shouldClearCells: false }
    this.centerExpandVideo = { src: ['images/videos/centerExpand-0.json'], fps: 20, scale: 1 }

    this.infoLineConfig = {
        desktop: {
            smallImagesContainerOffsetY: -2,
        },
        portrait: {
            smallImagesContainerOffsetY: -2,
        },
    }

    this.specialExpandVideo = {
        src: [
            'images/videos/specialExpand-0.json',
            'images/videos/specialExpand-1.json',
            'images/videos/specialExpand-2.json',
        ],
        fps: 10,
        scale: 1,
        shouldClearCells: false,
    }

    this.reelImages = ['reelImages.json']

    this.hasLinesIndicatorForBothSides = false
    this.linesCoords = [
        { coords: [186, 378, 1252, 378], color: 0xfff221 },
        { coords: [186, 180, 1252, 180], color: 0xf9af0c },
        { coords: [186, 576, 1252, 576], color: 0x17e614 },
        { coords: [186, 193, 274, 193, 720, 603, 1162, 193, 1252, 193], color: 0xdf3d3d },
        { coords: [186, 601, 274, 601, 720, 174, 1162, 601, 1252, 601], color: 0xc90404 },
        { coords: [186, 177, 490, 177, 945, 580, 1252, 580], color: 0x308a7 },
        { coords: [186, 580, 505, 580, 951, 177, 1252, 177], color: 0xd84b5 },
        { coords: [186, 403, 274, 403, 487, 600, 966, 600, 1162, 403, 1252, 403], color: 0xc86b07 },
        { coords: [186, 366, 274, 366, 511, 175, 934, 175, 1153, 366, 1252, 366], color: 0x3bb108 },
        { coords: [186, 166, 258, 166, 496, 393, 940, 393, 1186, 166, 1252, 166], color: 0x4a82f3 },
        { coords: [186, 570, 298, 570, 499, 373, 936, 373, 1137, 570, 1252, 570], color: 0xce0089 },
        { coords: [186, 411, 294, 411, 486, 591, 943, 175, 1212, 411, 1252, 411], color: 0xce52a1 },
        { coords: [186, 357, 277, 357, 499, 177, 967, 591, 1198, 357, 1252, 357], color: 0xaf2dc5 },
        { coords: [186, 201, 303, 201, 493, 382, 720, 166, 942, 384, 1141, 201, 1252, 201], color: 0x3a9e26 },
        { coords: [186, 610, 247, 610, 487, 375, 720, 591, 951, 378, 1191, 610, 1252, 610], color: 0x227ab3 },
        { coords: [186, 394, 516, 394, 720, 583, 925, 394, 1252, 394], color: 0x6e0cb3 },
        { coords: [186, 373, 493, 373, 720, 160, 937, 373, 1252, 373], color: 0xce00ba },
        { coords: [186, 211, 280, 211, 484, 594, 720, 169, 966, 591, 1155, 211, 1252, 211], color: 0xcba303 },
        { coords: [186, 561, 285, 561, 499, 175, 720, 592, 943, 175, 1152, 561, 1252, 561], color: 0xbc3500 },
        { coords: [186, 348, 280, 348, 501, 169, 720, 582, 943, 171, 1143, 348, 1252, 348], color: 0xa2a2a2 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine2' },
        { card: 4, name: 'fullLine3' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine4' },
        { card: 8, name: 'fullLine3' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'expandSound', start: 0, duration: 2 },
                { name: 'stopWildSound', start: 3, duration: 1.5 },
                { name: 'stopScatter1', start: 5, duration: 1.5 },
                { name: 'stopScatter2', start: 7, duration: 1.5 },
                { name: 'stopScatter3', start: 9, duration: 1.5 },
                { name: 'stopScatter4', start: 11, duration: 1.5 },
                { name: 'stopScatter5', start: 13, duration: 1.5 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win2', start: 3, duration: 4.2 },
                { name: 'win3', start: 0, duration: 2.6 },
                { name: 'win4', start: 8, duration: 6 },
                { name: 'win5', start: 15, duration: 5.6 },
                { name: 'win6', start: 21, duration: 6 },
                { name: 'win8', start: 28, duration: 6.3 },
                { name: 'creditAnimationSound', start: 35, duration: 10.0 },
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
        'pt-BR',
    ]
    this.paytableLanguages = [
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
        'pt-BR',
    ]

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod

    this.LIpositionXLeft = 720
    this.LIpositionYLeft = 0

    this.linesConfig = { portraitOffsetY: 160 }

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
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 16
        this.landscapeGameNameY = 16
        this.portraitGameNameY = 223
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
