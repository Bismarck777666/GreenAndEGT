function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.reelCoordX = 177
    this.reelCoordY = 81

    this.helpParams = {
        introIds: ['1', '3', '8'],
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['94', '5', '7', '70', '8', '9', '10', '71', '72', '73', '11', '74', '13', '14'],
        useWITH: 'with_a',
        pressStartToBegin: true,
        useFreeSpinsHu: 'two',
        useToPlay: true,
        useSentence: false,
        orMoreSymbols: true,
        orMoreRu: true,
        numFreeSpins: ['10'],
        hasScatters: true,
        fixedLines: false,
        numSymbols: 10,
        numSpecialSymbols: 2,
        freeSpinSpecialSymbols: ['Special_Expanding_Symbol'],
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
        hasNumFreeSpins: true,
    }

    this.speedButtonConfig = {
        desktopCoords: {
            x: null,
            y: 715,
        },

        landscapeCoords: {
            x: null,
            y: 626,
        },
    }

    this.bonusSpinsInfoConfig = {
        portraitPopUpOffsetX: 6,
        portraitPopUpOffsetY: -80,
    }

    this.freespinViewScale = 1.5

    this.hasSeparateGameNames = true
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 0

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -118, portraitOffsetY: 158 }

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0xfbe601
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x451f00
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0xf9f5c9
    this.labelsColor = 0xd88624

    this.paytableExitColor = 0x240e00
    this.bonusPopUpStrokeColor = 0xd98725

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xd88624
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xd88624
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xd88624
    this.toolTipDateSeparator = '/'

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#f2b809'
    this.gambleBackgroundBorderColor = 0xd98725
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#f9cb3e'
    this.jackpotBackgroundBorderColor = '#d98725'

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 9,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:90910'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 10 },
        { src: ['images/videos/06-0.json'], fps: 25 },
        { src: ['images/videos/07-0.json'], fps: 20 },
        { src: ['images/videos/08-0.json'], fps: 20 },
        { src: ['images/videos/09-0.json'], fps: 25 },
    ]

    this.reelImages = ['reelImages.json', 'reelImages-1.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: 0xdf3d3d },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: 0xc90404 },
        { coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5], color: 0x60bad },
        { coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177], color: 0x1189ba },
        { coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5], color: 0xc86b07 },
        { coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366], color: 0x3bb108 },
        { coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5], color: 0x4a82f3 },
        { coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1138.5, 570, 1252.5, 570], color: 0xce0089 },
        { coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411], color: 0xce52a1 },
        { coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357], color: 0xaf2dc5 },
        { coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201], color: 0x3a9e26 },
        { coords: [186, 612, 247.5, 612, 489, 375, 720, 591, 951, 378, 1191, 612, 1252.5, 612], color: 0x227ab3 },
        { coords: [186, 394.5, 516, 394.5, 720, 583.5, 925.5, 394.5, 1252.5, 394.5], color: 0x6e0cb3 },
        { coords: [186, 373.5, 493.5, 373.5, 720, 160.5, 937.5, 373.5, 1252.5, 373.5], color: 0xce00ba },
        {
            coords: [186, 211.5, 280.5, 211.5, 484.5, 594, 720, 169.5, 966, 591, 1155, 211.5, 1252.5, 211.5],
            color: 0xcba303,
        },
        {
            coords: [186, 561, 285, 561, 499.5, 175.5, 720, 592.5, 943.5, 175.5, 1152, 561, 1252.5, 561],
            color: 0xbc3500,
        },
        { coords: [186, 348, 280.5, 348, 501, 169.5, 720, 582, 943.5, 171, 1143, 348, 1252.5, 348], color: 0xa2a2a2 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine2' },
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
                { name: 'reelAccelerateSound', start: 14, duration: 3.1 },
                { name: 'bonusExpanding', start: 17, duration: 0.35 },
                { name: 'stopScatterSound1', start: 1, duration: 1.9 },
                { name: 'stopScatterSound2', start: 3, duration: 2 },
                { name: 'stopScatterSound3', start: 6, duration: 2 },
                { name: 'stopScatterSound4', start: 9, duration: 1.9 },
                { name: 'stopScatterSound5', start: 11, duration: 2 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win5', start: 0, duration: 3.6 },
                { name: 'win6', start: 4, duration: 3.4 },
                { name: 'win7', start: 8, duration: 5.4 },
                { name: 'win8', start: 14, duration: 7.7 },
                { name: 'win9', start: 22, duration: 1.6 },
                { name: 'winScatterFs', start: 24, duration: 8.8 },
                { name: 'creditAnimationSound', start: 34, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'splashIntro', start: 0, duration: 12 },
                { name: 'splashExpandImages', start: 23, duration: 0.5 },
                { name: 'splashBlink', start: 24, duration: 1.25 },
                { name: 'splashOutro', start: 13, duration: 9.4 },
            ],
        },
    ]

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
        'sv',
        'cs',
        'ka',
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
        'de',
        'el',
        'it',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'cs',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 285
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.LIpositionXLeft = 90
        this.LIpositionYLeft = 325
        this.mobileLandscapeGameNameY = 8
        this.landscapeGameNameY = 8
        this.portraitGameNameY = 197
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.flipLIOnLeftHandMode = false
        this.hasSeparateGameNames = true
        this.freespinsAnimation = {
            portrait: {
                y: 189,
            },
        }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 180,
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
        this.externalUIComponentsToHideDuringFSAnimation = {
            portrait: {
                jpBoxes: true,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
        }
        this.linesConfig = { portraitOffsetY: 228 }
    }
}

window['egtGlobal'].Config = Config
