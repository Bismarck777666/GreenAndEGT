function Config() {
    this.reelWidth = 342
    this.reelHeight = 594
    this.reelSpacing = 30
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 249
    this.portraitReelSpacing = 21.75
    this.portraitReelCoordX = 7.5

    this.helpParams = {
        introIds: ['1', '2', '8'],
        hasScatters: false,
        fixedLines: true,
        numSymbols: 8,
        rulesIds: ['1', '14', '6', '5'],
        hasRulesFruits: true,
        rulesFruits: ['Cherry', 'Orange', 'Lemon', 'Plum'],
    }

    this.numImages = 8
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xfbe601
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x000000
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0xf2b549
    this.labelsColor = 0xf16111
    this.paytableExitColor = 0x491111
    this.bonusPopUpStrokeColor = 0xf16111

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xf16111
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xf16111
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xf16111
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#9c2004'
    this.gambleBackgroundBorderColor = 0xf06112
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#7e160b'
    this.jackpotBackgroundBorderColor = '#f06112'
    this.hasMultiplierImages = true
    this.scatterConfig = []

    this.chanceOfMaxWinProbability = '1:3097'

    this.reelVideos = [
        { src: ['images/videos/00-0.json', 'images/videos/00-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/01-0.json', 'images/videos/01-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/02-0.json', 'images/videos/02-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/03-0.json', 'images/videos/03-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/04-0.json', 'images/videos/04-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json'], fps: 8, loopIndex: 23 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 8, loopIndex: 23 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 376.5, 1224, 376.5], color: 0xfff012 },
        { coords: [186, 183, 1224, 183], color: 0xf9b013 },
        { coords: [186, 579, 1224, 579], color: 0x23e720 },
        { coords: [186, 181.5, 351, 181.5, 1060.5, 598.5, 1224, 598.5], color: 0xd33939 },
        { coords: [186, 598.5, 351, 598.5, 1060.5, 181.5, 1224, 181.5], color: 0xca0404 },
    ]

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 13, duration: 1.7 },
                { name: 'win1', start: 0, duration: 1.65 },
                { name: 'win2', start: 2, duration: 2.9 },
                { name: 'win3', start: 6, duration: 3 },
                { name: 'win4', start: 10, duration: 2.3 },
                { name: 'win5', start: 15, duration: 3.6 },
                { name: 'win6', start: 19, duration: 4.4 },
                { name: 'win7', start: 24, duration: 2.7 },
                { name: 'creditAnimationSound', start: 27, duration: 10.0 },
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
        'ka',
        'pt-BR',
        'sk',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitReelCoordY = 217.5
    this.portraitBackground = 'portraitBackground.png'

    this.landscapeReelsBackgroundPosition = { x: 0, y: -2 }
    this.portraitReelsBackgroundPosition = { x: 2, y: 56 }
    this.landscapeReelBorderPosition = { x: 0, y: -2 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }
    this.linesConfig = {
        portraitOffsetY: 159,
    }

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
        this.mobileLandscapeGameNameY = 10
        this.portraitGameNameY = 222
        this.landscapeGameNameY = 10
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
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
