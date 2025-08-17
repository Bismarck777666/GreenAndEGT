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
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '38', '13', '14'],
        useWith: true,
        useToPlay: true,
        numScatters: ['3'],
        numFreeSpins: ['10'],
        numExtraFreeSpins: ['5'],
        freeSpinsMultiplier: 2,
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
        hasNumFreeSpins: true,
        orMoreSymbols: true,
        useFreeSpinsHu: 'one',
        useFS: true,
    }

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 5, 10, 20, 25]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.restoreReels = false
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.mobileLandscapeGameNameScale = 1

    this.freespinViewScale = 1.5
    this.freespinViewPositionYPortrait = 140

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.linesSelectActiveColor = 0xf1fe1e
    this.linesSelectInactiveColor = 0xfefefe
    this.linesSelectActiveGlowColor = 0x120456
    this.linesSelectInactiveGlowColor = 0x01060f

    this.bonusPopUpStrokeColor = 0xffc20d

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xfab82a
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xfab82a
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xfab82a

    this.portraitGameNameBackgroundColor = '#5e0000'
    this.gambleBackgroundBorderColor = 0xfab82a
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#fab82a'
    this.jackpotBackgroundBorderColor = '#fab82a'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            freespinMinCountInFs: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 13,
            freespinSound: 'win13',
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', 'stop_scatter_4', 'stop_scatter_5'],
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10 },
        { src: ['images/videos/01-0.json'], fps: 10 },
        { src: ['images/videos/02-0.json'], fps: 10 },
        { src: ['images/videos/03-0.json'], fps: 10 },
        { src: ['images/videos/04-0.json'], fps: 10 },
        { src: ['images/videos/05-0.json'], fps: 10 },
        { src: ['images/videos/06-0.json'], fps: 10 },
        { src: ['images/videos/07-0.json'], fps: 10 },
        { src: ['images/videos/08-0.json'], fps: 10 },
        { src: ['images/videos/09-0.json'], fps: 10 },
        { src: ['images/videos/10-0.json'], fps: 10 },
        { src: ['images/videos/11-0.json'], fps: 10 },
        { src: ['images/videos/12-0.json'], fps: 10 },
        { src: ['images/videos/13-0.json'], fps: 10 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: 0xfff221 },
        { coords: [186, 186, 1252.5, 186], color: 0xf9af0c },
        { coords: [186, 591, 1252.5, 591], color: 0x17e614 },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: 0xdf3d3d },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: 0xc90404 },
        { coords: [186, 177, 490.5, 177, 945, 580.5, 1252.5, 580.5], color: 0x308a7 },
        { coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177], color: 0xd84b5 },
        { coords: [186, 403.5, 274.5, 403.5, 487.5, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5], color: 0xc86b07 },
        { coords: [186, 366, 274.5, 366, 511.5, 175.5, 934.5, 175.5, 1153.5, 366, 1252.5, 366], color: 0x3bb108 },
        { coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5], color: 0x4a82f3 },
        { coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1137, 570, 1252.5, 570], color: 0xce0089 },
        { coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411], color: 0xce52a1 },
        { coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357], color: 0xaf2dc5 },
        { coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201], color: 0x3a9e26 },
        {
            coords: [186, 610.5, 247.5, 610.5, 487.5, 375, 720, 591, 951, 378, 1191, 610.5, 1252.5, 610.5],
            color: 0x227ab3,
        },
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
        { coords: [186, 417, 285, 417, 483, 601.5, 720, 180, 966, 601.5, 1143, 417, 1252.5, 417], color: 0xdc9314 },
        { coords: [186, 159, 499.5, 159, 720, 579, 945, 159, 1251, 159], color: 0xc71c5 },
        { coords: [186, 616.5, 480, 616.5, 720, 186, 969, 616.5, 1251, 616.5], color: 0x692ec1 },
        { coords: [186, 217.5, 276, 217.5, 483, 606, 967.5, 606, 1159.5, 217.5, 1251, 217.5], color: 0x30b337 },
        { coords: [186, 552, 279, 552, 490.5, 169.5, 951, 169.5, 1156.5, 552, 1251, 552], color: 0xf60d76 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine1' },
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
                { name: 'reelAccelerateSound', start: 5, duration: 2.04 },
                { name: 'stop_scatter_1', start: 0, duration: 0.5 },
                { name: 'stop_scatter_2', start: 1, duration: 0.57 },
                { name: 'stop_scatter_3', start: 2, duration: 0.53 },
                { name: 'stop_scatter_4', start: 3, duration: 0.53 },
                { name: 'stop_scatter_5', start: 4, duration: 0.61 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 0, duration: 3 },
                { name: 'win7', start: 4, duration: 2.62 },
                { name: 'win8', start: 7, duration: 3 },
                { name: 'win9', start: 11, duration: 6 },
                { name: 'win10', start: 18, duration: 6.58 },
                { name: 'win11', start: 25, duration: 6.17 },
                { name: 'win12', start: 32, duration: 2.56 },
                { name: 'win13', start: 35, duration: 8.1 },
                { name: 'creditAnimationSound', start: 45, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'outroSound', start: 15, duration: 9.65 },
                { name: 'retriggerSound', start: 9, duration: 4.86 },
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
        'pt-BR',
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
        'el',
        'de',
        'hr',
        'de',
        'uk',
        'it',
        'da',
        'hu',
        'cs',
        'sv',
        'pt-BR',
        'ka',
    ]
    this.freespinLanguages = [
        'en',
        'ru',
        'el',
        'bg',
        'es',
        'fr',
        'nl',
        'mk',
        'pt',
        'ro',
        'de',
        'uk',
        'it',
        'hr',
        'da',
        'hu',
        'cs',
        'sv',
        'ka',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitBackground = 'portraitBackground.png'
    this.hasSeparateGameNames = true
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.landscapeReelBorderPosition = { x: 0, y: 0 }
    this.portraitReelBorderPosition = { x: 0, y: 0 }
    this.portraitGameNameY = 0
    this.mobileLandscapeGameNameY = 0
    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 158 }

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
        this.portraitGameNameY = 213
        this.landscapeGameNameY = 15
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -11,
                y: 189,
            },
        }

        this.externalUIComponentsToHideDuringFSAnimation = {
            landscape: {
                jpBoxes: false,
                infoline: false,
                buttons: false,
                playerInfo: false,
            },
            portrait: {
                jpBoxes: false,
                infoline: false,
                buttons: false,
                playerInfo: false,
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
