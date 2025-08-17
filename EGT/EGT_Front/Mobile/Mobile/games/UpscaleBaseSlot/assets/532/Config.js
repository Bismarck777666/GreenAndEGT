function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        rulesIds: ['1', '2', '6', '5'],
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
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 2, 3, 4, 5]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.hasSeparateGameNames = true
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.coinAnimationCoef = 20

    this.linesConfig = { portraitOffsetY: 159 }

    this.linesSelectActiveColor = 0xffed3e
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0xf51600
    this.linesSelectInactiveGlowColor = 0x000000
    this.gameNumberTimeHelpColor = 0xebb600
    this.labelsColor = 0xebb600
    this.paytableExitColor = 0xac1105
    this.bonusPopUpStrokeColor = 0xffc600

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xeac866
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xeac866
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xeac866
    this.toolTipDateSeparator = '/'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.portraitGameNameBackgroundColor = '#6f0100'
    this.gambleBackgroundBorderColor = 0xffc600
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#901b14'
    this.jackpotBackgroundBorderColor = '#ffc600'

    this.cardsOnTopIndexes = [8]

    this.isTopVideoAboveLines = true

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: [
                'stopSecondScatterSound_1',
                null,
                'stopSecondScatterSound_2',
                null,
                'stopSecondScatterSound_3',
            ],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterSound_1',
                'stopScatterSound_2',
                'stopScatterSound_3',
                'stopScatterSound_4',
                'stopScatterSound_5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:33899'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 20 },
        { src: ['images/videos/06-0.json'], fps: 20 },
        { src: ['images/videos/07-0.json'], fps: 20 },
        {
            src: ['images/videos/08-0.json', 'images/videos/08-1.json'],
            fps: 20,
            onWholeReel: true,
            alphaTime: 0.3,
            startAlpha: 0.6,
            endAlpha: 1,
            top: {
                src: ['images/videos/08top-0.json'],
                fps: 20,
                onWholeReel: true,
            },
        },
        { src: ['images/videos/09-0.json'], fps: 20 },
        { src: ['images/videos/10-0.json'], fps: 20 },
    ]

    this.expandVideo = {
        src: ['images/videos/expand-0.json'],
        fps: 11,
        onWholeReel: true,
        alphaTime: 0.45,
        endAlpha: 0.6,
        shouldClearCells: false,
    }

    this.reelImages = ['reelImages.json', 'reelImages_2.json']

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
        { card: 8, name: 'fullLine4' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound_1', start: 0, duration: 0.56 },
                { name: 'stopScatterSound_2', start: 1, duration: 0.59 },
                { name: 'stopScatterSound_3', start: 2, duration: 0.63 },
                { name: 'stopScatterSound_4', start: 3, duration: 0.6 },
                { name: 'stopScatterSound_5', start: 4, duration: 0.62 },
                { name: 'stopSecondScatterSound_1', start: 5, duration: 0.613 },
                { name: 'stopSecondScatterSound_2', start: 6, duration: 0.58 },
                { name: 'stopSecondScatterSound_3', start: 7, duration: 0.632 },
                { name: 'stopWildSound', start: 8, duration: 0.572 },
                { name: 'reelAccelerateSound', start: 9, duration: 2.442 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.4 },
                { name: 'win1', start: 2, duration: 1.863 },
                { name: 'win2', start: 4, duration: 1.98 },
                { name: 'win3', start: 7, duration: 2.295 },
                { name: 'win4', start: 10, duration: 2 },
                { name: 'win5', start: 13, duration: 2.4 },
                { name: 'win6', start: 16, duration: 3.12 },
                { name: 'win7', start: 20, duration: 2.67 },
                { name: 'win9', start: 30, duration: 4.2 },
                { name: 'win10', start: 25, duration: 4.49 },
                { name: 'expandSound', start: 35, duration: 2.342 },
                { name: 'creditAnimationSound', start: 38, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelsSpritesPaddingTop: 247,
            selectSpriteImagePositionY: 142,
            reelSpriteWithPaddingHeight: 84,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'de',
        'cs',
        'it',
        'ru',
        'el',
        'nl',
        'fr',
        'hu',
        'uk',
        'da',
        'sv',
        'hr',
        'mk',
        'ka',
        'pt-BR',
        'sl',
    ]
    this.paytableLanguages = [
        'en',
        'bg',
        'de',
        'ru',
        'mk',
        'fr',
        'nl',
        'es',
        'ro',
        'pt',
        'cs',
        'it',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'pt-BR',
        'sl',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 90
        this.LIpositionYLeft = 320
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 320
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 1, y: 280 }
        this.landscapeReelBorderPosition = { x: 166, y: 71 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 203
        this.landscapeGameNameY = 0
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -25,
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
