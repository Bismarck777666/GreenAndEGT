function Config() {
    this.reelWidth = 180
    this.reelHeight = 552
    this.reelSpacing = 4
    this.reelCoordX = 172.5
    this.reelCoordY = 106.5

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.portraitReelWidth = 130.5
    this.portraitReelSpacing = 3
    this.portraitReelCoordX = 6
    this.portraitReelCoordY = 237

    this.portraitReelsScaleFactor = 0.725

    this.stickedCards = [
        {
            card: 8,
            positions: [
                { startReel: 1, length: 2 },
                { startReel: 3, length: 2 },
            ],
        },
    ]

    this.numImages = 10
    this.numReels = 6
    this.numReelCards = 4
    this.wildIndex = 8
    this.linesCount = [1, 10, 20, 30, 40]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.hasLinesIndicatorForBothSides = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.coinAnimationCoef = 20

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.bonusPopUpStrokeColor = 0xc1b916

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xcf7717
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xcf7717
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xcf7717

    this.landscapeReelsBackgroundPosition = { x: 3, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 3 }
    this.landscapeReelBorderPosition = { x: 3, y: 0 }
    this.portraitReelBorderPosition = { x: 0, y: 3 }
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 1
    this.portraitGameNameY = 145.5

    this.linesConfig = { offsetX: -1.5, offsetY: 0, portraitOffsetX: -118.5, portraitOffsetY: 160 }

    this.portraitGameNameBackgroundColor = '#3a0100'
    this.gambleBackgroundBorderColor = 0xc1b916
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#7a1700'
    this.jackpotBackgroundBorderColor = '#c1b916'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, true, true, true, true, true],
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:5000000'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/01-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/02-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/03-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/04-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/05-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/06-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/07-0.json'], fps: 10, loopIndex: 37 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 10 },
        { src: ['images/videos/09-0.json'], fps: 10, loopIndex: 37 },
    ]

    this.reelImages = ['reelImages-1.json', 'reelImages-2.json']

    this.linesCoords = [
        {
            coords: [184.5, 316.5, 1263, 316.5],
            color: '0xb91511',
        },
        {
            coords: [184.5, 454.5, 1263, 454.5],
            color: '0x49b2d1',
        },
        {
            coords: [184.5, 178.5, 1263, 178.5],
            color: '0x1b52b3',
        },
        {
            coords: [184.5, 592.5, 1263, 592.5],
            color: '0x4faf9e',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 630, 592.5, 813, 592.5, 1179, 316.5, 1263, 316.5],
            color: '0xcc9c62',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 630, 178.5, 813, 178.5, 1179, 454.5, 1263, 454.5],
            color: '0x42c68d',
        },
        {
            coords: [184.5, 178.5, 264, 178.5, 630, 454.5, 813, 454.5, 1179, 178.5, 1263, 178.5],
            color: '0x83b0aa',
        },
        {
            coords: [184.5, 592.5, 264, 592.5, 630, 316.5, 813, 316.5, 1179, 592.5, 1263, 592.5],
            color: '0xb47a87',
        },
        {
            coords: [184.5, 178.5, 447, 178.5, 996, 592.5, 1263, 592.5],
            color: '0xa6d79b',
        },
        {
            coords: [184.5, 592.5, 447, 592.5, 996, 178.5, 1263, 178.5],
            color: '0xbf5455',
        },
        {
            coords: [184.5, 178.5, 630, 178.5, 1179, 592.5, 1263, 592.5],
            color: '0x3c7294',
        },
        {
            coords: [184.5, 592.5, 630, 592.5, 1179, 178.5, 1263, 178.5],
            color: '0x3e92d5',
        },
        {
            coords: [184.5, 178.5, 264, 178.5, 630, 454.5, 1263, 454.5],
            color: '0x4fd672',
        },
        {
            coords: [184.5, 592.5, 264, 592.5, 630, 316.5, 1263, 316.5],
            color: '0x665b3d',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 630, 592.5, 1179, 178.5, 1263, 178.5],
            color: '0xc23659',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 630, 178.5, 1179, 592.5, 1263, 592.5],
            color: '0x249c49',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 447, 592.5, 996, 178.5, 1179, 316.5, 1263, 316.5],
            color: '0x5bcab2',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 447, 178.5, 996, 592.5, 1179, 454.5, 1263, 454.5],
            color: '0x721d8b',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 447, 454.5, 813, 178.5, 1179, 454.5, 1263, 454.5],
            color: '0x8d1b18',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 433.5, 316.5, 813, 592.5, 1179, 316.5, 1263, 316.5],
            color: '0x84b0d2',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 447, 592.5, 996, 592.5, 1179, 454.5, 1263, 454.5],
            color: '0xa4c2c6',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 447, 178.5, 996, 178.5, 1179, 316.5, 1263, 316.5],
            color: '0x52c2b5',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 447, 454.5, 996, 454.5, 1179, 316.5, 1263, 316.5],
            color: '0xa13ba2',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 447, 316.5, 996, 316.5, 1179, 454.5, 1263, 454.5],
            color: '0x117497',
        },
        {
            coords: [184.5, 178.5, 264, 178.5, 447, 316.5, 996, 316.5, 1179, 178.5, 1263, 178.5],
            color: '0x75406e',
        },
        {
            coords: [184.5, 592.5, 264, 592.5, 447, 454.5, 996, 454.5, 1179, 592.5, 1263, 592.5],
            color: '0x6c893b',
        },
        {
            coords: [
                184.5, 178.5, 264, 178.5, 447, 316.5, 630, 178.5, 813, 316.5, 996, 178.5, 1179, 316.5, 1263, 316.5,
            ],
            color: '0x7e1710',
        },
        {
            coords: [
                184.5, 592.5, 264, 592.5, 447, 454.5, 630, 592.5, 813, 454.5, 996, 592.5, 1179, 454.5, 1263, 454.5,
            ],
            color: '0xa98943',
        },
        {
            coords: [
                184.5, 316.5, 264, 316.5, 447, 454.5, 630, 316.5, 813, 454.5, 996, 316.5, 1179, 454.5, 1263, 454.5,
            ],
            color: '0x23863a',
        },
        {
            coords: [
                184.5, 454.5, 264, 454.5, 447, 316.5, 630, 454.5, 813, 316.5, 996, 454.5, 1179, 316.5, 1263, 316.5,
            ],
            color: '0x7453ba',
        },
        {
            coords: [184.5, 178.5, 447, 178.5, 630, 316.5, 813, 316.5, 996, 178.5, 1263, 178.5],
            color: '0x3caf5e',
        },
        {
            coords: [184.5, 592.5, 447, 592.5, 630, 454.5, 813, 454.5, 996, 592.5, 1263, 592.5],
            color: '0xae0808',
        },
        {
            coords: [184.5, 454.5, 447, 454.5, 630, 592.5, 813, 592.5, 996, 454.5, 1263, 454.5],
            color: '0x428f6e',
        },
        {
            coords: [184.5, 316.5, 447, 316.5, 630, 178.5, 813, 178.5, 996, 316.5, 1263, 316.5],
            color: '0x4865',
        },
        {
            coords: [184.5, 178.5, 447, 178.5, 630, 316.5, 813, 316.5, 996, 454.5, 1263, 454.5],
            color: '0x591270',
        },
        {
            coords: [184.5, 592.5, 447, 592.5, 630, 454.5, 813, 454.5, 996, 316.5, 1263, 316.5],
            color: '0xdab983',
        },
        {
            coords: [184.5, 454.5, 264, 454.5, 447, 592.5, 996, 178.5, 1263, 178.5],
            color: '0xc0d7b7',
        },
        {
            coords: [184.5, 316.5, 264, 316.5, 447, 178.5, 996, 592.5, 1263, 592.5],
            color: '0x5f0e43',
        },
        {
            coords: [184.5, 178.5, 447, 178.5, 996, 592.5, 1179, 454.5, 1263, 454.5],
            color: '0x4c5385',
        },
        {
            coords: [184.5, 592.5, 447, 592.5, 996, 178.5, 1179, 316.5, 1263, 316.5],
            color: '0x37a7ac',
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelsSpritesPaddingTop: 240,
            reelSpriteWithPaddingHeight: 67,
        },
    }

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound1', start: 1, duration: 0.65 },
                { name: 'stopScatterSound2', start: 2, duration: 0.5 },
                { name: 'stopScatterSound3', start: 3, duration: 0.65 },
                { name: 'stopScatterSound4', start: 4, duration: 0.8 },
                { name: 'stopScatterSound5', start: 5, duration: 0.8 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 0.85 },
                { name: 'win1', start: 2, duration: 2.19 },
                { name: 'win2', start: 5, duration: 2.23 },
                { name: 'win3', start: 8, duration: 1.79 },
                { name: 'win4', start: 11, duration: 2.38 },
                { name: 'win5', start: 14, duration: 1.645 },
                { name: 'win6', start: 17, duration: 2 },
                { name: 'win7', start: 20, duration: 2.65 },
                { name: 'win9', start: 23, duration: 4.37 },
                { name: 'creditAnimationSound', start: 28.042, duration: 9.93 },
            ],
        },
    ]

    this.helpLanguages = [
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
        'cs',
        'hr',
        'da',
        'sv',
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
        'de',
        'el',
        'it',
        'hu',
        'uk',
        'cs',
        'hr',
        'da',
        'sv',
        'ka',
        'pt-BR',
        'tr',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'

        this.reelCoordX = 170
        this.reelCoordY = 106

        this.portraitReelCoordX = 7.5
        this.portraitReelCoordY = 302
        this.portraitReelSpacing = 2.5

        this.flipLIOnLeftHandMode = false
        this.hasLinesIndicatorForBothSides = false
        this.reelCoordX = 170
        this.reelCoordY = 106
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitBackground = 'background_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 7, y: 302 }
        this.portraitReelBorderPosition = { x: 4, y: 299 }
        this.landscapeReelBorderPosition = { x: 164, y: 100 }
        this.landscapeReelsBackgroundPosition = { x: 170, y: 106 }
        this.mobileLandscapeGameNameY = 12
        this.portraitGameNameY = 212
        this.landscapeGameNameY = 12
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.leadElementOffset = { x: -8, y: 0 }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 200,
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
