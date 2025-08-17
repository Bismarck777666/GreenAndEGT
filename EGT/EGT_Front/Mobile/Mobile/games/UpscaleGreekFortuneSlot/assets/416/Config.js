function Config() {
    this.doesGameSupportResourcesByResolution = true
    this.hasSeparateBackgrounds = true
    this.hasBackgroundMusic = true
    this.shouldUseStandardWinSoundBehavior = false
    this.restoreReels = false

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false
    this.hasLinesIndicatorForBothSides = false

    this.LIpositionXLeft = 720
    this.LIpositionXRight = 1950

    this.LIpositionYLeft = -20
    this.LIpositionYRight = -31

    this.LIValuePosX = 76.5
    this.LIValuePosY = 33

    this.LILinesPosX = 40.5
    this.LILinesPosY = 94.5
    this.leftHandOffsetX = -13.5

    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'background_portrait.png'
    this.freespinLandscapeBackground = 'background_fs.png'
    this.freespinPortraitBackground = 'background_fs_portrait.png'
    this.splashPortrait = 'splash_portrait.png'

    this.mobileLandscapeGameNameY = 0
    this.mobileLandscapeGameNameScale = 1

    this.reelWidth = 210
    this.reelHeight = 576
    this.reelSpacing = 3

    this.portraitReelWidth = 153
    this.portraitReelSpacing = 2.5

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '4', '6', '5'],
        freeSpinIds: ['4', '7', '8', '9', '10', '11', '13', '14'],
        useWith: true,
        useToPlay: true,
        pressStartToBegin: false,
        useFreeSpinsHu: 'one',
        hasNumFreeSpins: true,
        numFreeSpins: ['15'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
    }

    this.portraitBackgroundY = 0

    this.landscapeReelsBackgroundPosition = { x: 0, y: -2 }
    this.portraitReelsBackgroundPosition = { x: -117, y: 154 }

    this.landscapeReelBorderPosition = { x: 0, y: -2 }
    this.portraitReelBorderPosition = { x: -117, y: 154 }

    this.reelCoordX = 189
    this.reelCoordY = 92

    this.portraitReelCoordX = 19
    this.portraitReelCoordY = 221

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.numberOfRoyals = 4
    this.wildIndex = 11
    this.linesCount = [1, 5, 7, 10, 15]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.freespinViewScale = 1.5
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.coinAnimationCoef = -1
    this.doesGameSupportResourcesByResolution = true

    this.linesSelectActiveColor = 0xfce702
    this.linesSelectInactiveColor = 0xb6b2ab
    this.linesSelectActiveGlowColor = 0x451f00
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0xf6cf2a
    this.labelsColor = 0xe99b14
    this.paytableExitColor = 0x02323c
    this.bonusPopUpStrokeColor = 0xf0ac18

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xfcdb71
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xfcdb71
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xfcdb71
    this.toolTipDateSeparator = '/'

    this.paytablePageCount = 4
    this.paytableGamblePage = 1

    this.portraitGameNameBackgroundColor = '#471401'
    this.gambleBackgroundBorderColor = 0xd79a1f
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#b2041e'
    this.jackpotBackgroundBorderColor = '#d79a1f'

    this.gambleConfig = {
        offsetY: -25,
    }

    this.jackpotBackgroundConfig = {
        width: 854,
        height: 403,
        portraitOffsetY: 70,
    }

    this.infoLineConfig = {
        portrait: {
            smallImagesContainerOffsetY: 0,
            moneyLabelOffsetY: -1.5,
        },
        landscape: {
            freespinsTextOffsetY: 1,
            linePositionY: 685,
        },
        desktop: {
            freespinsTextOffsetY: 2,
            linePositionY: 689,
            smallImagesContainerOffsetY: -0.5,
            moneyLabelOffsetY: -1.5,
        },
    }

    this.bigWinLoopSoundDelay = 0
    this.hugeWinLoopSoundDelay = 0
    this.megaWinLoopSoundDelay = 0

    this.hugeWinSoundsDelay = 0.2
    this.megaWinSoundsDelay = 0.2

    this.bigWinLoopSoundFadeOutDuration = 0.5
    this.hugeWinLoopSoundFadeOutDuration = 0.5

    this.delayAfterStopVideoOnLastReel = 0.2

    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 2,
        font: {
            name: 'counter',
            src: 'extraWin/counter-export.fnt',
        },
        offsetConfig: {
            textOffset: [0, 30],
            counterOffset: [0, 120],
            portraitOverride: {
                textOffset: [220, 30],
                counterOffset: [270, 200],
            },
        },
        stagesConfig: {
            big: {
                intro: '4_idle_big',
                idle: '4_idle_big',
                outro: '',
                transition: '3_total_to_big',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
            huge: {
                intro: '6_idle_huge',
                idle: '6_idle_huge',
                outro: '',
                transition: '5_big_to_huge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
            mega: {
                intro: '8_idle_mega',
                idle: '8_idle_mega',
                outro: '',
                transition: '7_huge_to_mega',
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
            },
        },
        portraitScale: 0.65,
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 20,
            align: 'center',
            portraitScale: 0.9,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            group: 'bigWinParticles',
            sizeRange: [150, 180],
            quantity: [20, 30, 40],
            rotationRange: [-6, 6],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 450],
            endXMaxDeviation: 250,
            portraitOverride: {
                sizeRange: [83, 128],
                animationType: 'falling',
                startXRange: [0, 900],
                yRange: [1020, 1125],
            },
        },
        {
            asset: 'coin',
            group: 'bigWinParticles',
            sizeRange: [150, 180],
            quantity: [20, 30, 40],
            rotationRange: [-6, 6],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [900, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [120, 150],
                animationType: 'falling',
                startXRange: [0, 900],
                yRange: [1020, 1125],
            },
        },
        {
            asset: 'coin',
            group: 'bigWinParticles',
            sizeRange: [30, 80],
            quantity: [20, 30, 40],
            rotationRange: [-6, 6],
            durationRange: [2, 3],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 450],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [83, 128],
                animationType: 'falling',
                startXRange: [0, 900],
                yRange: [1020, 1125],
            },
        },
    ]

    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 12,
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5'],
            anticipationTime: 1.8,
            anticipationSoundName: 'anticipation',
            freespinSound: 'win12',
        },
    ]

    this.winVisualizationType = 'spineLines'

    this.spineLinesConfig = {
        offsetX: 0,
        offsetY: 0,
        portraitOffsetX: 5,
        portraitOffsetY: 65,
    }

    this.anticipationConfig = {
        positions: {
            landscapeX: 105,
            landscapeY: 297.75,
            portraitX: 104,
            portraitY: 300,
        },
    }

    this.chanceOfMaxWinProbability = '1:24928000'

    this.reelVideos = [null, null, null, null, null, null, null, null, null, null, null, null, null, null]

    this.reelImages = ['reelImages.json']

    this.reelSpines = [
        { src: 'images/videos/royals.json', name: '0', skin: 'default', winAnimation: '00_win', repeatCount: 3 },
        { src: 'images/videos/royals.json', name: '1', skin: 'default', winAnimation: '01_win', repeatCount: 3 },
        { src: 'images/videos/royals.json', name: '2', skin: 'default', winAnimation: '02_win', repeatCount: 3 },
        { src: 'images/videos/royals.json', name: '3', skin: 'default', winAnimation: '03_win', repeatCount: 3 },
        { src: 'images/videos/04.json', name: '4', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/05.json', name: '5', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/06.json', name: '6', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/07.json', name: '7', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/08.json', name: '8', skin: 'default', repeatCount: 1, shouldCoverNeighboringCards: true },
        { src: 'images/videos/09.json', name: '9', skin: 'default' },
        { src: 'images/videos/10.json', name: '10', skin: 'default' },
        {
            src: 'images/videos/11.json',
            name: '11',
            animationName: 'win',
            doubleWinAnimationName: 'win_x2',
            skin: 'default',
            repeatCount: 1,
            shouldCoverNeighboringCards: true,
        },
        { src: 'images/videos/12.json', name: '12', skin: 'default', shouldCoverNeighboringCards: true },
    ]

    this.speedButtonConfig = {
        landscapeCoords: {
            x: null,
            y: 630,
        },
    }

    this.backgroundSpinesConfig = {
        base: [
            {
                animationName: 'base_cliffs',
                x: 720,
                y: 405,
                blendMode: PIXI.BLEND_MODES.NORMAL,
                scale: 1.12,
                loop: true,
            },
            {
                animationName: 'base_clouds',
                x: 720,
                y: 405,
                blendMode: PIXI.BLEND_MODES.NORMAL,
                scale: 1.12,
                loop: true,
            },
            {
                animationName: 'base_front',
                x: 720,
                y: 405,
                blendMode: PIXI.BLEND_MODES.NORMAL,
                scale: 1.13,
                loop: true,
            },
        ],
        freespin: [
            { animationName: 'fs_cliffs', x: 720, y: 405, blendMode: PIXI.BLEND_MODES.NORMAL, scale: 1.1, loop: true },
            { animationName: 'fs_clouds', x: 720, y: 405, blendMode: PIXI.BLEND_MODES.NORMAL, scale: 1, loop: true },
            { animationName: 'fs_sun', x: 720, y: 405, blendMode: PIXI.BLEND_MODES.ADD, scale: 1, loop: true },
        ],
    }

    this.freespinAnimationsConfig = {
        loaderName: 'backgroundAnimationsResources',
        resourceName: 'backgroundAnimations',
        introAnimations: [
            {
                animationName: 'transition_cliffs',
                x: 480,
                y: 270,
                scale: 0.75,
                loop: false,
                onCompletePlay: 'fs_cliffs',
                delay: 0.5,
            },
            {
                animationName: 'fs_clouds',
                x: 480,
                y: 270,
                scale: 0.7,
                loop: true,
            },
            {
                animationName: 'transition_sun',
                x: 480,
                y: 270,
                scale: 0.75,
                loop: false,
                onCompletePlay: 'splash_sun',
            },
            {
                animationName: 'transition_Text',
                x: 480,
                y: 270,
                scale: 1,
                loop: false,
                onCompletePlay: 'splash_text',
                showInPortrait: true,
            },
            {
                animationName: 'transition_front',
                x: 480,
                y: 270,
                scale: 0.75,
                alphaTime: 0.2,
                loop: false,
            },
            {
                animationName: 'transition_flare',
                x: 480,
                y: 270,
                scale: 0.75,
                loop: false,
                onCompletePlay: 'splash_text_flare',
            },
        ],
        retriggerAnimations: {
            retriggerText: {
                scale: 1,
                portraitScale: 1.5,
                x: 0,
                y: 0,
                portraitX: -247,
                portraitY: 60,
            },
            intro: {
                animationName: 'retrigger_in',
                x: 0,
                y: 0,
                scale: 1.5,
                loop: false,
            },
            loop: {
                animationName: 'retrigger_loop',
                x: 0,
                y: 0,
                scale: 1.5,
                loop: false,
            },
            outro: {
                animationName: 'retrigger_out',
                x: 0,
                y: 0,
                scale: 1.5,
                loop: false,
            },
        },
        introTextInitialX: -480,
        introTextInitialY: 270,
        introTextScaleX: 1,
        introTextScaleY: -1,
        portraitIntroTextX: -624,
        portraitIntroTextY: 130,

        introButtonInitialX: -130,
        introButtonInitialY: 100,
        introButtonFinalX: 350.00000536604387,
        introButtonFinalY: 435.62206298944096,
        introButtonScaleX: 1,
        introButtonScaleY: -1,

        totalWinCounterTextScale: 6,
        totalWinCounterTextOffsetX: 0,
        totalWinCounterTextCreditsOffsetX: 3,
        totalWinCounterTextOffsetY: 30,
    }

    this.linesCoords = [
        { coords: [124, 256, 835, 256], color: 0xfff221 },
        { coords: [124, 124, 835, 124], color: 0xf9af0c },
        { coords: [124, 394, 835, 394], color: 0x17e614 },
        { coords: [124, 129, 183, 129, 480, 402, 775, 129, 835, 129], color: 0xdf3d3d },
        { coords: [124, 401, 183, 401, 480, 116, 775, 401, 835, 401], color: 0xc90404 },
        { coords: [124, 118, 327, 118, 631, 387, 835, 387], color: 0x60bad },
        { coords: [124, 387, 337, 387, 634, 118, 835, 118], color: 0x1189ba },
        { coords: [124, 269, 183, 269, 326, 400, 644, 400, 775, 269, 835, 269], color: 0xc86b07 },
        { coords: [124, 244, 183, 244, 341, 117, 624, 117, 769, 244, 835, 244], color: 0x3bb108 },
        { coords: [124, 111, 172, 111, 331, 262, 627, 262, 791, 111, 835, 111], color: 0x4a82f3 },
        { coords: [124, 380, 199, 380, 333, 249, 624, 249, 759, 380, 835, 380], color: 0xce0089 },
        { coords: [124, 274, 196, 274, 324, 394, 629, 117, 808, 274, 835, 274], color: 0xce52a1 },
        { coords: [124, 238, 185, 238, 333, 118, 645, 394, 799, 238, 835, 238], color: 0xaf2dc5 },
        { coords: [124, 134, 202, 134, 329, 255, 480, 111, 628, 256, 761, 134, 835, 134], color: 0x3a9e26 },
        { coords: [124, 408, 165, 408, 326, 250, 480, 394, 634, 252, 794, 408, 835, 408], color: 0x227ab3 },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine' },
        { card: 1, name: 'fullLine' },
        { card: 2, name: 'fullLine' },
        { card: 3, name: 'fullLine' },
        { card: 4, name: 'fullLine' },
        { card: 5, name: 'fullLine' },
        { card: 6, name: 'fullLine' },
        { card: 7, name: 'fullLine' },
        { card: 8, name: 'fullLine' },
        { card: 9, name: 'fullLine' },
        { card: 10, name: 'fullLine' },
        { card: 11, name: 'fullLine' },
    ]

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0.0,
                    duration: 32,
                    type: 'ducking-slave',
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'anticipation1',
                    start: 0,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation2',
                    start: 2.55,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation3',
                    start: 5.1,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 7.65,
                    duration: 6.4,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 14.1,
                    duration: 5.725,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 19.875,
                    duration: 2.909,
                    type: 'common',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 22.834,
                    duration: 27.429,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinSplash',
                    start: 50.313,
                    duration: 6.667,
                    type: 'ducking-master',
                },
                {
                    name: 'freeSpinSplashOutro',
                    start: 57.029,
                    duration: 1.975,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine',
                    start: 59.054,
                    duration: 5.143,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 64.247,
                    duration: 11.636,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 75.934,
                    duration: 5,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 80.984,
                    duration: 10.667,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 91.7,
                    duration: 5.083,
                    type: 'ducking-master',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 96.834,
                    duration: 2.909,
                    type: 'common',
                },
                {
                    name: 'retrigger',
                    start: 99.793,
                    duration: 5.778,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterHit1',
                    start: 105.621,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 107.171,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 108.721,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 110.271,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 111.821,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 113.371,
                    duration: 6.8,
                    type: 'ducking-master',
                },
                { name: 'wildHit', start: 120.221, duration: 2.5, type: 'common' },
                {
                    name: 'win0',
                    start: 122.771,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 124.821,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 126.871,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 129.921,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 132.971,
                    duration: 3.75,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 136.771,
                    duration: 3.563,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 140.383,
                    duration: 4.941,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 145.374,
                    duration: 4.125,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 149.549,
                    duration: 5.25,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 154.849,
                    duration: 5.043,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 159.943,
                    duration: 5.625,
                    type: 'ducking-master',
                },
                {
                    name: 'win11',
                    start: 165.618,
                    duration: 3.563,
                    type: 'ducking-master',
                },
                {
                    name: 'win12',
                    start: 169.23,
                    duration: 5.25,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 174.53,
                    duration: 3.837,
                    type: 'ducking-master',
                },
                {
                    name: 'winLineEffect',
                    start: 178.417,
                    duration: 1.715,
                    type: 'common',
                },
                {
                    name: 'x10000',
                    start: 180.182,
                    duration: 2.571,
                    type: 'ducking-master',
                },
            ],
        },
        {
            src: 'mainSounds.mp3',
            sounds: [
                {
                    name: 'stopReelAllSound',
                    start: 0.013,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 0.388,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'unmuteSound',
                    start: 0.763,
                    duration: 2.0,
                    type: 'common',
                },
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
        'sk',
        'ko',
        'pt-BR',
    ]
    this.paytableLanguages = [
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
        'sk',
        'ko',
        'pt-BR',
    ]
    this.freespinLanguages = [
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
        'sk',
        'ko',
        'pt-BR',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelHeight = 573
        this.reelCoordX = 195
        this.portraitReelCoordX = 4
        this.portraitReelCoordY = 302
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitReelsScaleFactor = 0.756222
        this.portraitReelWidth = 159
        this.portraitReelSpacing = 2
        this.portraitBackground = 'background_portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 2, y: 299 }
        this.portraitReelBorderPosition = { x: 0, y: 285 }
        this.landscapeReelBorderPosition = { x: 154, y: 71 }
        this.landscapeReelsBackgroundPosition = { x: 195, y: 89 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 202
        this.landscapeGameNameY = 0
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 150, y: 0 }
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
            portraitOffsetY: 195,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 288, y: 50 },
                winMoneyBounds: { width: 231, height: 72 }, // sets max cap reached label bounds
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }
        ;(this.freespinAnimationsConfig = {
            retriggerAnimations: {
                retriggerText: {
                    scale: 1.5,
                    portraitScale: 3,
                    x: 85,
                    y: 0,
                    portraitX: -650,
                    portraitY: -20,
                },
            },
        }),
            (this.freespinsAnimation = {
                landscape: {
                    scale: 1,
                    x: 0,
                    y: 0,
                },
                portrait: {
                    scale: 0.585,
                    x: -14,
                    y: 116,
                },
            })
        this.extraWinConfig = {
            shouldSkipToFinalStage: false,
            isSkinBased: false,
            loader: 'extraWinResources',
            scale: 1,
            hasBackgroundFade: true,
            backgroundFadeInDuration: 1,
            backgroundFadeAlpha: 0.5,
            fadeOutDuration: 2,
            font: {
                name: 'counter',
                src: 'extraWin/counter-export.fnt',
            },
            offsetConfig: {
                textOffset: [0, 30],
                counterOffset: [0, 120],
                portraitOverride: {
                    textOffset: [220, 150],
                    counterOffset: [270, 320],
                },
            },
            stagesConfig: {
                big: {
                    intro: '4_idle_big',
                    idle: '4_idle_big',
                    outro: '',
                    transition: '3_total_to_big',
                    skin: 'default',
                    threshold: 20,
                    sounds: {
                        introSoundDelay: 0,
                        loopSoundDelay: 0,
                        loopSoundFadeInDuration: 0,
                        loopSoundFadeOutDuration: 0,
                    },
                },
                huge: {
                    intro: '6_idle_huge',
                    idle: '6_idle_huge',
                    outro: '',
                    transition: '5_big_to_huge',
                    skin: 'default',
                    threshold: 40,
                    sounds: {
                        introSoundDelay: 0,
                        loopSoundDelay: 0,
                        loopSoundFadeInDuration: 0,
                        loopSoundFadeOutDuration: 0,
                    },
                },
                mega: {
                    intro: '8_idle_mega',
                    idle: '8_idle_mega',
                    outro: '',
                    transition: '7_huge_to_mega',
                    skin: 'default',
                    threshold: 80,
                    sounds: {
                        introSoundDelay: 0,
                        loopSoundDelay: 0,
                        loopSoundFadeInDuration: 0,
                        loopSoundFadeOutDuration: 0,
                    },
                },
            },
            portraitScale: 0.65,
            counterTextConfig: {
                fontFamily: 'counter-export',
                moneyFontSize: 20,
                align: 'center',
                portraitScale: 0.9,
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
