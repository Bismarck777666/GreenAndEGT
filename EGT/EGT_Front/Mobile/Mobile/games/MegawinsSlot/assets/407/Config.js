function Config() {
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasDoubleChance = false
    this.freespinViewScale = 1.5

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'

    this.shouldUseBuyBonusComponent = true
    this.hasFreespins = true
    this.hasPads = true

    this.externalFeatureConfigs = [
        {
            path: '',
            jsName: 'idle-animation.min.js',
            libName: 'IdleAnimation',
        },
    ]

    this.externalAnimationResources = [
        {
            name: 'idle',
            loaderId: 'idleAnimationsResources',
            src: 'images/idle.json',
        },
    ]

    this.verticalReelConfig = {
        portraitMaskOffsetX: 0,
        portraitMaskScaleX: 0.87,
        portraitMaskScaleY: 0.858,
    }

    this.megaWinsConfig = {
        megaWinsTextConfig: {
            position: {
                landscape: [180, 340],
                portrait: [420, 172],
            },
        },
        megaWinsCounterConfig: {
            scale: {
                landscape: 1,
                portrait: 1.3,
            },
            position: {
                landscape: [226, 411],
                portrait: [620, 202],
            },
            font: {
                name: 'megaWinsCounter',
                size: 34,
            },
        },
    }

    this.horizontalReelConfig = {
        horizontalReelLandscapeConfig: {
            coordX: 519,
            coordY: 126,
            symbolVideoOffsetX: -0.4,
            symbolVideoPositionY: -46,
            videoPadPositionY: -46,
            maskCoordX: 453,
            maskCoordY: 82,
        },
        horizontalReelPortraitConfig: {
            coordX: 202.5,
            coordY: 272,
            symbolVideoPositionY: -46,
            videoPadPositionY: -46,
            maskCoordX: 135,
            maskCoordY: 228,
        },
        spriteScale: 0.6,
    }

    this.reelVideos = [
        {
            src: ['images/videos/lemon.json'],
            fps: 30,
            index: 0,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'lemon_',
            shouldScale: true,
        },
        {
            src: ['images/videos/cherry.json'],
            fps: 30,
            index: 1,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'cherry_',
            shouldScale: true,
        },
        {
            src: ['images/videos/orange.json'],
            fps: 30,
            index: 2,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'orange_',
            shouldScale: true,
        },
        {
            src: ['images/videos/plum.json'],
            fps: 30,
            index: 3,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'plum_',
            shouldScale: true,
        },
        {
            src: ['images/videos/watermelon.json'],
            fps: 30,
            index: 4,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'watermelon_',
            shouldScale: true,
        },
        {
            src: ['images/videos/blueberry.json'],
            fps: 30,
            index: 5,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'blueberry_',
            shouldScale: true,
        },
        {
            src: ['images/videos/strawberry.json'],
            fps: 30,
            index: 6,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'strawberry_',
            shouldScale: true,
        },
        {
            src: ['images/videos/blackberry.json'],
            fps: 30,
            index: 7,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'blackberry_',
            shouldScale: true,
        },
        {
            src: ['images/videos/bell.json'],
            fps: 30,
            index: 8,
            fractions: [2, 3, 4, 5, 6, 7],
            frameName: 'bell_',
            shouldScale: true,
        },
        { src: ['images/videos/bar2.json'], fps: 30, index: 9, fractions: [2], frameName: 'bar_02_' },
        { src: ['images/videos/bar3.json'], fps: 30, index: 9, fractions: [3], frameName: 'bar_03_' },
        { src: ['images/videos/bar4.json'], fps: 30, index: 9, fractions: [4], frameName: 'bar_04_' },
        { src: ['images/videos/bar5.json'], fps: 30, index: 9, fractions: [5], frameName: 'bar_05_' },
        { src: ['images/videos/bar6.json'], fps: 30, index: 9, fractions: [6], frameName: 'bar_06_' },
        { src: ['images/videos/bar7.json'], fps: 30, index: 9, fractions: [7], frameName: 'bar_07_' },
        { src: ['images/videos/wild2.json'], fps: 30, index: 10, fractions: [2], frameName: 'wild_02_' },
        { src: ['images/videos/wild3.json'], fps: 30, index: 10, fractions: [3], frameName: 'wild_03_' },
        { src: ['images/videos/wild4.json'], fps: 30, index: 10, fractions: [4], frameName: 'wild_04_' },
        { src: ['images/videos/wild5.json'], fps: 30, index: 10, fractions: [5], frameName: 'wild_05_' },
        { src: ['images/videos/wild6.json'], fps: 30, index: 10, fractions: [6], frameName: 'wild_06_' },
        { src: ['images/videos/wild7.json'], fps: 30, index: 10, fractions: [7], frameName: 'wild_07_' },
        { src: ['images/videos/scatter2.json'], fps: 30, index: 11, fractions: [2], frameName: 'scatter_02_' },
        { src: ['images/videos/scatter3.json'], fps: 30, index: 11, fractions: [3], frameName: 'scatter_03_' },
        { src: ['images/videos/scatter4.json'], fps: 30, index: 11, fractions: [4], frameName: 'scatter_04_' },
        { src: ['images/videos/scatter5.json'], fps: 30, index: 11, fractions: [5], frameName: 'scatter_05_' },
        { src: ['images/videos/scatter6.json'], fps: 30, index: 11, fractions: [6], frameName: 'scatter_06_' },
        { src: ['images/videos/scatter7.json'], fps: 30, index: 11, fractions: [7], frameName: 'scatter_07_' },
    ]
    this.stopVideos = [
        {
            src: ['images/videos/wild2Land.json'],
            fps: 30,
            index: 10,
            fractions: [2],
            frameName: 'wild_land_02_',
        },
        {
            src: ['images/videos/wild3Land.json'],
            fps: 30,
            index: 10,
            fractions: [3],
            frameName: 'wild_land_03_',
        },
        {
            src: ['images/videos/wild4Land.json'],
            fps: 30,
            index: 10,
            fractions: [4],
            frameName: 'wild_land_04_',
        },
        {
            src: ['images/videos/wild5Land.json'],
            fps: 30,
            index: 10,
            fractions: [5],
            frameName: 'wild_land_05_',
        },
        {
            src: ['images/videos/wild6Land.json'],
            fps: 30,
            index: 10,
            fractions: [6],
            frameName: 'wild_land_06_',
        },
        {
            src: ['images/videos/wild7Land.json'],
            fps: 30,
            index: 10,
            fractions: [7],
            frameName: 'wild_land_07_',
        },
        {
            src: ['images/videos/scatter2.json'],
            fps: 30,
            index: 11,
            fractions: [2],
            frameName: 'scatter_02_',
        },
        {
            src: ['images/videos/scatter3.json'],
            fps: 30,
            index: 11,
            fractions: [3],
            frameName: 'scatter_03_',
        },
        {
            src: ['images/videos/scatter4.json'],
            fps: 30,
            index: 11,
            fractions: [4],
            frameName: 'scatter_04_',
        },
        {
            src: ['images/videos/scatter5.json'],
            fps: 30,
            index: 11,
            fractions: [5],
            frameName: 'scatter_05_',
        },
        {
            src: ['images/videos/scatter6.json'],
            fps: 30,
            index: 11,
            fractions: [6],
            frameName: 'scatter_06_',
        },
        {
            src: ['images/videos/scatter7.json'],
            fps: 30,
            index: 11,
            fractions: [7],
            frameName: 'scatter_07_',
        },
    ]
    this.texturesConfig = [
        {
            index: 0,
            textureId: 'lemon.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.135,
            infoLineXOffsetDesktop: -1,
            infoLineXOffsetMobile: 1,
        },
        {
            index: 1,
            textureId: 'cherry.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.13,
            infoLineXOffsetDesktop: -2,
            infoLineXOffsetMobile: 0,
        },
        {
            index: 2,
            textureId: 'orange.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.13,
            infoLineXOffsetDesktop: -0.5,
            infoLineXOffsetMobile: 0,
        },
        {
            index: 3,
            textureId: 'plum.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.13,
            infoLineXOffsetDesktop: 1,
            infoLineXOffsetMobile: 2.5,
        },
        {
            index: 4,
            textureId: 'watermelon.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.125,
            infoLineXOffsetDesktop: 0,
            infoLineXOffsetMobile: -1,
        },
        {
            index: 5,
            textureId: 'blueberry.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.13,
            infoLineXOffsetDesktop: 0,
            infoLineXOffsetMobile: 1,
        },
        {
            index: 6,
            textureId: 'strawberry.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.123,
            infoLineXOffsetDesktop: -1,
            infoLineXOffsetMobile: -1,
        },
        {
            index: 7,
            textureId: 'blackberry.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.12,
            infoLineXOffsetDesktop: 0,
            infoLineXOffsetMobile: 0,
        },
        {
            index: 8,
            textureId: 'bell.png',
            fractions: [2, 3, 4, 5, 6, 7],
            shouldScale: true,
            infoLineScale: 0.135,
            infoLineXOffsetDesktop: 0,
            infoLineXOffsetMobile: -0.5,
        },
        {
            index: 9,
            textureId: 'bar2.png',
            fractions: [2],
            shouldScale: false,
            isPadded: true,
        },
        {
            index: 9,
            textureId: 'bar3.png',
            fractions: [3],
            shouldScale: false,
            isPadded: true,
        },
        {
            index: 9,
            textureId: 'bar4.png',
            fractions: [4],
            shouldScale: false,
            isPadded: true,
        },
        {
            index: 9,
            textureId: 'bar5.png',
            fractions: [5],
            shouldScale: false,
            infoLineScale: 0.1454,
            infoLineXOffsetDesktop: -1,
            infoLineXOffsetMobile: -5,
            isPadded: true,
        },
        {
            index: 9,
            textureId: 'bar6.png',
            fractions: [6],
            shouldScale: false,
            infoLineScale: 0.1774,
            infoLineXOffsetDesktop: -6,
            infoLineXOffsetMobile: -4,
            isPadded: true,
        },
        {
            index: 9,
            textureId: 'bar7.png',
            fractions: [7],
            shouldScale: false,
            infoLineScale: 0.1774,
            infoLineXOffsetDesktop: -6,
            infoLineXOffsetMobile: -4,
            isPadded: true,
        },
        {
            index: 10,
            textureId: 'wild2.png',
            fractions: [2],
            shouldScale: false,
        },
        {
            index: 10,
            textureId: 'wild3.png',
            fractions: [3],
            shouldScale: false,
        },
        {
            index: 10,
            textureId: 'wild4.png',
            fractions: [4],
            shouldScale: false,
        },
        {
            index: 10,
            textureId: 'wild5.png',
            fractions: [5],
            shouldScale: false,
        },
        {
            index: 10,
            textureId: 'wild6.png',
            fractions: [6],
            shouldScale: false,
        },
        {
            index: 10,
            textureId: 'wild7.png',
            fractions: [7],
            shouldScale: false,
        },
        {
            index: 11,
            textureId: 'scatter2.png',
            fractions: [2],
            shouldScale: false,
        },
        {
            index: 11,
            textureId: 'scatter3.png',
            fractions: [3],
            shouldScale: false,
        },
        {
            index: 11,
            textureId: 'scatter4.png',
            fractions: [4],
            shouldScale: false,
        },
        {
            index: 11,
            textureId: 'scatter5.png',
            fractions: [5],
            shouldScale: false,
            infoLineScale: 0.15,
            infoLineXOffsetDesktop: -3,
            infoLineXOffsetMobile: -5,
        },
        {
            index: 11,
            textureId: 'scatter6.png',
            fractions: [6],
            shouldScale: false,
        },
        {
            index: 11,
            textureId: 'scatter7.png',
            fractions: [7],
            shouldScale: false,
        },
    ]

    this.infoLineConfig = {
        landscape: {
            linePositionY: 683,
        },
    }

    this.bulbDigitsForWaysPay = {
        digitsFontSize: 35,
    }

    this.fixedLinesCount = true
    this.hasFreespins = true
    this.restoreReels = false

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            loaderName: 'coin',
            animationType: 'cannon',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            quantity: [50, 75, 100],
            durationRange: [2, 4],
            startXRange: [700, 740],
            sizeRange: [100, 350],
            rotationRange: [1, -1],
            yRange: [50, 300],
            endXMaxDeviation: 600,

            portraitOverride: {
                startXRange: [385, 425],
                endXMaxDeviation: 400,
            },
        },
    ]

    this.extraWinConfig = {
        hasBackgroundFade: true,
        scale: 1.5,
        portraitScale: 1,
        font: {
            name: 'counter',
            src: 'extraWin/counter-export.fnt',
        },

        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 14,
            align: 'center',
            portraitScale: 1.3,
        },
        offsetConfig: {
            textOffset: [-240, -70],
            counterOffset: [-245, -30],

            portraitOverride: {
                textOffset: [0, -120],
                counterOffset: [-97, -210],
            },
        },

        stagesConfig: {
            big: {
                intro: 'Big_Intro',
                idle: 'Big_Idle',
                transition: '',
                skin: 'default',
                threshold: 20,
                sounds: {
                    loopSoundDelay: 0.22,
                },
            },
            huge: {
                intro: 'Huge_Intro',
                idle: 'Huge_Idle',
                transition: 'Big_Huge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    loopSoundDelay: 0.22,
                },
            },
            mega: {
                intro: 'Mega_Intro',
                idle: 'Mega_Idle',
                transition: 'Huge_Mega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    loopSoundDelay: 0.22,
                },
            },
        },
    }

    this.scatterAnticipationConfig = {
        positionXOffset: -2,
        positionY: 236,
        completeAnimationDuration: 0.2,
    }

    this.waysCells = [[], [], [], [], []]

    this.helpParams = {
        introIds: ['1', '14', '4', '5', '8'],
        specialSymbolsCase: 'oneIs',
        rulesIds: ['1', '36', '10', '21', '23', '13', '6', '5'],
        rulesTotalBet: true,
        freeSpinIds: ['scFree_Spins', '1', '8', '10', '51', '13', '14', 'scBuy_Free_Spins', '2'],
        freeSpinTitleId: 3,
        useWith: true,
        useToPlay: true,
        fixedScatters: true,
        numScatters: ['4'],
        numFreeSpins: ['15'],
        numExtraFreeSpins: ['15'],
        buyFreeSpins: ['15'],
        useFreeSpinsHu: 'one',
        featureCosts: 70,
        lineGame: false,
        rwpBet: [20],
        exceptScatters: true,
        hasScatters: true,
        fixedLines: true,
        numSymbols: 12,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        extraReel: true,
        megaWins: true,
        buyBonus: true,
        chooseWays: true,
    }

    this.numImages = 12
    this.numReels = 6
    this.numReelCards = 7
    this.wildIndex = 10
    this.reelHeight = 503
    this.reelWidth = 133
    this.reelCoordX = 319
    this.reelCoordY = 172
    this.reelSpacing = 1
    this.videoPadsScaleXCorrection = 1

    this.gameBetweenReelsDelay = 0.266

    this.linesSelectInactiveColor = 0xf4d34a
    this.linesSelectActiveGlowColor = 0

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xffff56
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xffff56
    this.toolTipDateTextColor = 0xffffff
    this.toolTipNumberOfWinnersTextColor = 0xffff56

    this.jackpotBackgroundColorStart = '#143203'
    this.jackpotBackgroundColorEnd = '#61bc00'
    this.jackpotBackgroundBorderColor = '#bfbfbf'
    this.gambleBackgroundBorderColor = 0xbfbfbf

    this.linesCount = [0, 0, 0, 0, 200704]
    this.comboColors = [0x913cfa, 0xe59406, 0xd5008d, 0x4783d2, 0x353e9a, 0xcc1b1c]
    this.waysViewPortraitPosition = { x: 153, y: 197 }

    this.reelImages = ['reelImages.json']
    this.chanceOfMaxWinProbability = '1:167880706560000000000000000'

    this.fullLineSounds = [
        { card: 0, name: 'winFullLine' },
        { card: 1, name: 'winFullLine' },
        { card: 2, name: 'winFullLine' },
        { card: 3, name: 'winFullLine' },
        { card: 4, name: 'winFullLine' },
        { card: 5, name: 'winFullLine' },
        { card: 6, name: 'winFullLine' },
        { card: 7, name: 'winFullLine' },
        { card: 8, name: 'winFullLine' },
        { card: 9, name: 'winFullLine' },
        { card: 10, name: 'winFullLine' },
    ]

    this.jackpotDropDownConfig = {
        landscapeSize: [
            { width: 149, height: 38 },
            { width: 149, height: 38 },
            { width: 149, height: 38 },
            { width: 149, height: 38 },
        ],
    }

    this.wildSoundsConfig = [null, 'wildHit', 'wildHit', 'wildHit', 'wildHit', null]

    this.scatterConfig = [
        {
            index: 11,
            minCount: 3,
            freespinMinCount: 4,
            freespinVideoIndex: 11,
            freespinSound: 'win11',
            validReels: [false, true, true, true, true, false],
            stopSounds: [null, 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5'],
        },
    ]

    this.menuBackgroundConfig = {
        portrait: {
            navbarHeight: 132,
            bottomLabelsHeight: 150,
        },
    }

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0.013,
                    duration: 64.0,
                    type: 'ducking-slave',
                },
            ],
        },
        {
            src: 'mainSounds.mp3',
            sounds: [
                {
                    name: 'collectSound',
                    start: 0.013,
                    duration: 1.439,
                },
                {
                    name: 'creditAnimationSound',
                    start: 1.452,
                    duration: 13.241,
                },
                {
                    name: 'creditSound',
                    start: 14.694,
                    duration: 0.358,
                },
                {
                    name: 'currencySound',
                    start: 15.052,
                    duration: 1.448,
                },
                {
                    name: 'gambleCardClickSound',
                    start: 16.5,
                    duration: 0.09,
                },
                {
                    name: 'gambleLostSound',
                    start: 16.59,
                    duration: 0.905,
                },
                {
                    name: 'gambleOpenSound',
                    start: 17.494,
                    duration: 1.521,
                },
                {
                    name: 'gambleWonSound',
                    start: 19.015,
                    duration: 0.917,
                },
                {
                    name: 'hideDenominationsSound',
                    start: 19.932,
                    duration: 0.604,
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 20.536,
                    duration: 1.375,
                },
                {
                    name: 'showDenominationsSound',
                    start: 22.036,
                    duration: 0.593,
                },
                {
                    name: 'spinSound',
                    start: 22.629,
                    duration: 0.219,
                },
                {
                    name: 'startAutoplaySound',
                    start: 22.848,
                    duration: 0.318,
                },
                {
                    name: 'stopAutoplaySound',
                    start: 23.166,
                    duration: 0.609,
                },
                {
                    name: 'stopReelAllSound',
                    start: 23.775,
                    duration: 0.375,
                },
                {
                    name: 'stopReelSound',
                    start: 24.15,
                    duration: 0.375,
                },
                {
                    name: 'unmuteSound',
                    start: 24.525,
                    duration: 2.0,
                },
                {
                    name: 'buttonBuyBonus',
                    start: 26.525,
                    duration: 1.0,
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'reelAccelerateSound',
                    start: 0.013,
                    duration: 1.904,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 1.917,
                    duration: 13.241,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 15.158,
                    duration: 4.409,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 19.568,
                    duration: 3.31,
                    type: 'ducking-master',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 22.878,
                    duration: 26.483,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinSplash',
                    start: 49.361,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 53.861,
                    duration: 13.241,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 67.102,
                    duration: 3.951,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 71.053,
                    duration: 13.241,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 84.295,
                    duration: 3.719,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterHit2',
                    start: 88.014,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 90.514,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 93.014,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 95.514,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'horizontalReelSpin',
                    start: 98.014,
                    duration: 0.625,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 98.639,
                    duration: 5.875,
                    type: 'ducking-master',
                },
                {
                    name: 'wildHit',
                    start: 104.514,
                    duration: 1.875,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 106.389,
                    duration: 2.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 108.389,
                    duration: 2.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 110.389,
                    duration: 3.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 113.389,
                    duration: 3.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 116.389,
                    duration: 4.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 120.389,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 124.889,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 129.389,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 133.889,
                    duration: 5.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 139.389,
                    duration: 5.0,
                    type: 'ducking-master',
                },
                {
                    name: 'win11',
                    start: 144.389,
                    duration: 5.0,
                    type: 'ducking-master',
                },
                {
                    name: 'winFullLine',
                    start: 149.389,
                    duration: 5.75,
                    type: 'ducking-master',
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'uk',
        'el',
        'cs',
        'de',
        'sv',
        'hu',
        'ru',
        'nl',
        'fr',
        'mk',
        'es',
        'ro',
        'pt',
        'hr',
        'it',
        'da',
        'ka',
        'pt-BR',
        'tr',
        'sk',
        'ko',
        'sl',
    ]

    this.paytableLanguages = [
        'en',
        'bg',
        'uk',
        'el',
        'cs',
        'de',
        'sv',
        'hu',
        'ru',
        'nl',
        'fr',
        'mk',
        'es',
        'ro',
        'pt',
        'hr',
        'it',
        'da',
        'ka',
        'tr',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]

    this.freespinLanguages = [
        'en',
        'bg',
        'uk',
        'el',
        'cs',
        'de',
        'sv',
        'hu',
        'ru',
        'nl',
        'fr',
        'mk',
        'es',
        'ro',
        'pt',
        'hr',
        'it',
        'da',
        'ka',
        'tr',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]

    this.buyBonusLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'cs',
        'it',
        'de',
        'ru',
        'el',
        'nl',
        'fr',
        'fi',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'sl',
        'sk',
        'mk',
        'ka',
        'ko',
        'tr',
        'pt-BR',
    ]

    this.buyBonusConfig = {
        freeBuyBonusConfig: {
            counterLanguagesPosition: {
                en: [-20, 35],
                bg: [-92, 35],
                cs: [-105, 35],
                da: [-40, 35],
                de: [-95, 40],
                el: [-42, 35],
                es: [-109, 40],
                fr: [-109, 35],
                hr: [-106, 70],
                hu: [-112, 70],
                it: [-116, 36],
                mk: [-91, 40],
                pt: [-77, 40],
                ro: [-124, 40],
                ru: [-25, 57],
                uk: [-98, 45],
                nl: [-55, 25],
                sv: [-55, 30],
                ka: [-55, 25],
                tr: [-170, 123],
                fi: [-2, 35],
                sl: [-20, 35],
                sk: [-150, 50],
                ko: [-20, 120],
                'pt-BR': [-120, 50],
            },
            counterLanguagesPosition2Digits: {
                tr: [-190, 123],
                fi: [-30, 35],
                sk: [-190, 50],
                ko: [-80, 120],
                'pt-BR': [-150, 50],
            },
            counterLanguagesScale: {
                bg: 1,
                en: 1,
                it: 0.9,
                ro: 0.9,
                fr: 0.9,
                tr: 0.8,
            },
        },
        animatedMultipleChoicePopUpConfig: {
            choiceOption: [
                {
                    featureId: 'BUY_FREESPINS',
                    label: {
                        en: 'BUY FREE SPINS',
                        bg: 'КУПЕТЕ СВОБОДНИ ИГРИ',
                        sl: 'KUPI BREZPLAČNA VRTENJA',
                        sk: 'KÚPIŤ FREE SPINY',
                        ko: 'FREE SPINS 구매',
                        fi: 'OSTA ILMAISPYÖRÄYTYKSIÄ',
                        tr: 'ÜCRETSİZ SPIN SATIN ALIN',
                        'pr-BR': 'COMPRAR GIROS GRÁTIS',
                        ka: 'იყიდეთ FREE SPIN-ები',
                        uk: 'КУПІВЛЯ БЕЗКОШТОВНИХ ОБЕРТАНЬ',
                        el: 'ΑΓΟΡΑ ΔΩΡΕΑΝ ΠΕΡΙΣΤΡΟΦΩΝ',
                        cs: 'KOUPIT ROZTOČENÍ ZDARMA',
                        de: 'FREISPIELE KAUFEN',
                        sv: 'KÖP FREESPINS',
                        hu: 'VÁSÁROLJON SZABADJÁTÉKOKAT',
                        ru: 'КУПИТЬ БЕСПЛАТНЫЕ СПИНЫ',
                        nl: 'FREE SPINS KOPEN',
                        fr: 'ACHETER DES PARTIES GRATUITES',
                        mk: 'КУПИ БЕСПЛАТНИ ЗАВРТУВАЊА',
                        es: 'COMPRA DE JUEGOS GRATIS',
                        ro: 'CUMPĂRĂ ROTIRI GRATUITE',
                        pt: 'COMPRAR RODADAS GRÁTIS',
                        hr: 'KUPNJA BESPLATNIH VRTNJI',
                        it: 'COMPRA GIRI GRATIS',
                        da: 'KØB GRATIS SPINS',
                    },
                },
            ],
        },
        externalUIConfig: {
            headerColors: ['#02570d', '#17a32c', '#02570d'],
            bodyColors: ['#023809 60%', '#159e27 100%'],
            footerColors: ['#02570d', '#17a32c', '#02570d'],
            allSymbolsBackgroundColors: ['#240205'],
            symbolBackgroundColors: ['#560000', '#6E0001'],
            activeSymbolBackgroundColors: ['#F92815', '#6E0001'],
            guaranteedWinBackgroundColors: ['#560000', '#6E0001'],
            guaranteedWinToggleBackgroundColors: ['#240205'],
            activeGuaranteedWinBackgroundColors: ['#C3322E', '#AF1511'],
            amountInputBackgroundColors: ['#0a0a0a'],
            moneyColor: '#FFCF1F',
            labelColor: '#FFFFFF',
        },
    }

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigB'

        this.externalUIComponentsToHideDuringFSAnimation = {
            landscape: {
                jpBoxes: false,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
            portrait: {
                jpBoxes: false,
                infoline: true,
                buttons: true,
                playerInfo: true,
            },
        }

        this.portraitReelCoordY = 383
        this.portraitGameNameY = 205
        this.mobileLandscapeGameNameY = 3
        this.landscapeGameNameY = 3

        this.backgroundConfig = {
            gameNameAnimationPositionX: 726,
        }

        this.portraitReelsBackgroundPosition = { x: -1, y: 281 }
        this.landscapeReelsBackgroundPosition = { x: 305, y: 70 }
        this.leadElementOffset = { x: 204, y: 48 }

        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325

        this.horizontalReelConfig = {
            horizontalReelLandscapeConfig: {
                coordX: 519,
                coordY: 126,
                symbolVideoOffsetX: -0.4,
                symbolVideoPositionY: -46,
                videoPadPositionY: -46,
                maskCoordX: 453,
                maskCoordY: 82,
            },
            horizontalReelPortraitConfig: {
                coordX: 202.5,
                coordY: 336,
                symbolVideoOffsetX: -0.4,
                symbolVideoPositionY: -47,
                videoPadPositionY: -46,
                maskCoordX: 135,
                maskCoordY: 293,
            },
            spriteScale: 0.6,
        }

        this.hasSeparateBackgrounds = true

        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.landscapeBackgroundFS = 'backgroundFS.png'
        this.portraitBackgroundFS = 'portraitBackgroundFS.png'
        this.reelBackgroundLandscapeFS = 'reelsBackgroundFS.png'
        this.reelBackgroundPortraitFS = 'reelsBackgroundPortraitFS.png'
        this.leadElement = 'leadElement.png'
        this.portraitBackground = 'background_Portrait.png'
        this.fsLandscapeBackground = 'backgroundFs.png'
        this.fsPortraitBackground = 'backgroundFs_Portrait.png'
        this.reelBackgroundLandscapeFS = 'reelBackgroundFs.png'
        this.reelBackgroundPortraitFS = 'reelBackgroundFs_Portrait.png'

        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.fsBackgroundResourcePath = 'images/externalUI/backgroundFs.json'

        this.fractionOfTwoTextureName = 'frame2.png'
        this.fractionOfThreeTextureName = 'frame3.png'
        this.fractionOfTwoTextureNameFS = 'frame2Fs.png'
        this.fractionOfThreeTextureNameFS = 'frame3Fs.png'

        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 65 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }

        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 187,
        }

        this.megaWinsConfig = {
            megaWinsBoxConfig: {
                position: [143, 326],
                resourceNameFS: 'linesIndicatorFs.png',
            },
            megaWinsTextConfig: {
                textureNamePortrait: 'megawins_Portrait.png',
                position: {
                    landscape: [174, 340],
                    portrait: [695, 240],
                },
            },
            megaWinsCounterConfig: {
                position: {
                    landscape: [215, 408],
                    portrait: [743, 340],
                },
                scale: {
                    landscape: 1,
                    portrait: 1,
                },
                font: {
                    name: 'megaWinsCounter',
                    size: 32,
                },
            },
        }

        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 1018 },
            },
        }

        this.jackpotConfig = {
            portrait: {
                position: {
                    x: 84,
                    y: 85.5,
                },
                jackpotSpinesPosition: {
                    x: 322.5,
                    y: 600,
                },
                winAnimation: {
                    x: 636,
                    y: 322.5,
                },
                offsetX: -139.5,
                offsetY: 111,
                smallSuitsMargin: [45, 52.5, 60, 60],
                rainfallAnimationPosition: { x: -315, y: -750 },
                coinsAnimationPosition: { x: -315, y: -750 },
                fireworksAnimationPosition: { x: -720, y: -270 },
                fireworksInitialAnimationPositions: [
                    { x: 37.5, y: 225 },
                    { x: 262.5, y: 187.5 },
                    { x: 487.5, y: 225 },
                ],
                winAmountPosition: { x: -315, y: 255 },
                winLabelPosition: { x: -315, y: 75 },
                titlePosition: { x: 150, y: 52.5 },
                suitsPickedControllPoint: {
                    x: 330,
                    y: 0,
                },

                podiumGradientBottom: {
                    y: 6,
                    height: 0,
                },
                gradientStops: [
                    { position: 0, color: '#00000000' },
                    { position: 0.6, color: '#00000099' },
                    { position: 0.85, color: '#000000' },
                ],
                chooseCardTextConfig: {
                    y: 980,
                    fontFamily: 'Arial',
                    fontSize: 39,
                    fill: '#ffffff',
                    fontWeight: '600',
                },
            },
        }
    }
}

window['egtGlobal'].Config = Config
