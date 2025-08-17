function Config() {
    this.reelWidth = 167
    this.reelHeight = 588
    this.reelSpacing = 2
    this.reelCoordX = 212
    this.reelCoordY = 82
    this.portraitReelsScaleFactor = 0.776
    this.chanceOfMaxWinProbability = '1:25907'

    this.shouldMaskBigReelSymbolsDuringBounce = true

    this.supportsScatterWithExpandAfter = true

    this.gambleConfig = {
        portraitBackgroundScale: { x: 0.72727272, y: 0.77 },
        portraitOffsetY: 88,
    }

    this.clientVersion = '1.0.0'

    this.numImages = 11
    this.numReelCards = 4
    this.wildIndex = 8
    this.cardsAboveReels = [8]
    this.numReels = 6
    this.coinAnimationCoef = -1
    this.linesCount = [1, 10, 20, 30, 40]
    this.shouldWildSymbolBeOnTop = true

    this.jackpotBackgroundConfig = {
        portraitOffsetY: 60,
    }

    this.portraitReelBorderPosition = { x: -10, y: 0 }

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.useStaticImageForWildExpandDuringTurboSpin = true

    this.portraitReelWidth = 126
    this.portraitReelSpacing = 6
    this.portraitReelCoordX = 10
    this.portraitReelCoordY = 195

    this.mobileLandscapeGameNameY = 0
    this.portraitGameNameY = 125
    this.LIpositionXLeft = 725
    this.LIpositionYLeft = 0
    this.LIpositionXRight = 1920
    this.LIpositionYRight = 0

    this.helpParams = {
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'twoAre',
        allWinsSentence: 'exceptScatters',
        exceptScatters: true,
        rulesIds: ['1', '2', '30', '6', '5'],
        hasScatters: true,
        fixedLines: true,
        numSymbols: 11,
        numSpecialSymbols: 3,
        specialSymbols: ['Expanding_Wild', 'Scatters'],
        lines: 40,
    }

    this.winVisualizationType = 'spineLines'

    this.spineLinesConfig = {
        offsetX: 2,
        offsetY: 22,
        portraitOffsetX: 0,
        portraitOffsetY: 85,
    }

    this.externalFeatureConfigs = [
        {
            path: '',
            jsName: 'idle-animation.min.js',
            libName: 'IdleAnimation',
        },
    ]

    this.externalAnimationResources = [
        {
            name: 'idleAnimations',
            loaderId: 'idleAnimationsResources',
            src: 'images/background/background.json',
        },
    ]

    this.hasExtraWin = true

    this.hasSeparatePortraitExtraWinAnimations = false

    this.extraWinConfig = {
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
            fontFamily: 'counter',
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

    this.smallImagesScale = 0.12

    this.gameLabelsConfig = {
        uiBoxStrokeColor: 0xccfd98,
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

    this.reelImages = ['reelImages.json']

    this.reelSpines = [
        { src: 'images/spines/00.json', name: '0', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/01.json', name: '1', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/02.json', name: '2', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/03.json', name: '3', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/04.json', name: '4', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/05.json', name: '5', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/06.json', name: '6', skin: 'default', idleAnimation: 'win' },
        { src: 'images/spines/07.json', name: '7', skin: 'default', idleAnimation: 'win' },
        {
            src: 'images/spines/08.json',
            name: '8',
            skin: 'default',
            idleAnimation: 'win',
            stopAnimation: 'popUp',
            onWholeReel: true,
        },
        { src: 'images/spines/09.json', name: '9', skin: 'default', idleAnimation: 'win' },
        {
            src: 'images/spines/10.json',
            name: '10',
            skin: 'default',
            idleAnimation: 'win',
        },
    ]

    this.expandConfigs = [
        {
            offsetX: 86,
            offsetY: 210,
            expandAnimation: 'expand',
            winAnimation: 'win',
            coveredReels: 1,
        },
    ]

    this.expandResource = {
        name: '8',
        src: 'images/spines/08.json',
        skin: 'default',
        idleAnimation: 'win',
        stopAnimation: 'popUp',
        onWholeReel: true,
    }

    this.shouldCollapseExpandsOnCollect = true
    this.shouldUseFilmAlgorithm = true

    this.hasSeparateGameNames = true
    this.shouldHideStaticLogo = false

    this.idleAnimationConfig = {
        reelBorderAnimationSrc: null,
        reelBorderAnimation: null,
        idleAnimationSrc: null,
        initialLogoAnimationDelay: 0,
        idleAnimation: null,
        logoAnimation: null,
        logoAnimationSrc: null,
    }

    this.scatterConfig = [
        {
            index: 9,
            minCount: 3,
            validReels: [false, true, true, true, true, false],
            stopSounds: [
                null,
                'scatterHitStarSound1',
                'scatterHitStarSound2',
                'scatterHitStarSound3',
                'scatterHitStarSound4',
                null,
            ],
        },
        {
            index: 10,
            minCount: 3,
            validReels: [true, true, true, true, true, true],
            stopSounds: [
                'scatterHitDollarSound1',
                'scatterHitDollarSound2',
                'scatterHitDollarSound3',
                'scatterHitDollarSound4',
                'scatterHitDollarSound5',
                'scatterHitDollarSound6',
            ],
        },
    ]

    this.shouldScatterWinsPlayBeforeExpand = true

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

    this.audioEngineType = 1
    this.hasBackgroundMusic = true
    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']
    this.expandSound = 'expandSound'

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
                    name: 'bigWin',
                    start: 0,
                    duration: 6.275,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 6.325,
                    duration: 2.711,
                    type: 'ducking-master',
                },
                {
                    name: 'creditAnimationSound',
                    start: 9.085,
                    duration: 2.892,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 12.027,
                    duration: 1.717,
                    type: 'common',
                },
                {
                    name: 'winEnd',
                    start: 13.794,
                    duration: 4.337,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine',
                    start: 18.181,
                    duration: 4.963,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 23.194,
                    duration: 6.076,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 29.32,
                    duration: 2.711,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 32.081,
                    duration: 11.566,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 43.698,
                    duration: 4.157,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterHitDollarSound1',
                    start: 47.904,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound2',
                    start: 50.954,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound3',
                    start: 54.004,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound4',
                    start: 57.054,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound5',
                    start: 60.104,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitDollarSound6',
                    start: 63.154,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound1',
                    start: 66.204,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound2',
                    start: 68.254,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound3',
                    start: 70.304,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHitStarSound4',
                    start: 72.354,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'expandSound',
                    start: 74.404,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'wildHit',
                    start: 77.454,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 79.004,
                    duration: 1.824,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 80.879,
                    duration: 1.5,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 82.429,
                    duration: 2.492,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 84.971,
                    duration: 2.512,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 87.533,
                    duration: 3.169,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 90.752,
                    duration: 3.4,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 94.202,
                    duration: 3.311,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 97.563,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 100.613,
                    duration: 3.8,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 104.463,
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
        'sl',
    ]

    this.hasResponsivePaytableLayout = true

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 266
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.reelCoordY = 84
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 11, y: 265 }
        this.portraitReelBorderPosition = { x: 0, y: 251 }
        this.landscapeReelBorderPosition = { x: 191, y: 67 }
        this.landscapeReelsBackgroundPosition = { x: 215, y: 84 }
        this.mobileLandscapeGameNameY = 14
        this.portraitGameNameY = 196
        this.landscapeGameNameY = 14
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 238, y: 60 }
        this.gambleConfig = {
            offsetY: -29,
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
    }
}

window.egtGlobal.Config = Config
