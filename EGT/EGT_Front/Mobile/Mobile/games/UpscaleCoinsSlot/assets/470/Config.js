function Config() {
    this.reelCoordX = 305
    this.reelCoordY = 159
    this.reelWidth = 192
    this.reelHeight = 576
    this.reelSpacing = 15

    this.isUsingGradientMask = true
    this.reelMaskAdditionalHeight = 20
    this.landscapeMaskOffsetY = -84
    this.portraitMaskOffsetY = -64

    this.portraitReelWidth = 148
    this.portraitReelSpacing = 10
    this.portraitReelCoordX = 87
    this.portraitReelCoordY = 256

    this.portraitReelsScaleFactor = 0.7681159420289855

    this.speedButtonConfig = {
        desktopCoords: {
            x: null,
            y: 706,
        },

        landscapeCoords: {
            x: null,
            y: 621,
        },
    }

    this.gambleConfig = {
        portraitOffsetY: 98,
    }

    this.nudgeDurations = [0.2, 0.25, 0.3, 0.35]
    this.shouldHideTheLowerGuardingSymbols = true

    this.numImages = 10
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 6
    this.linesCount = [1, 20, 30, 50, 100]
    this.fixedLinesCount = true
    this.hasFreespins = false
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.hasLinesIndicatorForBothSides = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.LIpositionXLeft = -455
    this.LIpositionYLeft = -17
    this.LIpositionXRight = 1894
    this.LIpositionYRight = -17

    this.desktopGameNameScale = 1
    this.mobileLandscapeGameNameScale = 1
    this.landscapeGameNameY = 4
    this.mobileLandscapeGameNameY = -3
    this.portraitGameNameY = 132

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'backgroundPortrait.png'
    this.portraitBackgroundY = 0

    this.lastReelTopRotationSpeed = 60
    this.lastReelStopBouncePercent = 10

    this.linesSelectActiveColor = 0xffffff
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0x282128
    this.linesSelectInactiveGlowColor = 0x000000
    this.gameNumberTimeHelpColor = 0xdc54e8
    this.labelsColor = 0xec49ff
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xec49ff

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xec49ff
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xec49ff
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xec49ff
    this.toolTipDateSeparator = '/'

    this.linesStyle = {
        fontFamily: 'Impact',
        fontSize: 16,
        fill: this.linesSelectActiveColor,
        stroke: this.linesSelectActiveGlowColor,
        fontWeight: 'normal',
        strokeThickness: 4,
        lineJoin: 'round',
        letterSpacing: 2,
    }

    this.boundsForLabels = [
        { align: 'center', bounds: { width: 75, height: 39 } },
        { align: 'center', bounds: { width: 75, height: 39 } },

        // Bounds for Fixed Labels
        { align: 'center', bounds: { width: 75, height: 15 } },
        { align: 'center', bounds: { width: 75, height: 15 } },
    ]

    this.anticipationAnimationPortraitOffsetY = -60
    this.anticipationAnimationOffsetY = -60
    this.nudgeAnimationOffsetY = -80

    this.digitsStyle = {
        fontFamily: 'Impact',
        fontSize: 26,
        fill: this.linesSelectActiveColor,
        stroke: this.linesSelectActiveGlowColor,
        fontWeight: 'normal',
        lineJoin: 'round',
        strokeThickness: 4,
        lineHeight: 26,
        letterSpacing: 1,
    }

    this.landscapeReelsBackgroundPosition = { x: -4, y: 0 }
    this.portraitReelsBackgroundPosition = { x: -2, y: 0 }

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#4a075d'
    this.gambleBackgroundBorderColor = 0x822da6
    this.jackpotBackgroundColorStart = '#200049'
    this.jackpotBackgroundColorEnd = '#660b89'
    this.jackpotBackgroundBorderColor = '#822da6'

    this.scattersWithoutCells = [7, 8]
    this.scatterConfig = [
        {
            index: 7,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5'],
        },
        {
            index: 8,
            minCount: 1,
            validReels: [true, true, true, true, false],
            stopSounds: ['coinHit1', 'coinHit2', 'coinHit3', 'coinHit4'],
        },
        {
            index: 9,
            minCount: 1,
            maxCount: 1,
            validReels: [false, false, false, false, true],
            stopSounds: [null, null, null, null, 'collectHit'],
        },
    ]

    this.particleConfig = {
        blue: { src: 'images/blueParticles.json', fps: 30, loop: true },
        purple: { src: 'images/purpleParticles.json', fps: 30, loop: true },
    }

    this.nudgeConfig = {
        anticipation: { src: 'images/anticipation.json', fps: 16 },
        beforeNudge: { src: 'images/videos/before_nudge_effect.json', fps: 30 },
        nudgeAdd: { src: 'images/videos/reel_nudge_add.json', fps: 30 },
        scatterAnticipation: { src: 'images/scatter_anticipation.json', fps: 30, loop: true },
    }

    this.coinConfig = {
        coinIndex: 8,
        coinShine: { src: 'images/videos/08idle.json', fps: 30, loop: false, repeatCount: 1 },
        coinRotation: { src: 'images/videos/08.json', fps: 20, loop: true },
        coinFlick: { src: 'images/videos/08land.json', fps: 40, loop: false },
        coinFlip: { src: 'images/videos/coin_flip.json', fps: 20, loop: false },
        coinParticle: { src: 'images/bigWin/coin.json', fps: 30, loop: true },
        piggyCoins: { src: 'images/videos/piggy_coins.json', fps: 30 },
        collectIndex: 9,
        coinValues: [
            [0.5, 20],
            [1, 20],
            [2, 15],
            [5, 10],
            [10, 8],
            [15, 4],
            [25, 1],
            [50, 1],
            [100, 1],
        ],
    }

    this.coinTextFont = { name: 'coinWinLarge', size: 38 }
    this.coinTextOffset = { x: 0, y: 0 }

    this.collectConfig = {
        collectIndex: 9,
        collectLandVideo: {
            src: 'images/videos/09-land_effect.json',
            fps: 16,
            loop: false,
        },
    }

    this.gameNameVideoConfig = { src: 'images/videos/logo.json', fps: 30 }

    this.chanceOfMaxWinProbability = '1:463902'

    this.bigWinOffsetX = { desktop: 40, landscape: 20, portrait: -84 }

    this.speedButtonConfig = {
        desktopCoords: {
            x: null,
            y: 680,
        },

        landscapeCoords: {
            x: null,
            y: 620,
        },
    }

    this.customResultConfig = {
        commonTabConfig: {
            additionalImages: 3,
            reelSymbolWithPaddingHeight: 53
        }
    }

    this.reelVideos = []

    this.reelSpines = [
        { src: 'images/videos/00.json', idleAnimation: 'static', winAnimation: 'win', name: '0', skin: 'default' },
        { src: 'images/videos/01.json', idleAnimation: 'static', winAnimation: 'win', name: '1', skin: 'default' },
        { src: 'images/videos/02.json', idleAnimation: 'static', winAnimation: 'win', name: '2', skin: 'default' },
        { src: 'images/videos/03.json', idleAnimation: 'static', winAnimation: 'win', name: '3', skin: 'default' },
        { src: 'images/videos/04.json', idleAnimation: 'static', winAnimation: 'win', name: '4', skin: 'default' },
        { src: 'images/videos/05.json', idleAnimation: 'static', winAnimation: 'win', name: '5', skin: 'default' },
        { src: 'images/videos/06.json', idleAnimation: 'static', winAnimation: 'win', name: '6', skin: 'default' },
        { src: 'images/videos/07.json', idleAnimation: 'static', winAnimation: 'win', name: '7', skin: 'default' },
        {
            src: 'images/videos/08.json',
            idleAnimation: 'idle',
            winAnimation: 'win',
            stopAnimation: 'land',
            name: '8',
            skin: 'default',
        },
        {
            src: 'images/videos/09.json',
            idleAnimation: 'static',
            winAnimation: 'win',
            stopAnimation: 'stop',
            name: '9',
            skin: 'default',
            stopAnimOffsetX: 0.5,
            stopAnimOffsetY: 0.5,
        },
    ]

    this.reelImages = ['reelImages.json']

    this.gameLabelsBackgroundConfig = {
        landscape: {
            gradientPositionY: 410,
            gradientCanvasHeight: 130,
            gradientStops: [
                { position: 0.0, color: '#00000000' },
                { position: 0.6, color: '#000000' },
            ],
        },
        desktop: {
            gradientPositionY: 410,
            gradientCanvasHeight: 130,
            gradientStops: [
                { position: 0.0, color: '#00000000' },
                { position: 0.6, color: '#000000' },
            ],
        },
    }

    this.bonusSpinsInfoConfig = {
        landscapePopUpOffsetX: -97,
        landscapePopUpOffsetY: -76,
        portraitPopUpOffsetX: -74,
        portraitPopUpOffsetY: -54,
    }

    this.videoPad = {
        src: ['videos/winline.json'],
        name: 'winline',
        fps: 30,
        loop: false,
        shouldClearCells: false,
        offsetX: -98,
        offsetY: -71,
        portraitOffsetX: -75,
        portraitOffsetY: 1,
    }

    this.winVisualizationType = 'videoPads'

    this.hasBackgroundMusic = true

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine1' },
        { card: 5, name: 'fullLine1' },
        { card: 6, name: 'fullLine1' },
        { card: 7, name: 'fullLine1' },
    ]

    this.extraWinConfig = {
        font: {
            name: 'bigWinCounter',
            src: 'images/bigWinCounter.fnt',
        },
    }

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound', start: 0, duration: 0.4 },
                { name: 'stopWildSound', start: 1, duration: 0.75 },
            ],
        },
        {
            src: 'allSounds.mp3',
            sounds: [
                {
                    name: 'anticipationSpeedUp',
                    start: 0,
                    duration: 4.925,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 4.975,
                    duration: 14.708,
                    type: 'ducking-master',
                },
                {
                    name: 'coinCollect',
                    start: 19.733,
                    duration: 1.714,
                    type: 'common',
                },
                {
                    name: 'coinHit1',
                    start: 21.498,
                    duration: 1.438,
                    type: 'common',
                },
                {
                    name: 'coinHit2',
                    start: 22.985,
                    duration: 1.438,
                    type: 'common',
                },
                {
                    name: 'coinHit3',
                    start: 24.473,
                    duration: 1.438,
                    type: 'common',
                },
                {
                    name: 'coinHit4',
                    start: 25.96,
                    duration: 1.438,
                    type: 'common',
                },
                {
                    name: 'collectHit',
                    start: 27.448,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'collectWin',
                    start: 29.498,
                    duration: 3.429,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 32.976,
                    duration: 1.311,
                    type: 'common',
                },
                {
                    name: 'fullLine1',
                    start: 34.338,
                    duration: 7.5,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 41.888,
                    duration: 14,
                    type: 'ducking-master',
                },
                {
                    name: 'mainTheme',
                    start: 55.938,
                    duration: 16,
                    type: 'ducking-slave',
                },
                {
                    name: 'mainThemeAdd',
                    start: 71.988,
                    duration: 4,
                    type: 'ducking-slave',
                },
                {
                    name: 'megaWin',
                    start: 76.038,
                    duration: 18.917,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 95.004,
                    duration: 0.998,
                    type: 'common',
                },
                {
                    name: 'nudge',
                    start: 96.052,
                    duration: 0.813,
                    type: 'common',
                },
                {
                    name: 'scatterHit1',
                    start: 96.915,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 97.715,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 98.515,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 99.315,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 100.115,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'scatterNeon',
                    start: 100.915,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'shake',
                    start: 102.965,
                    duration: 1.125,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 104.14,
                    duration: 1.641,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 105.83,
                    duration: 1.859,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 107.74,
                    duration: 2.035,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 109.825,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 113.875,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 117.925,
                    duration: 4.778,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 122.753,
                    duration: 4.097,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 126.901,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 130.951,
                    duration: 4,
                    type: 'ducking-master',
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'el',
        'de',
        'hr',
        'ro',
        'es',
        'pt',
        'it',
        'da',
        'sv',
        'cs',
        'ru',
        'fr',
        'nl',
        'hu',
        'uk',
        'mk',
        'ka',
        'tr',
        'pt-BR',
        'sk',
        'ko',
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
        'it',
        'da',
        'hu',
        'sv',
        'de',
        'cs',
        'el',
        'hr',
        'uk',
        'ka',
        'tr',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]

    this.hasResponsivePaytableLayout = true
    this.paytableMinWidth = 720
    this.paytableMaxWidth = 1280

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 345
        this.flipLIOnLeftHandMode = false
        this.hasLinesIndicatorForBothSides = false
        this.LIpositionXLeft = -455
        this.LIpositionYLeft = 104
        this.LIpositionXRight = 1895
        this.LIpositionYRight = 104
        this.portraitBackground = 'background_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 168, y: 282 }
        this.landscapeReelsBackgroundPosition = { x: 408, y: 87 }
        this.mobileLandscapeGameNameY = 8
        this.portraitGameNameY = 199
        this.landscapeGameNameY = 8
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 405, y: 720 }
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
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
        this.leadElementConfig = {
            staticAnimationName: 'idle',
            idleAnimationsNames: ['leadElement_idle_1'],
            staticProbability: 0.8,
        }
    }
}

window['egtGlobal'].Config = Config
