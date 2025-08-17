function Config() {
    this.reelCoordY = 78
    this.reelWidth = 198
    this.reelHeight = 600
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        fixedLines: true,
        numSymbols: 9,
        specialSymbolsCase: 'oneIsOneIs',
        specialSymbols: ['Wild', 'Scatter', 'Special_Symbol'],
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '31', '3', '6', '5'],
        hasScatters: true,
        oneSpecialSymbol: true,
    }

    this.numImages = 9
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 7
    this.linesCount = [1, 10, 20, 30, 40]
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 20

    this.wildSoundsConfig = [null, 'stopWildSound2', null, 'stopWildSound4', null]

    this.hasSeparateGameNames = true

    this.scatterConfig = [
        {
            index: 8,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stopScatter1', 'stopScatter2', 'stopScatter3', 'stopScatter4', 'stopScatter5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:169492'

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
    ]

    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 20, scale: 1, offsetX: -33 }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 303, 1252, 303], color: 0xc170c2 },
        { coords: [186, 453, 1252, 453], color: 0xe0a23d },
        { coords: [186, 153, 1252, 153], color: 0xac53a1 },
        { coords: [186, 603, 1252, 603], color: 0x4cc3b9 },
        { coords: [186, 316, 295, 316, 715, 595, 1143, 316, 1252, 316], color: 0xb8d1da },
        { coords: [186, 453, 295, 453, 715, 175, 1143, 453, 1252, 453], color: 0x5ec5df },
        { coords: [186, 157, 483, 157, 1152, 598, 1252, 598], color: 0xd2cfbf },
        { coords: [186, 613, 483, 613, 1152, 171, 1252, 171], color: 0xa16a5f },
        { coords: [186, 468, 285, 468, 510, 613, 921, 613, 1143, 468, 1252, 468], color: 0xd579e1 },
        { coords: [186, 301, 280, 301, 501, 157, 927, 157, 1158, 301, 1252, 301], color: 0x7ac496 },
        { coords: [186, 172, 280, 172, 940, 613, 1252, 613], color: 0xc7c8e3 },
        { coords: [186, 598, 280, 598, 945, 157, 1252, 157], color: 0x8f63c6 },
        { coords: [186, 447, 271, 447, 510, 603, 934, 322, 1165, 474, 1252, 474], color: 0xa780d8 },
        { coords: [186, 321, 268, 321, 510, 163, 933, 444, 1159, 295, 1252, 295], color: 0xfa668d },
        { coords: [186, 150, 264, 150, 499, 309, 715, 163, 931, 304, 1165, 150, 1252, 150], color: 0x957812 },
        { coords: [186, 621, 264, 621, 499, 462, 715, 604, 931, 463, 1170, 621, 1252, 621], color: 0xd84950 },
        { coords: [186, 295, 276, 295, 499, 442, 936, 153, 1204, 324, 1252, 324], color: 0x9bdef8 },
        { coords: [186, 474, 270, 474, 499, 327, 933, 616, 1195, 445, 1252, 445], color: 0xa454b8 },
        { coords: [186, 142, 267, 142, 495, 300, 924, 300, 1164, 142, 1252, 142], color: 0xb8dc50 },
        { coords: [186, 625, 267, 625, 504, 466, 924, 466, 1168, 625, 1252, 625], color: 0xdebe36 },
        { coords: [186, 288, 472, 288, 979, 631, 1252, 631], color: 0x4463e5 },
        { coords: [186, 478, 475, 478, 990, 138, 1252, 138], color: 0xb6c7f3 },
        { coords: [186, 178, 274, 178, 679, 451, 940, 451, 1155, 591, 1252, 591], color: 0xcb712 },
        { coords: [186, 591, 279, 591, 694, 315, 945, 315, 1156, 177, 1252, 177], color: 0xd6e3d7 },
        { coords: [186, 327, 295, 327, 484, 451, 952, 451, 1158, 585, 1252, 585], color: 0xe0a47e },
        { coords: [186, 441, 297, 441, 489, 315, 955, 315, 1158, 181, 1252, 181], color: 0x77847e },
        { coords: [186, 138, 480, 138, 712, 291, 955, 130, 1252, 130], color: 0x9b9f0d },
        { coords: [186, 631, 477, 631, 712, 475, 955, 636, 1252, 636], color: 0xd2b267 },
        { coords: [186, 486, 525, 486, 715, 610, 915, 480, 1252, 480], color: 0x8c79b8 },
        { coords: [186, 282, 528, 282, 715, 157, 916, 288, 1252, 288], color: 0x71b4e8 },
        { coords: [186, 129, 685, 129, 1153, 436, 1252, 436], color: 0xe2aec3 },
        { coords: [186, 636, 685, 636, 1153, 328, 1252, 328], color: 0x3eaec8 },
        { coords: [186, 490, 310, 490, 504, 619, 721, 619, 1155, 334, 1252, 334], color: 0x784eb2 },
        { coords: [186, 276, 307, 276, 499, 150, 730, 150, 1156, 430, 1252, 430], color: 0x1f7c94 },
        { coords: [186, 183, 270, 183, 477, 322, 759, 322, 1153, 580, 1252, 580], color: 0x99c6d4 },
        { coords: [186, 585, 276, 585, 483, 445, 762, 445, 1162, 187, 1252, 187], color: 0xc781d3 },
        { coords: [186, 435, 270, 435, 528, 606, 1162, 192, 1252, 192], color: 0x98a9db },
        { coords: [186, 331, 259, 331, 526, 159, 1156, 573, 1252, 573], color: 0x708cb5 },
        { coords: [186, 181, 267, 181, 943, 613, 1132, 484, 1252, 484], color: 0x128bcd },
        { coords: [186, 580, 282, 580, 937, 142, 1153, 283, 1252, 283], color: 0x5fcefe },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine2' },
        { card: 4, name: 'fullLine3' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine4' },
        { card: 7, name: 'fullLine4' },
        { card: 8, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopWildSound2', start: 5, duration: 1 },
                { name: 'stopWildSound4', start: 7, duration: 0.7 },
                { name: 'reelAccelerateSound', start: 8, duration: 2.05 },
                { name: 'stopScatter1', start: 0, duration: 0.7 },
                { name: 'stopScatter2', start: 1, duration: 0.9 },
                { name: 'stopScatter3', start: 2, duration: 0.8 },
                { name: 'stopScatter4', start: 3, duration: 0.75 },
                { name: 'stopScatter5', start: 4, duration: 0.8 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2 },
                { name: 'win1', start: 3, duration: 2.4 },
                { name: 'win2', start: 6, duration: 1.9 },
                { name: 'win3', start: 8, duration: 2.15 },
                { name: 'win4', start: 11, duration: 4.2 },
                { name: 'win5', start: 16, duration: 2.7 },
                { name: 'win6', start: 19, duration: 4.8 },
                { name: 'win8', start: 25, duration: 5.3 },
                { name: 'expandSound', start: 32, duration: 2.3 },
                { name: 'creditAnimationSound', start: 35, duration: 10.0 },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'es',
        'ro',
        'pt',
        'cs',
        'it',
        'ru',
        'de',
        'el',
        'fr',
        'uk',
        'hr',
        'nl',
        'hu',
        'da',
        'sv',
        'mk',
        'ka',
        'pt-BR',
        'tr',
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
        'cs',
        'it',
        'de',
        'el',
        'uk',
        'da',
        'hu',
        'sv',
        'hr',
        'ka',
        'pt-BR',
        'tr',
    ]

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitGameNameY = 0

    this.linesConfig = { portraitOffsetX: -118, portraitOffsetY: 160 }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 321
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 321
        this.portraitBackground = 'background_Portrait.png'
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 2, y: 281 }
        this.landscapeReelBorderPosition = { x: 167, y: 70 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 80 }
        this.mobileLandscapeGameNameY = 4
        this.landscapeGameNameY = 4
        this.portraitGameNameY = 202
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -25,
            portraitOffsetY: 182,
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
