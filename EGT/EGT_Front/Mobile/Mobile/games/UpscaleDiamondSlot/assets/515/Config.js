function Config() {
    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24
    this.reelCoordY = 81

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18
    this.portraitReelCoordY = 216

    this.portraitReelsBackgroundPosition = { x: 0, y: -3 }
    this.portraitReelBorderPosition = { x: 0, y: -3 }

    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0

    this.numImages = 9
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 7
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true

    this.coinAnimationCoef = 20
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -485
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1924
    this.LIpositionYRight = 0

    this.linesSelectActiveColor = 0x005ddc
    this.linesSelectInactiveColor = 0xb6b2ab
    this.linesSelectActiveGlowColor = 0xffffff
    this.linesSelectInactiveGlowColor = 0x000000
    this.gameNumberTimeHelpColor = 0xcff4ff
    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xadadad

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xadadad
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xadadad
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xadadad
    this.toolTipDateSeparator = '/'

    this.cardsOnTopIndexes = [7]

    this.portraitGameNameBackgroundColor = '#091c61'
    this.gambleBackgroundBorderColor = 0xadadad
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#45b6e9'
    this.jackpotBackgroundBorderColor = '#adadad'

    this.scatterConfig = [
        {
            index: 8,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', 'stop_scatter_4', 'stop_scatter_5'],
        },
    ]

    this.wildSoundsConfig = [null, 'stop_special', 'stop_special_2', 'stop_special_3']

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 20 },
        { src: ['images/videos/01-0.json'], fps: 20 },
        { src: ['images/videos/02-0.json'], fps: 20 },
        { src: ['images/videos/03-0.json'], fps: 20 },
        { src: ['images/videos/04-0.json'], fps: 20 },
        { src: ['images/videos/05-0.json'], fps: 20 },
        { src: ['images/videos/06-0.json'], fps: 20 },
        null,
        { src: ['images/videos/08-0.json'], fps: 10, shouldLoadInitially: true },
    ]
    this.expandVideo = { src: ['images/videos/D_A-0.json'], fps: 20, shouldLoadInitially: true } // Small Diamond

    this.likeADiamondTopVideos = [
        { top: { src: ['images/videos/name_A-0.json'], fps: 20, frameName: 'name_A_', shouldLoadInitially: true } }, // Start Video for 1 SpecialExpand
        { top: { src: ['images/videos/name_B-0.json'], fps: 20, frameName: 'name_B_', shouldLoadInitially: true } }, // Start Video for 2 SpecialExpands Sequential
        { top: { src: ['images/videos/name_C-0.json'], fps: 20, frameName: 'name_C_', shouldLoadInitially: true } }, // Start Video for 3 SpecialExpands
        {
            top: {
                src: ['images/videos/name_D-0.json'],
                fps: 10,
                loop: true,
                loopIndex: 21,
                frameName: 'name_D_',
                shouldLoadInitially: true,
            },
        }, //  End Video for 1 SpecialExpand
        {
            top: {
                src: ['images/videos/name_E-0.json', 'images/videos/name_E-1.json'],
                fps: 10,
                loop: true,
                loopIndex: 21,
                frameName: 'name_E_',
                shouldLoadInitially: true,
            },
        }, // End Video for 2,3 SpecialExpand
        { top: { src: ['images/videos/name_F-0.json'], fps: 20, frameName: 'name_F_', shouldLoadInitially: true } }, // Start Video for 2 SpecialExpands
    ]

    this.specialExpandVideos = [
        { src: ['images/videos/D_B-0.json'], frameName: 'diamond_B_', fps: 18, shouldLoadInitially: true }, // Big Diamond behind Top Videos
        { src: ['images/videos/splash-0.json'], fps: 20, shouldLoadInitially: true }, // SplashVideo
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        {coords: [186,384,1252.5,384], color: 0xfff221 },
        {coords: [186,186,1252.5,186], color: 0xf9af0c },
        {coords: [186,591,1252.5,591], color: 0x17e614 },
        {coords: [186,193.5,274.5,193.5,720,603,1162.5,193.5,1252.5,193.5], color: 0xdf3d3d },
        {coords: [186,601.5,274.5,601.5,720,174,1162.5,601.5,1252.5,601.5], color: 0xc90404 },
        {coords: [186,177,490.5,177,945,580.5,1252.5,580.5], color: 0x308a7 },
        {coords: [186,580.5,505.5,580.5,951,177,1252.5,177], color: 0xd84b5 },
        {coords: [186,403.5,274.5,403.5,487.5,600,966,600,1162.5,403.5,1252.5,403.5], color: 0xc86b07 },
        {coords: [186,366,274.5,366,511.5,175.5,934.5,175.5,1153.5,366,1252.5,366], color: 0x3bb108 },
        {coords: [186,166.5,258,166.5,496.5,393,940.5,393,1186.5,166.5,1252.5,166.5], color: 0x4a82f3 },
        {coords: [186,570,298.5,570,499.5,373.5,936,373.5,1137,570,1252.5,570], color: 0xce0089 },
        {coords: [186,411,294,411,486,591,943.5,175.5,1212,411,1252.5,411], color: 0xce52a1 },
        {coords: [186,357,277.5,357,499.5,177,967.5,591,1198.5,357,1252.5,357], color: 0xaf2dc5 },
        {coords: [186,201,303,201,493.5,382.5,720,166.5,942,384,1141.5,201,1252.5,201], color: 0x3a9e26 },
        {coords: [186,610.5,247.5,610.5,487.5,375,720,591,951,378,1191,610.5,1252.5,610.5], color: 0x227ab3 },
        {coords: [186,394.5,516,394.5,720,583.5,925.5,394.5,1252.5,394.5], color: 0x6e0cb3 },
        {coords: [186,373.5,493.5,373.5,720,160.5,937.5,373.5,1252.5,373.5], color: 0xce00ba },
        {coords: [186,211.5,280.5,211.5,484.5,594,720,169.5,966,591,1155,211.5,1252.5,211.5], color: 0xcba303 },
        {coords: [186,561,285,561,499.5,175.5,720,592.5,943.5,175.5,1152,561,1252.5,561], color: 0xbc3500 },
        {coords: [186,348,280.5,348,501,169.5,720,582,943.5,171,1143,348,1252.5,348], color: 0xa2a2a2 }
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine2' },
        { card: 4, name: 'fullLine3' },
        { card: 5, name: 'fullLine3' },
        { card: 6, name: 'fullLine4' },
        { card: 7, name: 'fullLine5' },
        { card: 8, name: 'fullLine3' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stop_scatter_1', start: 0, duration: 0.674 },
                { name: 'stop_scatter_2', start: 1, duration: 0.739 },
                { name: 'stop_scatter_3', start: 2, duration: 0.686 },
                { name: 'stop_scatter_4', start: 3, duration: 0.663 },
                { name: 'stop_scatter_5', start: 4, duration: 0.924 },
                { name: 'stop_special', start: 5, duration: 0.759 },
                { name: 'stop_special_2', start: 6, duration: 0.731 },
                { name: 'stop_special_3', start: 7, duration: 0.96 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2.505 },
                { name: 'win1', start: 3, duration: 2.563 },
                { name: 'win2', start: 6, duration: 2.461 },
                { name: 'win3', start: 9, duration: 3.045 },
                { name: 'win4', start: 13, duration: 2.941 },
                { name: 'win5', start: 16, duration: 1.93 },
                { name: 'win6', start: 18, duration: 5.813 },
                { name: 'win8', start: 24, duration: 4.19 },
                { name: 'winScatterFs', start: 24, duration: 4.19 },
                { name: 'bg_special', start: 29, duration: 2.981 },
                { name: 'creditAnimationSound', start: 33, duration: 10 },
            ],
        },
    ]

    this.helpLanguages = [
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
        'hu',
        'sv',
        'cs',
        'de',
        'uk',
        'ka',
        'pt-BR'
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
        'it',
        'da',
        'hu',
        'sv',
        'cs',
        'de',
        'uk',
        'ka',
        'pt-BR',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
        this.portraitGameNameY = 210
        this.landscapeGameNameY = 7
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 286.5
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 1, y: 282 }
        this.landscapeReelBorderPosition = { x: 164, y: 72 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
            portraitOffsetY: 180,
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
