function Config() {
    this.externalUIConfig = 'slotConfigA'

    this.reelWidth = 198
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelCoordX = 8
    this.portraitReelCoordY = 219
    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.linesConfig = {
        portraitOffsetY: 159,
    }

    this.winCellsOffset = {
        width: -1,
        height: -1,
    }

    this.freespinsAnimation = {
        portrait: {
            scale: 0.585,
            x: -11,
            y: 189,
        },
    }

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        pressStartToBegin: false,
        useFreeSpinsHu: 'one',
        hasNumFreeSpins: true,
        useFS: true,
        useToPlay: true,
        useWith: true,
        orMoreSymbols: true,
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
    }

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 5, 7, 10, 15]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.freespinViewScale = 1.125
    this.freespinViewPositionYPortrait = 185
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.coinAnimationCoef = 15
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.linesSelectActiveColor = 0xfce702
    this.linesSelectInactiveColor = 0xb6b2ab
    this.linesSelectActiveGlowColor = 0x451f00
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0xf6cf2a
    this.labelsColor = 0xe99b14
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xf0ac18

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xe7d271
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe7d271
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xe7d271
    this.toolTipDateSeparator = '/'

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameBackgroundColor = '#471401'
    this.gambleBackgroundBorderColor = 0xd79a1f
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#b2041e'
    this.jackpotBackgroundBorderColor = '#d79a1f'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 13,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:2500000'

    this.reelVideos = [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 10 },
        { src: ['images/videos/09-0.json', 'images/videos/09-1.json'], fps: 10 },
        {
            src: [
                'images/videos/10-0.json',
                'images/videos/10-1.json',
                'images/videos/10-2.json',
                'images/videos/10-3.json',
            ],
            fps: 24,
        },
        { src: ['images/videos/11-0.json', 'images/videos/11-1.json', 'images/videos/11-2.json'], fps: 10 },
        { src: ['images/videos/12-0.json', 'images/videos/12-1.json'], fps: 10 },
        { src: ['images/videos/13-0.json', 'images/videos/13-1.json'], fps: 10, loopIndex: 23 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        {
            coords: [186, 384, 1252.5, 384],
            color: 0xfff221,
        },
        {
            coords: [186, 186, 1252.5, 186],
            color: 0xf9af0c,
        },
        {
            coords: [186, 591, 1252.5, 591],
            color: 0x17e614,
        },
        {
            coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5],
            color: 0xdf3d3d,
        },
        {
            coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5],
            color: 0xc90404,
        },
        {
            coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5],
            color: 0x60bad,
        },
        {
            coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177],
            color: 0x1189ba,
        },
        {
            coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5],
            color: 0xc86b07,
        },
        {
            coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366],
            color: 0x3bb108,
        },
        {
            coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5],
            color: 0x4a82f3,
        },
        {
            coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1138.5, 570, 1252.5, 570],
            color: 0xce0089,
        },
        {
            coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411],
            color: 0xce52a1,
        },
        {
            coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357],
            color: 0xaf2dc5,
        },
        {
            coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201],
            color: 0x3a9e26,
        },
        {
            coords: [186, 612, 247.5, 612, 489, 375, 720, 591, 951, 378, 1191, 612, 1252.5, 612],
            color: 0x227ab3,
        },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine3' },
        { card: 8, name: 'fullLine3' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
        { card: 11, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 1.7, duration: 1.9 },
                { name: 'stopScatterSound', start: 0, duration: 1.4 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win8', start: 0, duration: 4.1 },
                { name: 'win9', start: 5, duration: 3.7 },
                { name: 'win10', start: 9, duration: 4.95 },
                { name: 'win11', start: 14, duration: 1.5 },
                { name: 'win12', start: 16, duration: 5.2 },
                { name: 'winScatterFs', start: 23, duration: 8.5 },
                { name: 'creditAnimationSound', start: 32, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'introSound', start: 9, duration: 14.2 },
                { name: 'outroSound', start: 24, duration: 12.4 },
                { name: 'doorOpenSound', start: 37, duration: 3.03 },
                { name: 'doorHitSound', start: 41, duration: 2.28 },
                { name: 'doorCloseSound', start: 53, duration: 3.03 },
                { name: 'freeSpinsBackgroundSound', start: 45, duration: 7.6 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingWidth: 90,
            reelSpriteWithPaddingHeight: 92,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'cs',
        'da',
        'de',
        'el',
        'es',
        'fr',
        'hr',
        'hu',
        'it',
        'mk',
        'nl',
        'pt',
        'ro',
        'ru',
        'sv',
        'uk',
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
        'pt-BR',
        'ka',
        'sk',
    ]
    this.freespinLanguages = [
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
        'sk',
        'pt-BR',
    ]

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
        this.portraitReelBorderPosition = { x: 4, y: 285 }
        this.landscapeReelBorderPosition = { x: 164, y: 71 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 11
        this.portraitGameNameY = 202
        this.landscapeGameNameY = 11
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
            portraitOffsetY: 180,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 288, y: 50 },
                winMoneyBounds: { width: 231, height: 72 }, // sets max cap reached label bounds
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
                scale: 0.562,
                x: 0,
                y: 250,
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
