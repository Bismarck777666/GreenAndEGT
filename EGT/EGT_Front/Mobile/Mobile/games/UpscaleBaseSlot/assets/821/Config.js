function Config() {
    this.reelWidth = 342
    this.reelHeight = 594
    this.reelSpacing = 30
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordY = 83

    this.portraitReelWidth = 249
    this.portraitReelSpacing = 22
    this.portraitReelCoordX = 10.5
    this.portraitReelCoordY = 217.5

    this.helpParams = {
        introIds: ['1', '2', '5', '6', '10'],
        rulesIds: ['1', '10', '11', '13', '14', '6', '5'],
        hasScatters: false,
        fixedLines: false,
        numSymbols: 9,
        numSpecialSymbols: 0,
    }

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }

    this.portraitReelsBackgroundPosition = { x: 0, y: 52 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }

    this.numImages = 9
    this.numReels = 3
    this.numReelCards = 3
    this.wildIndex = -1
    this.linesCount = [1, 1, 1, 1, 27]
    this.linesCountConfig = [1, 1, 1, 1, 27]
    this.comboColors = [0x000000, 0x0000ff, 0xff0000]
    this.waysCells = [
        [0, 0, 0, 2, 1, 0, 1, 2, 2, 0, 2, 2],
        [0, 2, 1, 0, 1, 2, 2, 0, 2, 2],
        [1, 0, 1, 2, 2, 0, 2, 2],
        [2, 0, 2, 2],
        [],
    ]
    this.hasMultiplierImages = true
    this.lineGame = false
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.coinAnimationCoef = 99999999

    this.linesSelectActiveColor = 0xfbe601
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0x000000
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0x686e74
    this.labelsColor = 0x686e74
    this.paytableExitColor = 0x7489c7
    this.bonusPopUpStrokeColor = 0x838488

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x6a6a6a
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x7e8183
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0x7e8183
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameBackgroundColor = '#293043'
    this.gambleBackgroundBorderColor = 0x838488
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#173762'
    this.jackpotBackgroundBorderColor = '#838488'

    this.scatterConfig = []

    this.chanceOfMaxWinProbability = '1:1194'

    this.reelVideos = [
        { src: ['images/videos/00-0.json', 'images/videos/00-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/01-0.json', 'images/videos/01-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/02-0.json', 'images/videos/02-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/03-0.json', 'images/videos/03-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/04-0.json', 'images/videos/04-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/05-0.json', 'images/videos/05-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/06-0.json', 'images/videos/06-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 10, loopIndex: 38 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 10, loopIndex: 38 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesConfig = {
        portraitOffsetY: 156,
    }

    this.winCellsOffset = { width: -1, height: -1 }

    this.linesCoords = [
        { coords: [186, 376.5, 1224, 376.5], color: 0xfff012 },
        { coords: [186, 183, 1224, 183], color: 0xf9b013 },
        { coords: [186, 579, 1224, 579], color: 0x23e720 },
        { coords: [186, 181.5, 351, 181.5, 1060.5, 598.5, 1224, 598.5], color: 0xd33939 },
        { coords: [186, 598.5, 351, 598.5, 1060.5, 181.5, 1224, 181.5], color: 0xca0404 },
    ]
    // this.linesCoords = [
    //     {coords:[184,320, 1095,320], color:0xfff221},
    //     {coords:[184,150, 1095,150], color:0xf9af0c},
    //     {coords:[184,497, 1095,497], color:0x17e614},
    //     {coords:[184,149, 259,149, 640,566, 1018,149, 1095,149], color:0xdf3d3d},
    //     {coords:[184,515, 259,515, 640,93, 1018,515, 1095,515], color:0xc90404}
    // ];

    this.fullLineSounds = [
        // {card:0, name:"fullLine1"}, {card:1, name:"fullLine1"},
        // {card:2, name:"fullLine1"}, {card:3, name:"fullLine1"},
        // {card:4, name:"fullLine2"}, {card:5, name:"fullLine3"},
        // {card:6, name:"fullLine3"}, {card:7, name:"fullLine4"}
    ]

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
            reelSpriteWithPaddingWidth: 145,
            reelSpriteWithPaddingHeight: 83,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'it',
        'pt',
        'da',
        'sv',
        'de',
        'cs',
        'ru',
        'el',
        'nl',
        'fr',
        'hu',
        'uk',
        'hr',
        'mk',
        'ka',
        'pt-BR',
        'tr',
        'sk',
        'ko',
        'sl',
    ]
    this.paytableLanguages = [
        'en',
        'bg',
        'ru',
        'mk',
        'fr',
        'it',
        'nl',
        'es',
        'ro',
        'pt',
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
        'tr',
        'sk',
        'ko',
        'sl',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitBackground = 'portraitBackground.png'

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
        this.mobileLandscapeGameNameY = 12
        this.portraitGameNameY = 211
        this.landscapeGameNameY = 12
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
