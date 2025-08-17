function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        pressStartToBegin: true,
        hasMultiplier: true,
        fixedScatters: true,
        useMultiplier: 'multipliedBy',
        useFreeSpinsHu: 'two',
        numScatters: ['3', '4', '5'],
        numFreeSpins: ['15', '20', '25'],
        hasNumFreeSpins: true,
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 20

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.freespinViewScale = 1.5

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.mobileLandscapeGameNameScale = 1

    this.linesSelectActiveColor = 0xfe7801
    this.linesSelectInactiveColor = 0xb4adad
    this.linesSelectActiveGlowColor = 0x460101
    this.linesSelectInactiveGlowColor = 0x282128

    this.bonusPopUpStrokeColor = 0xbf8816

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xbf8816
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xbf8816
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xbf8816

    this.portraitGameNameBackgroundColor = '#36898a'
    this.gambleBackgroundBorderColor = 0xbf8816
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#4c3a16'
    this.jackpotBackgroundBorderColor = '#bf8816'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 13,
            freespinSound: 'win13',
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', 'stop_scatter_4', 'stop_scatter_5'],
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 24 },
        { src: ['images/videos/01-0.json'], fps: 24 },
        { src: ['images/videos/02-0.json'], fps: 24 },
        { src: ['images/videos/03-0.json'], fps: 24 },
        { src: ['images/videos/04-0.json'], fps: 24 },
        { src: ['images/videos/05-0.json'], fps: 24 },
        { src: ['images/videos/06-0.json'], fps: 24 },
        { src: ['images/videos/07-0.json'], fps: 24 },
        { src: ['images/videos/08-0.json'], fps: 24 },
        { src: ['images/videos/09-0.json'], fps: 24 },
        { src: ['images/videos/10-0.json'], fps: 24 },
        { src: ['images/videos/11-0.json'], fps: 12 },
        { src: ['images/videos/12-0.json'], fps: 24 },
        { src: ['images/videos/13-0.json'], fps: 12 },
    ]

    this.reelImages = ['reelImages.json']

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
            coords: [186, 177, 490.5, 177, 945, 580.5, 1252.5, 580.5],
            color: '0x308a7',
        },
        {
            coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177],
            color: '0xd84b5',
        },
        {
            coords: [186, 403.5, 274.5, 403.5, 487.5, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5],
            color: '0xc86b07',
        },
        {
            coords: [186, 366, 274.5, 366, 511.5, 175.5, 934.5, 175.5, 1153.5, 366, 1252.5, 366],
            color: '0x3bb108',
        },
        {
            coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5],
            color: '0x4a82f3',
        },
        {
            coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1137, 570, 1252.5, 570],
            color: '0xce0089',
        },
        {
            coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411],
            color: '0xce52a1',
        },
        {
            coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357],
            color: '0xaf2dc5',
        },
        {
            coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201],
            color: '0x3a9e26',
        },
        {
            coords: [186, 610.5, 247.5, 610.5, 487.5, 375, 720, 591, 951, 378, 1191, 610.5, 1252.5, 610.5],
            color: '0x227ab3',
        },
        {
            coords: [186, 394.5, 516, 394.5, 720, 583.5, 925.5, 394.5, 1252.5, 394.5],
            color: '0x6e0cb3',
        },
        {
            coords: [186, 373.5, 493.5, 373.5, 720, 160.5, 937.5, 373.5, 1252.5, 373.5],
            color: '0xce00ba',
        },
        {
            coords: [186, 211.5, 280.5, 211.5, 484.5, 594, 720, 169.5, 966, 591, 1155, 211.5, 1252.5, 211.5],
            color: '0xcba303',
        },
        {
            coords: [186, 561, 285, 561, 499.5, 175.5, 720, 592.5, 943.5, 175.5, 1152, 561, 1252.5, 561],
            color: '0xbc3500',
        },
        {
            coords: [186, 348, 280.5, 348, 501, 169.5, 720, 582, 943.5, 171, 1143, 348, 1252.5, 348],
            color: '0xa2a2a2',
        },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine2' },
        { card: 7, name: 'fullLine2' },
        { card: 8, name: 'fullLine3' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
        { card: 11, name: 'fullLine4' },
        { card: 12, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 6, duration: 2.04 },
                { name: 'stop_scatter_1', start: 0, duration: 0.49 },
                { name: 'stop_scatter_2', start: 1, duration: 0.56 },
                { name: 'stop_scatter_3', start: 2, duration: 0.53 },
                { name: 'stop_scatter_4', start: 3, duration: 0.52 },
                { name: 'stop_scatter_5', start: 4, duration: 0.6 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 6, duration: 5.1 },
                { name: 'win7', start: 0, duration: 5.2 },
                { name: 'win8', start: 24, duration: 4.89 },
                { name: 'win9', start: 12, duration: 5.12 },
                { name: 'win10', start: 18, duration: 5.35 },
                { name: 'win11', start: 30, duration: 3.85 },
                { name: 'win12', start: 35, duration: 3.26 },
                { name: 'win13', start: 39, duration: 4.9 },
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
                { name: 'outroSound', start: 9, duration: 7.75 },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'ru',
        'el',
        'it',
        'da',
        'sv',
        'cs',
        'de',
        'hr',
        'fr',
        'nl',
        'hu',
        'mk',
        'uk',
        'ka',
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
        'el',
        'hr',
        'da',
        'it',
        'de',
        'hu',
        'cs',
        'sv',
        'uk',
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
        'el',
        'hr',
        'it',
        'da',
        'de',
        'hu',
        'uk',
        'cs',
        'sv',
        'ka',
        'sk',
    ]
    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod

    this.portraitReelCoordY = 213
    this.portraitBackground = 'portraitBackground.png'
    this.hasSeparateGameNames = true
    this.portraitGameNameY = -4
    this.portraitReelsBackgroundPosition = { x: 0, y: -6 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }
    this.mobileLandscapeGameNameY = -4
    this.gambleConfig = {
        height: 614,
        width: 1278,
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
        this.portraitReelBorderPosition = { x: 7, y: 286 }
        this.landscapeReelBorderPosition = { x: 173, y: 78 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 15
        this.portraitGameNameY = 215
        this.landscapeGameNameY = 15
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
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
