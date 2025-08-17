function Config() {
    this.reelWidth = 342
    this.reelHeight = 594
    this.reelSpacing = 30
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordX = 178
    this.reelCoordY = 80
    this.reelSpacing = 29

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.portraitReelWidth = 249
    this.portraitReelSpacing = 23

    this.portraitReelCoordX = 6.5

    this.helpParams = {
        introIds: ['1', '2', '8'],
        rulesIds: ['1', '6', '5'],
        hasScatters: false,
        fixedLines: true,
        numSymbols: 9,
    }

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']
    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xfef600
    this.linesSelectInactiveColor = 0xcbc6bd
    this.linesSelectActiveGlowColor = 0x28b71e
    this.linesSelectInactiveGlowColor = 0x01440e
    this.gameNumberTimeHelpColor = 0xabe153
    this.labelsColor = 0x00ff3f
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0x00ff3f

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x00ff3f
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x00ff3f
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0x00ff3f
    this.toolTipDateSeparator = '/'

    this.landscapeGameNameY = -16
    this.mobileLandscapeGameNameScale = 1

    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'

    this.landscapeReelsBackgroundPosition = { x: 0, y: -3 }
    this.portraitReelsBackgroundPosition = { x: 0, y: -10 }
    this.landscapeReelBorderPosition = { x: 0, y: -3 }
    this.portraitReelBorderPosition = { x: 0, y: 51 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#024b1e'
    this.gambleBackgroundBorderColor = 0x00ff3f
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#007939'
    this.jackpotBackgroundBorderColor = '#00ff3f'

    this.scatterConfig = []

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 20 },
        { src: ['images/videos/06-0.json'], fps: 20 },
        { src: ['images/videos/07-0.json'], fps: 20 },
        { src: ['images/videos/08-0.json'], fps: 13 },
    ]

    this.expandVideo = null

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [195, 384, 1245, 384], color: 0xfff221 },
        { coords: [195, 186, 1245, 186], color: 0xf9af0c },
        { coords: [195, 591, 1245, 591], color: 0x17e614 },
        { coords: [195, 186, 348, 186, 1092, 582, 1245, 582], color: 0xdf3d3d },
        { coords: [195, 582, 348, 582, 1092, 186, 1245, 186], color: 0xc90404 },
    ]

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [{ name: 'reelAccelerate', start: 0, duration: 2.04 }],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2.07 },
                { name: 'win1', start: 5, duration: 1.57 },
                { name: 'win2', start: 3, duration: 1.55 },
                { name: 'win3', start: 7, duration: 1.9 },
                { name: 'win4', start: 11, duration: 1.845 },
                { name: 'win5', start: 9, duration: 1.78 },
                { name: 'win6', start: 13, duration: 1.84 },
                { name: 'win7', start: 15, duration: 4.36 },
                { name: 'win8', start: 20, duration: 2.642 },
                { name: 'creditAnimationSound', start: 23, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingWidth: 145,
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
    this.paytableLanguages = ['en', 'bg', 'ru', 'mk', 'fr', 'nl', 'es', 'ro']

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitBackground = 'portraitBackground.png'
    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameY = -16
    this.portraitReelCoordY = 214.5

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
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 10, y: 288 }
        this.portraitReelBorderPosition = { x: 5, y: 283 }
        this.landscapeReelBorderPosition = { x: 170, y: 73 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 80 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 191
        this.landscapeGameNameY = 0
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
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
