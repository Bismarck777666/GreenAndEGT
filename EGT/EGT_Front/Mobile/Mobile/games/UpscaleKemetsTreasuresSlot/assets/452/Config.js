function Config() {
    this.doesGameSupportResourcesByResolution = true
    this.hasSeparateBackgrounds = true
    this.hasBackgroundMusic = true

    this.landscapeGameNameY = 0

    this.backgroundMusicConfig = {
        inactivityLimit: 10000,
        mainMusic: {
            playTweenDuration: 0.3,
            normalStopTweenDuration: 0.2,
            slowStopTweenDuration: 20,
            stopVolume: 0.5,
        },
        additionalMusic: {
            threshold: 8,
            numberOfSpinsWithoutWin: 3,
            playTweenDuration: 0.5,
            normalStopTweenDuration: 0.5,
            slowStopTweenDuration: 5,
            completeStopTweenDuration: 5,
            stopVolume: 0.5,
        },
    }

    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }

    this.shouldUseStandardWinSoundBehavior = false
    this.restoreReels = false

    this.hasBulbs = false
    this.hasLinesIndicator = true
    this.LIHasText = false
    this.flipLIOnLeftHandMode = false

    this.LIpositionXLeft = 720
    this.LIpositionXRight = 1953

    this.LIpositionYLeft = -30
    this.LIpositionYRight = -30

    this.LIValuePosX = 76.5
    this.LIValuePosY = 33

    this.LILinesPosX = 40.5
    this.LILinesPosY = 94.5
    this.leftHandOffsetX = -13.5

    this.separateBackgroundResourcePaths = ['images/background-0.json', 'images/background-1.json']
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'backgroundPortrait.png'
    this.freespinLandscapeBackground = 'backgroundFS.png'
    this.freespinPortraitBackground = 'backgroundPortraitFS.png'
    this.splashPortrait = 'splash_portrait.png'

    this.reelBorderPortraitTexture = 'reelBorderPortrait.png'

    this.hasSeparateGameNames = true

    this.portraitGameNameY = 2.5
    this.mobileLandscapeGameNameY = 0
    this.mobileLandscapeGameNameScale = 1

    this.reelWidth = 210
    this.reelHeight = 576
    this.reelSpacing = 3

    this.portraitReelWidth = 159
    this.portraitReelSpacing = 3

    this.portraitReelsScaleFactor = 0.756222

    this.hasDoubleChance = false

    this.shouldUseBuyBonusComponent = true
    
    this.buyBonusConfig = {
        initialBuyBonusCount: 12,
        panelPositionPortraitY: 154,
        bbButtonPortraitPosX: 615,
        bbButtonPosX: 1245,
        bbButtonPosY: 610,
        bbButtonLandscapePosX: 1243,
        featureWidth: 120,
        shouldUseAnimatedPopup: true,
        declineButtonPlaySound: 'bonusCancelButton',
        acceptButtonPlaySound: 'bonusAcceptButton',
        increaseButtonPlaySound: 'plusButton',
        decreaseButtonPlaySound: 'minusButton',
        areCommonResourcesHighResolution: true,
        assetsScale: 0.5,
        bbButtonLandscapePosY: 612,
        bbButtonPortraitPosY: 864,
        animatedPopUpConfig: {
            buyBonusCounterFont: {
                src: 'images/buyBonus/bonusPrizeMoney.fnt',
                name: 'buy-counter-export',
            },
            buyBonusSpine: {
                src: 'images/buyBonus/buyBonusSpine.json',
                name: 'buyBonusSpine',
            },
            buyBonusButtons: {
                src: 'images/buyBonus/boutBonusButtons.json',
                name: 'buyBonusButtons',
            },
            buyBonusTitle: {
                src: 'images/buyBonus/buyBonusTitle_',
                name: 'buyBonusTitle',
                textureName: 'buyBonusTitle.png',
                slot: 'buyBonusTitle',
            },

            noButtonPositionX: 0,
            noButtonPositionY: 0,
            yesButtonPositionX: 0,
            yesButtonPositionY: 0,

            betLabelConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                bounds: { width: 100, height: 12 },
            },
            betCurrencyConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 100, height: 12 },
                offsetY: 0,
                align: 'center',
                debug: false,
                slot: 'betCurrency',
            },
            priceMoneyConfig: {
                fontFamily: 'bonusPrizeMoney',
                moneyFontSize: 80,
                align: 'center',
                bounds: { width: 460, height: 10 },
                offsetY: -8,
                debug: false,
                slot: 'bonusPrizeMoney',
                centerAlignOnlyMoney: false,
            },
            betMoneyConfig: {
                fontFamily: 'ArialBold30Bitmap-scb',
                moneyFontSize: 45,
                align: 'center',
                bounds: { width: 190, height: 30 },
                offsetY: 0,
                debug: false,
                slot: 'betMoney',
            },
            titleLanguages: [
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
                'fi',
                'pt-br',
                'ko',
                'sk',
            ],
            portraitScale: 1.3334,
            landscapeScale: 1,
            desktopScale: 1.3334,
        },
        freeBuyBonusConfig: {
            buyBonusButtons: {
                src: 'images/buyBonus/buttonsFreeSpinsSplash_',
                name: 'freeBuyBonusButtons',
            },
            buyBonusSpine: {
                src: 'images/buyBonus/buyBonusSpine.json',
                name: 'freeBuyBonusSplash',
            },
            textConfig: {
                text: {
                    textureName: 'text.png',
                    textureNamePlural: 'textPlural.png',
                    slot: 'freeBuyBonusTitle',
                },
            },
            freeBuyBonusCounterFont: {
                src: 'images/buyBonus/freeBuyBonusCounter.fnt',
                name: 'freeBuyBonusCounter',
                size: 64,
                slot: 'freeBuyBonusCounter',
            },
            buttonsConfig: {
                continue: {
                    regularTextures: {
                        up: 'okIdle.png',
                        down: 'okDown.png',
                        over: 'okHover.png',
                        disabled: 'okInactive.png',
                        hitArea: 'okHitArea.png',
                    },
                    slot: 'acceptDownFreeBuyBonus',
                    name: 'continueButton',
                },
            },
            spineAnimationNames: {
                idle: 'idleFreeBuyBonus',
                intro: 'introFreeBuyBonus',
                outro: 'outroFreeBuyBonus',
            },
            counterLanguagesPosition: {
                en: [-95, 85],
                bg: [-194, 82],
                cs: [-130, 112],
                da: [-140, 85],
                de: [-195, 65],
                el: [-155, 103],
                es: [-165, 112],
                fr: [-155, 112],
                hr: [-195, 113],
                hu: [-145, 134],
                it: [-125, 112],
                ka: [-140, 110],
                mk: [-200, 82],
                nl: [-135, 87],
                pt: [-160, 114],
                'pt-BR': [-160, 90],
                ro: [-180, 112],
                ru: [-185, 105],
                sv: [-135, 86],
                uk: [-190, 93],
                fi: [-138, 88],
                sl: [-150, 85],
            },
        },
        animatedMultipleChoicePopUpConfig: {
            choiceOptionsCount: 0,
            choiceOption: [
                {
                    featureId: 'BUY_FREESPINS',
                    label: {
                        en: 'Buy Free Spins',
                        bg: 'Купете безплатни завъртания',
                    },
                },
            ],
        },
        externalUIConfig: {
            headerColors: ['#151736', '#38389D', '#151736'],
            bodyColors: ['#1E2558 50%', '#3B3BA4 100%'],
            footerColors: ['#151736', '#38389D', '#151736'],
            allSymbolsBackgroundColors: ['#000E49'],
            symbolBackgroundColors: ['#560000', '#6E0001'],
            activeSymbolBackgroundColors: ['#F92815', '#6E0001'],
            guaranteedWinBackgroundColors: ['#560000', '#6E0001'],
            guaranteedWinToggleBackgroundColors: ['#000E49'],
            activeGuaranteedWinBackgroundColors: ['#C3322E', '#AF1511'],
            amountInputBackgroundColors: ['#000E49'],
            moneyColor: '#FFFFFF',
            labelColor: '#FFD920',
        },
    }

    this.hasBigWin = false
    this.hasExtraWin = true
    this.isUsingExtraWinComponent = true

    this.extraWinConfig = {
        shouldSkipToFinalStage: false,
        isSkinBased: false,
        enableTwoColorTint: false,
        loader: 'extraWinResources',
        scale: 1,
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 2,
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 258],
            portraitOverride: {
                textOffset: [0, 0],
                counterOffset: [-8, 25],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIntro',
                idle: 'bigIdle',
                outro: '',
                transitions: [],
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'bigIntroPortrait',
                    idle: 'bigIdlePortrait',
                },
            },
            huge: {
                intro: 'hugeIntro',
                idle: 'hugeIdle',
                outro: '',
                transitions: ['big_to_huge'],
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeIntroPortrait',
                    idle: 'hugeIdlePortrait',
                    transitions: ['big_to_hugePortrait'],
                },
            },
            mega: {
                intro: 'megaIntro',
                idle: 'megaIdle',
                outro: '',
                transitions: ['big_to_mega', 'huge_to_mega'],
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaIntroPortrait',
                    idle: 'megaIdlePortrait',
                    transitions: ['big_to_megaPortrait', 'huge_to_megaPortrait'],
                    portraitScale: 1,
                },
            },
        },
        portraitScale: 1,
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 22,
            align: 'center',
            portraitScale: 1,
            spaceBetweenMoneyAndCents: -2,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [97.5, 127.5],
            quantity: [25, 75, 180],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [97.5, 127.5],
                animationType: 'fountain',
                quantity: [12, 37, 90],
                startXRange: [0, 810],
                yRange: [870, 975],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [0, 0],
            quantity: [0, 0, 0],
            rotationRange: [0, 0],
            durationRange: [1.5, 2.5],
            animationType: 'falling',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [97.5, 127.5],
                animationType: 'falling',
                quantity: [13, 38, 90],
                startXRange: [0, 810],
                yRange: [870, 975],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
    ]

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
        fixedLines: true,
        numSymbols: 13,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        numScatters: ['3'],
        hasMultiplier: true,
        useMultiplier: 'multipliedBy',
    }

    this.portraitBackgroundY = 0

    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }

    this.landscapeReelBorderPosition = { x: 0, y: 0 }
    this.portraitReelBorderPosition = { x: 0, y: 210 }

    this.reelBackgroundPortraitTexture = 'reelsBackground_Portrait.png'

    this.reelCoordX = 189
    this.reelCoordY = 92

    this.portraitReelCoordX = 3
    this.portraitReelCoordY = 217

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.numberOfRoyals = 4
    this.wildIndex = 11
    this.linesCount = [1, 5, 7, 10, 15]
    this.fixedLinesCount = true
    this.hasFreespins = true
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
        width: 1300,
        portraitOffsetY: 110,
        offsetY: -22,
        portraitBackgroundScale: { y: 0.74 },
    }

    this.jackpotBackgroundConfig = {
        width: 854,
        portraitOffsetY: 74,
        offsetY: -12,
    }

    this.bonusSpinsInfoConfig = {
        portraitPopUpOffsetY: -72,
    }

    this.delayAfterStopVideoOnLastReel = 0.2

    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']

    this.scatterConfig = [
        {
            index: 12,
            minCount: 2,
            freespinMinCount: 3,
            validReels: [true, true, true, true, true],
            freespinVideoIndex: 12,
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5'],
            anticipationTime: 2,
            anticipationSoundName: 'anticipation',
            freespinSound: 'win12High',
            repeatCount: -1,
            freespinSoundLow: 'win12Low',
        },
    ]

    this.reelSpines = [
        { src: 'images/videos/00.json', name: '0', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/01.json', name: '1', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/02.json', name: '2', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/03.json', name: '3', skin: 'default', repeatCount: 1 },
        { src: 'images/videos/04.json', name: '4', skin: 'default' },
        { src: 'images/videos/05.json', name: '5', skin: 'default' },
        { src: 'images/videos/06.json', name: '6', skin: 'default' },
        { src: 'images/videos/07.json', name: '7', skin: 'default' },
        { src: 'images/videos/08.json', name: '8', skin: 'default' },
        { src: 'images/videos/09.json', name: '9', skin: 'default' },
        { src: 'images/videos/10.json', name: '10', skin: 'default' },
        { src: 'images/videos/11.json', name: '11', skin: 'default', shouldCoverNeighboringCards: true },
        { src: 'images/videos/12.json', name: '12', skin: 'default', stopAnimation: 'stop' },
    ]

    this.reelImages = ['reelImages.json']

    this.jackpotDropDownConfig = {
        landscapeSize: [
            { width: 149, height: 40 },
            { width: 149, height: 80 },
            { width: 149, height: 80 },
            { width: 149, height: 40 },
        ],
    }

    this.anticipationConfig = {
        positions: {
            portraitX: 100,
            portraitY: 289,
            landscapeX: 103.5,
            landscapeY: 285,
        },
        positionByLevel: true,
        anticipationSoundName: 'anticipation',
        animationNamesByLevel: ['fgr1', 'fgr2', 'fgr3'],
        bgrAnimationNamesByLevel: ['bgr1', 'bgr2', 'bgr3'],
    }

    this.speedButtonConfig = {
        desktopCoords: {
            x: null,
            y: -28,
        },
        landscapeCoords: {
            x: null,
            y: 78,
        },
    }

    this.infoLineConfig = {
        portrait: {
            linePositionY: 663,
        },
        landscape: {
            linePositionY: 685,
        },
    }

    this.linesConfig = { offsetX: 728, offsetY: 405, portraitOffsetX: 411, portraitOffsetY: 457 }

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
                    duration: 97.959,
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
                    duration: 2.975,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation2',
                    start: 3.025,
                    duration: 2.975,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation3',
                    start: 6.05,
                    duration: 2.975,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 9.076,
                    duration: 7.385,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 16.51,
                    duration: 3.865,
                    type: 'ducking-master',
                },
                {
                    name: 'bonusAcceptButton',
                    start: 20.426,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'bonusCancelButton',
                    start: 22.476,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 24.526,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSound',
                    start: 26.576,
                    duration: 3.556,
                    type: 'common',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 30.181,
                    duration: 50.087,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinSplash',
                    start: 80.318,
                    duration: 3.624,
                    type: 'ducking-master',
                },
                {
                    name: 'freeSpinSplashOutro',
                    start: 83.992,
                    duration: 1.812,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine',
                    start: 85.854,
                    duration: 5.373,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 91.278,
                    duration: 7.007,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 98.335,
                    duration: 3.723,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 102.108,
                    duration: 6.621,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 108.778,
                    duration: 3.724,
                    type: 'ducking-master',
                },
                {
                    name: 'minusButton',
                    start: 112.552,
                    duration: 1.006,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 113.608,
                    duration: 3.556,
                    type: 'common',
                },
                {
                    name: 'plusButton',
                    start: 117.214,
                    duration: 1.45,
                    type: 'common',
                },
                {
                    name: 'scatterHit1',
                    start: 118.714,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 120.764,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 122.814,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHit4',
                    start: 124.864,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'scatterHit5',
                    start: 126.914,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 128.964,
                    duration: 6.261,
                    type: 'ducking-master',
                },
                {
                    name: 'wildHit',
                    start: 135.275,
                    duration: 1.39,
                    type: 'common',
                },
                {
                    name: 'wildX2High',
                    start: 136.715,
                    duration: 3.22,
                    type: 'ducking-master',
                },
                {
                    name: 'wildX2Low',
                    start: 139.985,
                    duration: 3.271,
                    type: 'ducking-master',
                },
                {
                    name: 'win0',
                    start: 143.306,
                    duration: 2.25,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 145.606,
                    duration: 2.463,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 148.119,
                    duration: 2.463,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 150.631,
                    duration: 2.687,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 153.368,
                    duration: 3.134,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 156.552,
                    duration: 3.8,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 160.402,
                    duration: 3.582,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 164.034,
                    duration: 3.778,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 167.862,
                    duration: 4.478,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 172.39,
                    duration: 5.379,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 177.819,
                    duration: 6.087,
                    type: 'ducking-master',
                },
                {
                    name: 'win11',
                    start: 183.956,
                    duration: 5.373,
                    type: 'ducking-master',
                },
                {
                    name: 'win12High',
                    start: 189.379,
                    duration: 5.032,
                    type: 'ducking-master',
                },
                {
                    name: 'win12Low',
                    start: 194.461,
                    duration: 5.441,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 199.953,
                    duration: 3.556,
                    type: 'ducking-master',
                },
            ],
        },
        {
            src: 'mainSounds.mp3',
            id: 'mainSounds',
            sounds: [
                {
                    name: 'spinSound',
                    start: 0.0,
                    duration: 0.219,
                    type: 'common',
                },
                {
                    name: 'stopReelAllSound',
                    start: 0.269,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 0.694,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'unmuteSound',
                    start: 1.119,
                    duration: 2.0,
                    type: 'common',
                },
            ],
        },
    ]

    this.buyBonusLanguages = [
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
        'fi',
        'ko',
        'pt-BR',
        'sk',
        'sl',
    ]

    this.betAmountLanguages = [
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
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'mk',
        'ka',
        'pt-BR',
    ]

    this.introSplashLanguages = [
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
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'mk',
        'ka',
        'pt-BR',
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
        'pt-BR',
        'sk',
        'ko',
        'sl',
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
        'ka',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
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
        'ka',
        'fi',
        'pt-BR',
        'sk',
        'ko',
        'sl',
    ]

    this.chanceOfMaxWinProbability = '1:50912000'

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.reelHeight = 573
        this.reelCoordX = 192
        this.portraitReelCoordX = 4
        this.portraitReelCoordY = 294
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitReelsScaleFactor = 0.756222
        this.portraitReelWidth = 159
        this.portraitReelSpacing = 2
        this.portraitBackground = 'portraitBackground.png'
        this.landscapeBackgroundFreespins = 'backgroundFS.png'
        this.portraitBackgroundFreespins = 'portraitBackgroundFS.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 1, y: 287 }
        this.portraitReelBorderPosition = { x: -53, y: 279 }
        this.landscapeReelBorderPosition = { x: 115, y: 69 }
        this.landscapeReelsBackgroundPosition = { x: 189, y: 90 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 205
        this.landscapeGameNameY = 0
        this.backgroundConfig = {
            gameNameAnimationPositionX: 720,
            gameNameAnimationPositionY: 34,
            desktopGameNameAnimationPositionY: 34,
            portraitGameNameAnimationPositionY: 247,
            isFreespinBackgroundEnabled: true,
            freespinBackgroundResourcePath: 'images/externalUI/background_fs.json',
        }

        // this.idleAnimationsConfig = {
        //     externalAnimationConfigs: [
        //         {
        //             name: 'backgroundAnimation',
        //             src: 'images/backgroundAnimations/logo.json',
        //             animationName: 'idle',
        //             intervalBetweenLoops: 0,
        //             landscape: {
        //                 x: 720,
        //                 y: 405,
        //                 scale: 1,
        //             },
        //         },
        //     ],
        // }

        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.fsBackgroundResourcePath = 'images/externalUI/background_fs.json'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 198, y: 20 }
        this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 228 }
        this.gambleConfig = {
            offsetY: -27,
            portraitOffsetY: 192,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: -10 },
            },
            portrait: {
                maxCapOffset: { x: 288, y: 57 },
                winMoneyBounds: { width: 231, height: 72 }, // sets max cap reached label bounds
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }
        // ;(this.freespinAnimationsConfig = {
        //     retriggerAnimations: {
        //         retriggerText: {
        //             scale: 1,
        //             portraitScale: 3,
        //             x: 0,
        //             y: 0,
        //             portraitX: -650,
        //             portraitY: -20,
        //         },
        //     },
        // }),
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 1,
                x: -1.5,
                y: 85,
            },
        }

        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }

        this.externalUIComponentStates = {
            isBuyBonusComponentActive: true,
        }
    }
}

window['egtGlobal'].Config = Config
