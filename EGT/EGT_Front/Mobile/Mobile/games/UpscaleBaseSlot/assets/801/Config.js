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
        rulesIds: ['1', '2', '6', '5'],
        freeSpinIds: [],
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 3,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']
    this.coinAnimationCoef = 25
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0x74a81e
    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xbcba1b

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xebf460
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xebf460
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xebf460
    this.toolTipDateSeparator = '/'

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.mobileLandscapeGameNameScale = 1

    this.portraitGameNameBackgroundColor = '#024b1e'
    this.gambleBackgroundBorderColor = 0xc1b916
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#007939'
    this.jackpotBackgroundBorderColor = '#C1B916'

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

    this.chanceOfMaxWinProbability = '1:25907'

    this.reelVideos = [
        {
            src: ['images/videos/00-0.json', 'images/videos/00-1.json', 'images/videos/00-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/01-0.json', 'images/videos/01-1.json', 'images/videos/01-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/02-0.json', 'images/videos/02-1.json', 'images/videos/02-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/03-0.json', 'images/videos/03-1.json', 'images/videos/03-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/04-0.json', 'images/videos/04-1.json', 'images/videos/04-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/05-0.json', 'images/videos/05-1.json', 'images/videos/05-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/06-0.json', 'images/videos/06-1.json', 'images/videos/06-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/07-0.json', 'images/videos/07-1.json', 'images/videos/07-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/08-0.json', 'images/videos/08-1.json', 'images/videos/08-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/09-0.json', 'images/videos/09-1.json', 'images/videos/09-2.json'],
            fps: 8,
            loopIndex: 23,
        },
        {
            src: ['images/videos/10-0.json', 'images/videos/10-1.json', 'images/videos/10-2.json'],
            fps: 8,
            loopIndex: 23,
        },
    ]

    this.expandVideo = { src: ['images/videos/expand.json'], fps: 8, scale: 1 }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
        { coords: [186, 184.5, 274.5, 184.5, 720, 672, 1162.5, 184.5, 1252.5, 184.5], color: 0xdf3d3d },
        { coords: [186, 612, 274.5, 612, 720, 118.5, 1162.5, 612, 1252.5, 612], color: 0xc90404 },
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

    this.customResultConfig = {
        commonTabConfig: {
            reelsSpritesPaddingTop: 240,
            selectSpriteImagePositionY: 140,
            reelSpriteWithPaddingHeight: 84,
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
        'tr',
        'pt-BR',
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
        'fi',
        'tr',
        'sk',
        'ko',
        'sl',
    ]

    // these props are overridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitReelCoordY = 210
    this.portraitBackground = 'portraitBackground.png'
    this.portraitReelsBackgroundPosition = { x: 0, y: -7 }
    this.portraitReelBorderPosition = { x: 0, y: -7 }
    this.mobileLandscapeGameNameY = 0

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
        this.mobileLandscapeGameNameY = 15
        this.portraitGameNameY = 226
        this.landscapeGameNameY = 15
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
