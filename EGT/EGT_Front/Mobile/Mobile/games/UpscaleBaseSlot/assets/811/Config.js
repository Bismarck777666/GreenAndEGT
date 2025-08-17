function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.reelCoordX = 177
    this.reelCoordY = 82

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        freeSpinIds: ['4', '5', '7', '8', '9', '10', '11', '13', '14'],
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        hasNumFreeSpins: true,
        numScatters: ['3'],
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
        useFreeSpinsHu: 'one',
        useToPlay: true,
    }

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 11
    this.linesCount = [1, 3, 5, 7, 10]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.restoreReels = false
    this.androidSelectedElements = ['#PaytableContent .arrowImage']

    this.coinAnimationCoef = 15

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true

    this.mobileLandscapeGameNameScale = 1

    this.freespinViewScale = 1.5
    this.freespinViewPositionYPortrait = 140

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.linesSelectActiveColor = 0x55f201
    this.linesSelectInactiveColor = 0xb6b2ab
    this.linesSelectActiveGlowColor = 0x2105cc
    this.linesSelectInactiveGlowColor = 0x01060f
    this.bonusPopUpStrokeColor = 0xf0ac18

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xe7d271
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe7d271
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xe7d271

    this.portraitGameNameBackgroundColor = '#471401'
    this.gambleBackgroundBorderColor = 0xd79a1f
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#fb7b00'
    this.jackpotBackgroundBorderColor = '#e6ab45'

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
        { src: ['images/videos/09-0.json'], fps: 15 },
        { src: ['images/videos/10-0.json'], fps: 15 },
        { src: ['images/videos/11-0.json'], fps: 23.6 },
        { src: ['images/videos/12-0.json'], fps: 16 },
        { src: ['images/videos/13-0.json'], fps: 15 },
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
                { name: 'reelAccelerateSound', start: 1, duration: 2.04 },
                { name: 'stopScatterSound', start: 0, duration: 0.6 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 11, duration: 3.2 },
                { name: 'win1', start: 0, duration: 3.01 },
                { name: 'win2', start: 8, duration: 2 },
                { name: 'win3', start: 4, duration: 3 },
                { name: 'win4', start: 25, duration: 2 },
                { name: 'win5', start: 21, duration: 3.26 },
                { name: 'win6', start: 18, duration: 2.7 },
                { name: 'win7', start: 15, duration: 2.7 },
                { name: 'win8', start: 40, duration: 3.41 },
                { name: 'win9', start: 28, duration: 5.2 },
                { name: 'win10', start: 34, duration: 5.1 },
                { name: 'win11', start: 44, duration: 5.95 },
                { name: 'win12', start: 51, duration: 4.1 },
                { name: 'winScatterFs', start: 56, duration: 9.6 },
                { name: 'creditAnimationSound', start: 66, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'outroSound', start: 9, duration: 7.35 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            selectSpriteImagePositionY: 140,
            reelSpriteWithPaddingHeight: 84.5,
            reelsSpritesPaddingTop: 240,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'ru',
        'el',
        'de',
        'it',
        'uk',
        'hr',
        'cs',
        'da',
        'mk',
        'sv',
        'nl',
        'fr',
        'hu',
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
        'el',
        'de',
        'hr',
        'it',
        'uk',
        'da',
        'hu',
        'cs',
        'sv',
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
        'el',
        'de',
        'it',
        'uk',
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
    this.portraitReelCoordY = 220
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 158 }
    this.portraitGameNameY = 0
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
        this.mobileLandscapeGameNameY = 25
        this.portraitGameNameY = 242
        this.landscapeGameNameY = 25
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
