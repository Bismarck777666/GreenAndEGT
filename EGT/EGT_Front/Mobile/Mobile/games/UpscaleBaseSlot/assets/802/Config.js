function Config() {
    this.reelWidth = 342
    this.reelHeight = 594
    this.reelSpacing = 30
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordY = 83

    this.portraitReelWidth = 248
    this.portraitReelSpacing = 23
    this.portraitReelCoordX = 10.5
    this.portraitReelCoordY = 218

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.coinAnimationCoef = 25
    this.doesGameSupportResourcesByResolution = true

    this.helpParams = {
        introIds: ['1', '2', '8'],
        rulesIds: ['1', '6', '5'],
        hasScatters: false,
        fixedLines: true,
        numSymbols: 9,
    }

    this.linesConfig = {
        portraitOffsetX: -118,
        portraitOffsetY: 158,
    }

    this.linesSelectActiveColor = 0xfbe601
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x09ca3f
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0x09ca3f
    this.labelsColor = 0xf16111
    this.paytableExitColor = 0x491111
    this.bonusPopUpStrokeColor = 0x00d83c

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x09ca3f
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x09ca3f
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0x09ca3f
    this.toolTipDateSeparator = '/'

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.freespinViewScale = 1.5

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#096d3f'
    this.gambleBackgroundBorderColor = 0x00d83c
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#09ca3f'
    this.jackpotBackgroundBorderColor = '#00d83c'

    this.scatterConfig = []

    this.chanceOfMaxWinProbability = '1:3150'

    this.reelVideos = [
        { src: ['images/videos/00-0.json', 'images/videos/00-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/01-0.json', 'images/videos/01-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/02-0.json', 'images/videos/02-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/03-0.json', 'images/videos/03-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/04-0.json', 'images/videos/04-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 10, loopIndex: 37, length: 57 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 10, loopIndex: 37, length: 57 },
    ]

    this.reelImages = ['reelImages.json']

    this.winCellsOffset = { width: -1, height: -1 }

    this.linesCoords = [
        {
            coords: [186, 376.5, 1224, 376.5],
            color: '0xfff012',
        },
        {
            coords: [186, 183, 1224, 183],
            color: '0xf9b013',
        },
        {
            coords: [186, 579, 1224, 579],
            color: '0x23e720',
        },
        {
            coords: [186, 181.5, 351, 181.5, 1060.5, 598.5, 1224, 598.5],
            color: '0xd33939',
        },
        {
            coords: [186, 598.5, 351, 598.5, 1060.5, 181.5, 1224, 181.5],
            color: '0xca0404',
        },
    ]

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [{ name: 'reelAccelerateSound', start: 0, duration: 2.4 }],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2.7 },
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
            reelSpriteWithPaddingHeight: 83,
        },
    }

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
        'sl',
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
        'ka',
        'pt-BR',
        'sk',
        'sl',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 320
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 320
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 8, y: 288 }
        this.portraitReelBorderPosition = { x: 3, y: 275 }
        this.landscapeReelBorderPosition = { x: 162, y: 67 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 14
        this.portraitGameNameY = 216
        this.landscapeGameNameY = 14
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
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
