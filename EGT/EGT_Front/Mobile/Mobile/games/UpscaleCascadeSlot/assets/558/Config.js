function Config() {
    var self = this
    this.functions = {
        createMask: function (scale) {
            const cardWidth = self.reelWidth * scale
            const cardHeight = (self.reelHeight / self.numReelCards) * scale
            const mask = new PIXI.Graphics()
            mask.beginFill(0xff0000)
            mask.drawCircle(0, 0, Math.sqrt(cardWidth * cardWidth + cardHeight * cardHeight) / 2)
            mask.endFill()

            return mask
        },

        maskTween: function (masks) {
            return TweenMax.to(masks, 0.001, { pixi: { scaleX: 0.00001, scaleY: 0.001 }, ease: Linear.easeNone })
        },
    }

    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.reelCoordX = 178.5
    this.reelCoordY = 84

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.helpParams = {
        rulesIds: ['1', '2', '18', '6', '5'],
        hasCascades: true,
        freeSpinIds: [],
        introIds: ['1', '4', '8', '9'],
        cascadeGame: 'definedCascades',
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        numCascades: 10,
        numFreeSpins: [],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true
    this.hasFreespins = false
    this.hasMultiplierImages = true
    this.isSingleMultiplierImage = false
    this.isScatterMultiplierIgnored = false

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0xffee3f
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xed2300
    this.linesSelectInactiveGlowColor = 0x14321b
    this.bonusPopUpStrokeColor = 0xde7b25

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xde7a24
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xde7a24
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xde7a24

    this.portraitReelCoordX = 10.5

    this.infoLineConfig = {
        desktop: { linePositionY: 687 },
        landscape: { linePositionY: 683 },
        portrait: { linePositionY: 658 },
        portraitInfoLineCoordY: 660,
    }

    this.hasSeparateGameNames = true
    this.landscapeGameName = 'gameName.png'
    this.portraitGameNameBackgroundColor = '#650000'
    this.gambleBackgroundBorderColor = 0xde7b25
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#880200'
    this.jackpotBackgroundBorderColor = '#de7b25'

    this.scatterConfig = [
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', 'stop_scatter_4', 'stop_scatter_5'],
        },
    ]

    this.chanceOfMaxWinProbability = '1:53192'

    this.reelVideos = [
        { src: ['images/videos/00.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/01.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/02.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/03.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/04.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/05.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/06.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/07.json'], fps: 20, loopIndex: 15 },
        { src: ['images/videos/08.json'], fps: 20, loopIndex: 15 },
        {
            top: {
                src: ['images/videos/09top-0.json', 'images/videos/09top-1.json'],
                fps: 20,
            },
        },
        { src: ['images/videos/10-0.json'], fps: 20, loopIndex: 15 },
    ]
    this.expandVideo = { src: ['images/videos/expand-0.json'], fps: 20 }

    this.hideVideoConfig = { src: ['images/videos/disappear-0.json'], fps: 20 }

    this.reelImages = ['reelImages1-1.json', 'reelImages2-1.json']

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: '0xfff221' },
        { coords: [186, 186, 1252.5, 186], color: '0xf9af0c' },
        { coords: [186, 591, 1252.5, 591], color: '0x17e614' },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: '0xdf3d3d' },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: '0xc90404' },
        { coords: [186, 177, 490.5, 177, 946.5, 580.5, 1252.5, 580.5], color: '0x60bad' },
        { coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177], color: '0x1189ba' },
        { coords: [186, 403.5, 274.5, 403.5, 489, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5], color: '0xc86b07' },
        { coords: [186, 366, 274.5, 366, 511.5, 175.5, 936, 175.5, 1153.5, 366, 1252.5, 366], color: '0x3bb108' },
        { coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5], color: '0x4a82f3' },
        { coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1138.5, 570, 1252.5, 570], color: '0xce0089' },
        { coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411], color: '0xce52a1' },
        { coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357], color: '0xaf2dc5' },
        {
            coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201],
            color: '0x3a9e26',
        },
        { coords: [186, 612, 247.5, 612, 489, 375, 720, 591, 951, 378, 1191, 612, 1252.5, 612], color: '0x227ab3' },
        { coords: [186, 394.5, 516, 394.5, 720, 583.5, 925.5, 394.5, 1252.5, 394.5], color: '0x6e0cb3' },
        { coords: [186, 373.5, 493.5, 373.5, 720, 160.5, 937.5, 373.5, 1252.5, 373.5], color: '0xce00ba' },
        {
            coords: [186, 211.5, 280.5, 211.5, 484.5, 594, 720, 169.5, 966, 591, 1155, 211.5, 1252.5, 211.5],
            color: '0xcba303',
        },
        {
            coords: [186, 561, 285, 561, 499.5, 175.5, 720, 592.5, 943.5, 175.5, 1152, 561, 1252.5, 561],
            color: '0xbc3500',
        },
        { coords: [186, 348, 280.5, 348, 501, 169.5, 720, 582, 943.5, 171, 1143, 348, 1252.5, 348], color: '0xa2a2a2' },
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
        { card: 8, name: 'fullLine4' },
        { card: 9, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 11, duration: 2.04 },
                { name: 'stop_scatter_1', start: 0, duration: 0.679 },
                { name: 'stop_scatter_2', start: 1, duration: 0.68 },
                { name: 'stop_scatter_3', start: 2, duration: 0.679 },
                { name: 'stop_scatter_4', start: 3, duration: 0.681 },
                { name: 'stop_scatter_5', start: 4, duration: 0.674 },
                { name: 'stopWildSound', start: 5, duration: 0.49 },
                { name: 'disappearSound', start: 6, duration: 0.752 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.835 },
                { name: 'win1', start: 2, duration: 1.762 },
                { name: 'win2', start: 4, duration: 2.069 },
                { name: 'win3', start: 7, duration: 3.515 },
                { name: 'win4', start: 11, duration: 2.528 },
                { name: 'win5', start: 14, duration: 3.591 },
                { name: 'win6', start: 18, duration: 4.43 },
                { name: 'win7', start: 23, duration: 1.378 },
                { name: 'win8', start: 25, duration: 2.649 },
                { name: 'win10', start: 30, duration: 5.476 },
                { name: 'expandSound', start: 28, duration: 1.705 },
                { name: 'creditAnimationSound', start: 36, duration: 10.0 },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'de',
        'ro',
        'es',
        'pt',
        'it',
        'cs',
        'ru',
        'el',
        'nl',
        'fr',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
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
        'it',
        'pt',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'cs',
        'sv',
        'ka',
        'fi',
        'tr',
        'sk',
        'pt-BR',
        'sl',
    ]

    this.useStaticImageForWildExpandDuringTurboSpin = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod

    this.portraitBackground = 'background_Portrait.png'
    this.portraitGameName = 'gameNamePortrait.png'

    this.gambleConfig = {
        offsetY: -26,
        portraitOffsetY: 114,
    }

    this.landscapeReelsBackgroundPosition = { x: 2, y: 2 }
    this.landscapeReelBorderPosition = { x: 1.5, y: 0 }

    this.portraitReelsBackgroundPosition = { x: 1.5, y: 0 }
    this.portraitReelBorderPosition = { x: 1.5, y: 0 }

    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.mobileLandscapeGameNameY = 2
    this.portraitGameNameY = 2

    this.linesConfig = {
        portraitOffsetY: 158,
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
        this.LIpositionYLeft = 315
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 315
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 0, y: 281 }
        this.landscapeReelBorderPosition = { x: 158, y: 73 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 1
        this.portraitGameNameY = 189
        this.landscapeGameNameY = 1
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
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
