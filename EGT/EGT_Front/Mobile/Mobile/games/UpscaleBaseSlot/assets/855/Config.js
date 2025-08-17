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
        specialSymbolsCase: 'oneIsTwoAre',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        useFreeSpinsHu: 'one',
        orMoreSymbols: true,
        useWith: true,
        useFS: true,
        hasNumFreeSpins: true,
        hasMultiplier: 'multipliedBy',
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 4,
        specialSymbols: ['Wild', 'Scatter', 'Extra_Wild'],
        numScatters: ['3'],
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
    }

    this.numImages = 15
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = 15

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.freespinViewScale = 1.5
    this.freespinViewPositionYPortrait = 141

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.mobileLandscapeGameNameScale = 1

    this.linesSelectActiveColor = 0xffffff
    this.linesSelectInactiveColor = 0xb4adad
    this.linesSelectActiveGlowColor = 0x000f29
    this.linesSelectInactiveGlowColor = 0x282128
    this.bonusPopUpStrokeColor = 0x045c9a

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0x045c9a
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0x045c9a
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0x045c9a

    this.portraitGameNameBackgroundColor = '#5dadf6'
    this.gambleBackgroundBorderColor = 0x045c9a
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#0083a3'
    this.jackpotBackgroundBorderColor = '#045c9a'

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 15,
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
        { src: ['images/videos/14-0.json'], fps: 10 },
        { src: ['images/videos/15-0.json'], fps: 10 },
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

    this.fullLineSounds = []

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 1, duration: 2.05 },
                { name: 'stopScatterSound', start: 0, duration: 0.37 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 4, duration: 3.93 },
                { name: 'win7', start: 0, duration: 3.1 },
                { name: 'win8', start: 9, duration: 6.64 },
                { name: 'win9', start: 17, duration: 5.15 },
                { name: 'win10', start: 23, duration: 5.8 },
                { name: 'win11', start: 30, duration: 1.52 },
                { name: 'win12', start: 32, duration: 4.5 },
                { name: 'win13', start: 30, duration: 1.52 },
                { name: 'win14', start: 30, duration: 1.52 },
                { name: 'winScatterFs', start: 37, duration: 8.67 },
                { name: 'creditAnimationSound', start: 47, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'introSound', start: 9, duration: 9.26 },
                { name: 'outroSound', start: 19, duration: 9.2 },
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
        'hr',
        'it',
        'da',
        'de',
        'hu',
        'el',
        'sv',
        'cs',
        'uk',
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
        'hr',
        'it',
        'da',
        'el',
        'de',
        'hu',
        'sv',
        'cs',
        'uk',
        'ka',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitReelCoordY = 213
    this.portraitBackground = 'portraitBackground.png'
    this.hasSeparateGameNames = true
    this.portraitGameNameY = -4
    this.portraitReelsBackgroundPosition = { x: 0, y: -6 }
    this.portraitReelBorderPosition = { x: 0, y: -6 }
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
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 10
        this.portraitGameNameY = 214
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
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
