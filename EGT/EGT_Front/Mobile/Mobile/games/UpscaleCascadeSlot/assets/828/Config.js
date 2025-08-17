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
            return TweenMax.to(masks, 0.8, { pixi: { scaleX: 0.001, scaleY: 0.001 }, ease: Linear.easeNone })
        },
    }

    this.reelWidth = 198
    this.reelHeight = 594
    this.reelSpacing = 24

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.hasSeparateBackgrounds = true

    this.freespinsAnimation = {
        portrait: {
            x: -11,
            y: 141,
        },
    }

    this.helpParams = {
        introIds: ['1', '4', '8', '9'],
        cascadeGame: 'default',
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '8', '6', '5'],
        freeSpinIds: ['4', '20', '5', '7', '8', '9', '10', '11', '21', '13', '14'],
        hasMultiplier: false,
        notMultiplied: true,
        hasNumFreeSpins: true,
        useFreeSpinsHu: 'one',
        numFreeSpins: [7],
        fixedScatters: true,
        numScatters: ['3'],
        hasScatters: true,
        fixedLines: false,
        numSymbols: 11,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        useToPlay: true,
        useFS: true,
        cannotRetriggered: true,
        orFreeSpins: true,
        orWhich: true,
    }

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 10, 15, 20, 25]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = true

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xf2ee89
    this.linesSelectInactiveColor = 0xb5b1aa
    this.linesSelectActiveGlowColor = 0x312c00
    this.linesSelectInactiveGlowColor = 0x312c00
    this.gameNumberTimeHelpColor = 0xfff3bb
    this.labelsColor = 0xe7d26c
    this.paytableExitColor = 0x240e00
    this.bonusPopUpStrokeColor = 0xe8d36d

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xe7d26c
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xe7d26c
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xe7d26c
    this.toolTipDateSeparator = '/'

    this.freespinViewScale = 1.5

    this.portraitGameNameBackgroundColor = '#09290d'
    this.gambleBackgroundBorderColor = 0xe8d36d
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#23471f'
    this.jackpotBackgroundBorderColor = '#e8d36d'

    this.scatterConfig = [
        {
            index: 10,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, true, true, false, false],
            freespinSound: 'winScatterFs',
            freespinVideoIndex: 10,
            stopSounds: ['stop_scatter_1', 'stop_scatter_2', 'stop_scatter_3', null, null],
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
        { src: ['images/videos/10-0.json'], fps: 10, loopIndex: 22 },
    ]

    this.hideVideoConfig = { src: ['images/videos/disappear-0.json'], fps: 20 }

    this.reelImages = ['reelImages.json']
    this.chanceOfMaxWinProbability = '1:28238058848563200'

    this.linesCoords = [
        { coords: [186, 384, 1252.5, 384], color: '0xfff221' },
        { coords: [186, 186, 1252.5, 186], color: '0xf9af0c' },
        { coords: [186, 591, 1252.5, 591], color: '0x17e614' },
        { coords: [186, 193.5, 274.5, 193.5, 720, 603, 1162.5, 193.5, 1252.5, 193.5], color: '0xdf3d3d' },
        { coords: [186, 601.5, 274.5, 601.5, 720, 174, 1162.5, 601.5, 1252.5, 601.5], color: '0xc90404' },
        { coords: [186, 177, 490.5, 177, 945, 580.5, 1252.5, 580.5], color: '0x308a7' },
        { coords: [186, 580.5, 505.5, 580.5, 951, 177, 1252.5, 177], color: '0xd84b5' },
        { coords: [186, 403.5, 274.5, 403.5, 487.5, 600, 966, 600, 1162.5, 403.5, 1252.5, 403.5], color: '0xc86b07' },
        { coords: [186, 366, 274.5, 366, 511.5, 175.5, 934.5, 175.5, 1153.5, 366, 1252.5, 366], color: '0x3bb108' },
        { coords: [186, 166.5, 258, 166.5, 496.5, 393, 940.5, 393, 1186.5, 166.5, 1252.5, 166.5], color: '0x4a82f3' },
        { coords: [186, 570, 298.5, 570, 499.5, 373.5, 936, 373.5, 1137, 570, 1252.5, 570], color: '0xce0089' },
        { coords: [186, 411, 294, 411, 486, 591, 943.5, 175.5, 1212, 411, 1252.5, 411], color: '0xce52a1' },
        { coords: [186, 357, 277.5, 357, 499.5, 177, 967.5, 591, 1198.5, 357, 1252.5, 357], color: '0xaf2dc5' },
        {
            coords: [186, 201, 303, 201, 493.5, 382.5, 720, 166.5, 942, 384, 1141.5, 201, 1252.5, 201],
            color: '0x3a9e26',
        },
        {
            coords: [186, 610.5, 247.5, 610.5, 487.5, 375, 720, 591, 951, 378, 1191, 610.5, 1252.5, 610.5],
            color: '0x227ab3',
        },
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
        { coords: [186, 417, 285, 417, 483, 601.5, 720, 180, 966, 601.5, 1143, 417, 1252.5, 417], color: '0xdc9314' },
        { coords: [186, 159, 499.5, 159, 720, 579, 945, 159, 1251, 159], color: '0xc71c5' },
        { coords: [186, 616.5, 480, 616.5, 720, 186, 969, 616.5, 1251, 616.5], color: '0x692ec1' },
        { coords: [186, 217.5, 276, 217.5, 483, 606, 967.5, 606, 1159.5, 217.5, 1251, 217.5], color: '0x30b337' },
        { coords: [186, 552, 279, 552, 490.5, 169.5, 951, 169.5, 1156.5, 552, 1251, 552], color: '0xf60d76' },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine2' },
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
                { name: 'reelAccelerateSound', start: 9, duration: 2.042 },
                { name: 'disappearSound', start: 12, duration: 1 },
                { name: 'stop_scatter_1', start: 0, duration: 1.3 },
                { name: 'stop_scatter_2', start: 2, duration: 1.3 },
                { name: 'stop_scatter_3', start: 4, duration: 1.27 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win4', start: 0, duration: 4.4 },
                { name: 'win5', start: 5, duration: 5.6 },
                { name: 'win6', start: 11, duration: 3.3 },
                { name: 'win7', start: 15, duration: 2.9 },
                { name: 'win8', start: 19, duration: 5.4 },
                { name: 'win9', start: 25, duration: 4.8 },
                { name: 'winScatterFs', start: 31, duration: 8.2 },
                { name: 'creditAnimationSound', start: 40, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'introSound', start: 9, duration: 7 },
                { name: 'outroSound', start: 17, duration: 5.5 },
            ],
        },
    ]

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
        'mk',
        'hr',
        'ka',
        'pt-BR',
        'tr',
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
        'de',
        'cs',
        'it',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'tr',
        'sk',
        'pt-BR',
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
        'cs',
        'el',
        'it',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'tr',
        'sk',
        'pt-BR',
    ]

    this.hasResponsivePaytableLayout = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.portraitGameNameY = 123
    this.landscapeGameNameY = -15
    this.mobileLandscapeGameNameY = -15
    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 160 }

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
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitBackground = 'background_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 76 }
        this.landscapeReelsBackgroundPosition = { x: 164, y: 76 }
        this.portraitGameNameY = 169
        this.landscapeGameNameY = 0
        this.mobileLandscapeGameNameY = 0
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: -1, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.shouldDisplayGameNameAboveGamble = true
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -14,
                y: 188,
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
