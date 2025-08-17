function Config() {
    this.reelWidth = 198
    this.reelHeight = 588
    this.reelSpacing = 10
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordX = 205
    this.reelCoordY = 81

    this.numImages = 11
    this.numReels = 5
    this.wildIndex = 8
    this.coinAnimationCoef = -1

    this.flipLIOnLeftHandMode = false

    this.clientVersion = '1.0.0'

    this.gambleConfig = {
        portraitBackgroundScale: { x: 0.72727272, y: 0.76 },
        portraitOffsetY: 99,
    }

    this.jackpotBackgroundConfig = {
        portraitOffsetY: 59,
    }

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

    this.shouldDisplayGameNameAboveReelBorder = false

    this.reelsMaskConfig = {
        borderRadius: 43,
        shouldMatchReelsWidth: true,
        positionOffsetY: -1,
        heightCorrection: -3,
    }

    this.shouldMaskBigReelSymbolsDuringBounce = true

    this.audioEngineType = 1

    this.smallImagesScale = 0.12

    this.portraitReelWidth = 145
    this.portraitReelSpacing = 12
    this.portraitReelCoordX = 15
    this.portraitReelCoordY = 206
    this.portraitReelsScaleFactor = 0.76

    this.numReelCards = 4
    this.linesCount = [1, 20, 30, 50, 100]

    this.shouldWildSymbolBeOnTop = true
    this.hasSeparateGameNames = true
    this.mobileLandscapeGameNameScale = 1
    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 2

    this.gameNumberTimeHelpColor = 0x74a81e
    this.labelsColor = 0xffee32
    this.paytableExitColor = 0x02323c
    this.toolTipDateSeparator = '/'

    this.LIpositionXLeft = 690
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1944
    this.LIpositionYRight = 0

    this.gameLabelsConfig = {
        uiBoxStrokeColor: 0xccfd98,
    }

    this.spineLinesConfig = {
        offsetX: -2,
        offsetY: 22,
        portraitOffsetX: 2,
        portraitOffsetY: 65,
    }

    this.portraitBackgroundY = 0
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'backgroundLandscape.png'
    this.portraitBackground = 'backgroundPortrait.png'
    this.portraitGameNameBackgroundColor = '#024b1e'

    this.hasResponsivePaytableLayout = true

    this.paytablePageCount = 4

    this.paytableGamblePage = 1

    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.chanceOfMaxWinProbability = '1:453871'

    this.winVisualizationType = 'spineLines'

    this.cardsAboveReels = [8]

    this.reelImages = ['reelImages.json']

    this.reelVideos = [
        { src: ['images/videos/00.json'], fps: 30, offsetX: 5, portraitOffsetX: 6 },
        { src: ['images/videos/01.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/02.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/03.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/04.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/05.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/06.json'], fps: 30, portraitOffsetX: 4 },
        { src: ['images/videos/07.json'], fps: 30, portraitOffsetX: 4 },
        {
            src: [
                'images/videos/08-0.json',
                'images/videos/08-1.json',
                'images/videos/08-2.json',
                'images/videos/08-3.json',
            ],
            fps: 30,
            onWholeReel: true,
            portraitOffsetX: 2.5,
        },
        { src: ['images/videos/09.json'], fps: 30, portraitOffsetX: 2 },
        { src: ['images/videos/10.json'], fps: 30, portraitOffsetX: 2 },
    ]

    this.expandVideo = {
        src: ['images/videos/expand-0.json'],
        fps: 30,
        scale: 1,
        offsetY: 0,
        onWholeReel: true,
        portraitOffsetX: 2.5,
    }

    this.stopVideos = [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        { src: ['images/videos/08_popup.json'], frameName: '08_popup_', fps: 30, portraitOffsetX: 3.5 },
    ]

    this.staticExpandConfig = {
        loaderId: 'gameImages',
        textureName: '08_expanded.png',
        offsetX: -70,
        offsetY: -15,
    }

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [true, false, true, false, true],
            stopSounds: ['scatterHitStarSound1', null, 'scatterHitStarSound2', null, 'scatterHitStarSound3'],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'scatterHitDollarSound1',
                'scatterHitDollarSound2',
                'scatterHitDollarSound3',
                'scatterHitDollarSound4',
                'scatterHitDollarSound5',
            ],
        },
    ]

    this.hasBackgroundMusic = true
    this.shouldUseStandardWinSoundBehavior = false
    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']

    this.idleAnimationsConfig = {
        externalAnimationConfigs: [
            {
                name: 'backgroundAnimation',
                src: 'images/background/background.json',
                animationName: 'Lights_Idle',
                intervalBetweenLoops: 0,
                landscape: {
                    x: 720,
                    y: 405,
                    scale: 1,
                },
            },
        ],
    }

    this.hasExtraWin = true
    this.hasSeparatePortraitExtraWinAnimations = false
    this.extraWinConfig = {
        font: {
            name: 'counter-export',
            src: 'extraWin/counter-export.fnt',
        },
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        loader: 'extraWinResources',
        scale: 1.175,
        portraitScale: 1.5,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 1.5,
        offsetConfig: {
            textOffset: [-110, -37],
            counterOffset: [-95, 140],
            portraitOverride: {
                textOffset: [-130, -320],
                counterOffset: [10, 125],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIntro',
                idle: 'bigIdle',
                outro: 'bigOutro',
                transition: 'unused',
                skin: 'big_win',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.227,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0.5,
                },
                portraitOverride: {
                    intro: 'bigIntro_portrait',
                    idle: 'bigIdle_portrait',
                    outro: 'bigOutro_portrait',
                    transition: 'unused',
                },
            },
            huge: {
                intro: 'hugeIntro',
                idle: 'hugeIdle',
                outro: 'hugeOutro',
                transition: 'bigHuge',
                skin: 'huge_win',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.227,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0.5,
                },
                portraitOverride: {
                    intro: 'hugeIntro_portrait',
                    idle: 'hugeIdle_portrait',
                    outro: 'hugeOutro_portrait',
                    transition: 'bigHuge_portrait',
                },
            },
            mega: {
                intro: 'megaIntro',
                idle: 'megaIdle',
                outro: 'megaOutro',
                transition: 'hugeMega',
                skin: 'mega_win',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.227,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0.5,
                },
                portraitOverride: {
                    intro: 'megaIntro_portrait',
                    idle: 'megaIdle_portrait',
                    outro: 'megaOutro_portrait',
                    transition: 'hugeMega_portrait',
                },
            },
        },
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 13.8,
            align: 'center',
            portraitScale: 0.65,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            animationType: 'cannon',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            particlesGroup: 'coinAnimations',
            startXRange: [720, 725],
            quantity: [30, 30, 30],
            sizeRange: [100, 300],
            rotationRange: [1, -1],
            durationRange: [3, 3],
            yRange: [0, 200],
            endXMaxDeviation: 400,
            portraitOverride: {
                quantity: [50, 50, 50],
                sizeRange: [100, 300],
                startXRange: [355, 385],
                yRange: [15, 525],
                endXMaxDeviation: 400,
            },
        },
        {
            asset: 'fallOrange.png',
            quantity: [8, 0, 0],
            sizeRange: [70, 200],
            startXRange: [-50, 200],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        }, // left orange
        {
            asset: 'fallOrange.png',
            quantity: [8, 0, 0],
            sizeRange: [70, 200],
            startXRange: [1240, 1440],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [70, 200],
                animationType: 'falling',
                quantity: [8, 0, 0],
                startXRange: [-20, 820],
                yRange: [580, 1440],
                rotationRange: [0, 10],
                durationRange: [1.5, 2.5],
            },
        }, // right orange
        {
            asset: 'fallPlum.png',
            quantity: [0, 10, 0],
            sizeRange: [70, 200],
            startXRange: [-50, 200],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        }, // left plum
        {
            asset: 'fallPlum.png',
            quantity: [0, 10, 0],
            sizeRange: [70, 200],
            startXRange: [1240, 1440],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [70, 200],
                animationType: 'falling',
                quantity: [0, 10, 0],
                startXRange: [-20, 820],
                yRange: [580, 1440],
                rotationRange: [0, 10],
                durationRange: [1.5, 2.5],
            },
        }, // right plum
        {
            asset: 'fallStar.png',
            quantity: [30, 30, 30],
            sizeRange: [60, 150],
            startXRange: [-50, 200],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        }, // left star
        {
            asset: 'fallStar.png',
            quantity: [30, 30, 30],
            sizeRange: [60, 150],
            startXRange: [1240, 1440],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [70, 200],
                animationType: 'falling',
                quantity: [30, 30, 30],
                startXRange: [-20, 820],
                yRange: [580, 1440],
                rotationRange: [0, 10],
                durationRange: [1.5, 2.5],
            },
        }, // right star
        {
            asset: 'fallClover.png',
            sizeRange: [70, 200],
            quantity: [0, 0, 12],
            startXRange: [-50, 200],
            animationType: 'falling',
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        }, // left clover
        {
            asset: 'fallClover.png',
            sizeRange: [70, 200],
            quantity: [0, 0, 12],
            startXRange: [1240, 1440],
            animationType: 'falling',
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            loaderName: 'additionalParticles',
            videoConfig: null,
            src: 'images/mainResources.json',
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [70, 200],
                quantity: [0, 0, 12],
                animationType: 'falling',
                startXRange: [-20, 820],
                yRange: [580, 1440],
                rotationRange: [0, 10],
                durationRange: [1.5, 2.5],
            },
        }, // right clover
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
    ]

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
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
                    name: 'reelAccelerateSound',
                    start: 0,
                    duration: 6,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 6.05,
                    duration: 6.275,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 12.375,
                    duration: 2.711,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 15.135,
                    duration: 2.892,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 18.077,
                    duration: 1.717,
                    type: 'common',
                },
                {
                    name: 'winEnd',
                    start: 19.844,
                    duration: 4.337,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine',
                    start: 24.231,
                    duration: 4.963,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 29.244,
                    duration: 6.076,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 35.37,
                    duration: 2.711,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 38.131,
                    duration: 11.566,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 49.748,
                    duration: 4.157,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterHitDollarSound1',
                    start: 53.954,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound2',
                    start: 55.504,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound3',
                    start: 57.054,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound4',
                    start: 58.604,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound5',
                    start: 60.154,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound1',
                    start: 61.704,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound2',
                    start: 63.254,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound3',
                    start: 64.804,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'wildHit',
                    start: 66.354,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 67.904,
                    duration: 1.824,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 69.779,
                    duration: 1.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 71.329,
                    duration: 2.492,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 73.871,
                    duration: 2.512,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 76.433,
                    duration: 3.169,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 79.652,
                    duration: 3.4,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 83.102,
                    duration: 3.311,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 86.463,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'expandSound',
                    start: 89.513,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 92.563,
                    duration: 3.8,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 96.413,
                    duration: 3.2,
                    type: 'ducking-master',
                },
            ],
        },
    ]

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'it',
        'da',
        'sv',
        'cs',
        'ru',
        'de',
        'el',
        'nl',
        'fr',
        'hr',
        'hu',
        'mk',
        'uk',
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
        'uk',
        'hr',
        'ka',
        'tr',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 278
        this.reelCoordY = 91
        this.reelCoordX = 189
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 89
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1336
        this.LIpositionYRight = 325
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'background_Portrait.png'
        this.portraitGameName = 'gameName_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitReelsBackgroundPosition = { x: 12, y: 280 }
        this.portraitReelBorderPosition = { x: 0, y: 272 }
        this.landscapeReelBorderPosition = { x: 165, y: 73 }
        this.landscapeReelsBackgroundPosition = { x: 189, y: 89 }
        this.mobileLandscapeGameNameY = 15
        this.landscapeGameNameY = 15
        this.portraitGameNameY = 201
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 243, y: 85 }
        this.gambleConfig = {
            offsetY: -25,
            portraitBackgroundScale: { x: 0.72727272, y: 0.76 },
            portraitOffsetY: 170,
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
        this.spineLinesConfig = {
            offsetX: -2,
            offsetY: 22,
            portraitOffsetX: 2,
            portraitOffsetY: 95,
        }
    }
}

window['egtGlobal'].Config = Config
