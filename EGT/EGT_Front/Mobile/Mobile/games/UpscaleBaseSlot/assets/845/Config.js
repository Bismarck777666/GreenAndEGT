function Config() {
    this.reelCoordY = 83
    this.reelWidth = 342
    this.reelHeight = 594
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelSpacing = 30

    this.portraitReelWidth = 249
    this.portraitReelSpacing = 22
    this.portraitReelCoordX = 10.5

    this.portraitReelCoordY = 220

    this.helpParams = {
        introIds: ['1', '2', '5', '6', '10'],
        rulesIds: ['1', '10', '11', '13', '14', '6', '5'],
        hasScatters: false,
        fixedLines: false,
        numSymbols: 9,
        numSpecialSymbols: 0,
    }

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0

    this.portraitReelsBackgroundPosition = { x: 0, y: -4 }
    this.portraitReelBorderPosition = { x: 0, y: 56 }

    this.linesConfig = { portraitOffsetY: 159, portraitOffsetX: -118 }

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 1, 1, 1, 27] // this.lineGame = true;
    this.linesCountConfig = [1, 1, 1, 1, 27]
    this.comboColors = [0x000000, 0x0000ff, 0xff0000]
    this.waysCells = [[], [], [], [], []]
    this.hasMultiplierImages = true
    this.lineGame = false
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 99999999

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.scatterConfig = []

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/01-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/02-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/03-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/04-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/05-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/06-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/07-0.json'], fps: 15, loopIndex: 14 },
        { src: ['images/videos/08-0.json'], fps: 13 },
    ]

    this.reelImages = ['reelImages.json']

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2.86 },
                { name: 'win1', start: 3, duration: 2.25 },
                { name: 'win2', start: 6, duration: 2.265 },
                { name: 'win3', start: 9, duration: 2.445 },
                { name: 'win4', start: 12, duration: 3.23 },
                { name: 'win5', start: 16, duration: 4.37 },
                { name: 'win6', start: 21, duration: 2.77 },
                { name: 'win7', start: 24, duration: 1.815 },
                { name: 'win8', start: 26, duration: 2.657 },
                { name: 'creditAnimationSound', start: 29, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingWidth: 153,
            reelSpriteWithPaddingHeight: 82,
        },
    }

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
    this.paytableLanguages = ['en', 'bg', 'fr', 'nl', 'ru']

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
        this.LIpositionYLeft = 288
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 288
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 10, y: 288 }
        this.portraitReelBorderPosition = { x: 2, y: 280 }
        this.landscapeReelBorderPosition = { x: 165, y: 70 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 16
        this.portraitGameNameY = 211
        this.landscapeGameNameY = 16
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
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
