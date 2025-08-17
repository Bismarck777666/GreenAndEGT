function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 8
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine', '#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = true
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        rulesIds: ['1', '2', '6', '5'],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
    }

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.gameNumberTimeHelpColor = 0xf6cf2a
    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xbcba1b

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xeac866
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xeac866
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xeac866
    this.toolTipDateSeparator = '/'

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.freespinViewScale = 1.5

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#801201'
    this.gambleBackgroundBorderColor = 0xffc600
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#bb0101'
    this.jackpotBackgroundBorderColor = '#ffc600'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['stopScatterSoundStar1', null, 'stopScatterSoundStar3', null, 'stopScatterSoundStar5'],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:18417'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 22 },
        { src: ['images/videos/01-0.json'], fps: 22 },
        { src: ['images/videos/02-0.json'], fps: 22 },
        { src: ['images/videos/03-0.json'], fps: 22 },
        { src: ['images/videos/04-0.json'], fps: 22 },
        { src: ['images/videos/05-0.json'], fps: 22 },
        { src: ['images/videos/06-0.json'], fps: 22 },
        { src: ['images/videos/07-0.json'], fps: 22 },
        {
            src: ['images/videos/08-0.json', 'images/videos/08-1.json'],
            fps: 22,
            onWholeReel: true,
            alphaTime: 0.3,
            startAlpha: 0.6,
            endAlpha: 1,

            top: {
                src: ['images/videos/08top-0.json'],
                fps: 20,
                onWholeReel: true,
                offsetY: 15,
            },
        },
        { src: ['images/videos/09-0.json'], fps: 22 },
        { src: ['images/videos/10-0.json'], fps: 22 },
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

    this.winCellsOffset = { width: -1, height: -1 }

    this.linesConfig = {
        portraitOffsetY: 160,
    }

    this.linesCoords = [
        {
            coords: [186, 384, 1252.5, 384],
            color: '0xfff221',
        },
        {
            coords: [186, 186, 1252.5, 186],
            color: '0xf9af0c',
        },
        {
            coords: [186, 591, 1252.5, 591],
            color: '0x17e614',
        },
        {
            coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5],
            color: '0xdf3d3d',
        },
        {
            coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5],
            color: '0xc90404',
        },
        {
            coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5],
            color: '0x60bad',
        },
        {
            coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177],
            color: '0x1189ba',
        },
        {
            coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5],
            color: '0xc86b07',
        },
        {
            coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366],
            color: '0x3bb108',
        },
        {
            coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5],
            color: '0x4a82f3',
        },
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
                { name: 'stopWildSound', start: 0, duration: 0.6 },
                { name: 'stopScatterSound1', start: 2, duration: 0.537 },
                { name: 'stopScatterSound2', start: 3, duration: 0.557 },
                { name: 'stopScatterSound3', start: 4, duration: 0.566 },
                { name: 'stopScatterSound4', start: 5, duration: 0.547 },
                { name: 'stopScatterSound5', start: 6, duration: 0.553 },
                { name: 'stopScatterSoundStar1', start: 7, duration: 0.573 },
                { name: 'stopScatterSoundStar3', start: 8, duration: 0.565 },
                { name: 'stopScatterSoundStar5', start: 9, duration: 0.8 },
                { name: 'expandSound', start: 10, duration: 2.248 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.365 },
                { name: 'win1', start: 2, duration: 1.84 },
                { name: 'win2', start: 7, duration: 2.27 },
                { name: 'win3', start: 4, duration: 1.97 },
                { name: 'win4', start: 10, duration: 2.335 },
                { name: 'win5', start: 16, duration: 3.09 },
                { name: 'win6', start: 13, duration: 2.365 },
                { name: 'win7', start: 20, duration: 2.657 },
                { name: 'win9', start: 30, duration: 4.16 },
                { name: 'win10', start: 25, duration: 4.44 },
                { name: 'creditAnimationSound', start: 35, duration: 10.0 },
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
        'ru',
        'de',
        'el',
        'nl',
        'fr',
        'it',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'cs',
        'mk',
        'ka',
        'pt-BR',
        'tr',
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
        'de',
        'el',
        'it',
        'hu',
        'uk',
        'hr',
        'da',
        'cs',
        'sv',
        'ka',
        'fi',
        'tr',
        'pt-BR',
        'fi',
        'sk',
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
        this.portraitGameNameY = 201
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
