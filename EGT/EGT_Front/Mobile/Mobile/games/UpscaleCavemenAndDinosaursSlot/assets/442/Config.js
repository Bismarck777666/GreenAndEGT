function Config() {
    this.reelWidth = 192
    this.reelHeight = 573
    this.reelSpacing = 3
    this.reelCoordX = 234
    this.reelCoordY = 97

    this.portraitReelsScaleFactor = 0.8131

    this.portraitReelCoordX = 6 * (0.72727272 / this.portraitReelsScaleFactor) // original factor divided by the current factor
    this.portraitReelCoordY = 193

    this.portraitReelWidth = 158
    this.portraitReelSpacing = 3 * (0.72727272 / this.portraitReelsScaleFactor) // original factor divided by the current factor

    this.shouldUseMobileResolutionOnDesktop = true

    this.jackpotBackgroundConfig = {
        portraitReelsScaleFactor: 0.72727272,
    }

    this.gambleConfig = {
        portraitReelsScaleFactor: 0.72727272,
    }

    this.gameLabelsConfig = {
        portrait: {
            maxCapOffset: { x: 0, y: 6 },
        },
    }

    this.hasDoubleChance = false

    this.buyBonusConfig = {
        declineButtonPlaySound: 'buttonBuyBonusDecline',
        acceptButtonPlaySound: 'buttonBuyBonusAccept',
        increaseButtonPlaySound: 'buttonBuyBonusIncrease',
        decreaseButtonPlaySound: 'buttonBuyBonusDecrease',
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
            headerColors: ['#0B1A24', '#3991B5', '#0B1A24'],
            bodyColors: ['#11212B', '#11212B'],
            footerColors: ['#0B1A24', '#3991B5', '#0B1A24'],
            amountInputBackgroundColors: ['#240205'],
            moneyColor: '#FFCF1F',
            labelColor: '#FFFFFF',
        },
        animatedPopUpConfig: {
            priceMoneyConfig: {
                fontFamily: 'bonusPrizeMoney',
                moneyFontSize: 50,
                align: 'center',
                bounds: { width: 350, height: 10 },
                offsetY: 0,
                slot: 'bonusPrizeMoney',
            },
            betLabelConfig: {
                fontSize: 15,
            },
            betCurrencyConfig: {
                fontSize: 15,
                offsetY: -5,
            },
            betMoneyConfig: {
                moneyFontSize: 45,
            },
            titleLanguages: [
                'bg',
                'cs',
                'da',
                'de',
                'el',
                'en',
                'es',
                'fi',
                'fr',
                'hr',
                'hu',
                'it',
                'ka',
                'mk',
                'nl',
                'pt',
                'pt-BR',
                'ro',
                'ru',
                'sk',
                'sv',
                'uk',
                'ko',
            ],
        },
        freeBuyBonusConfig: {
            showStartMessageSound: 'buttonBuyBonus',
            defaultButtonHitAreaConfig: {
                shouldPerfectPixelBeUsedForHitArea: true,
                thresholdAlpha: 0.05,
                debug: false,
            },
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
                    slot: 'buyBonusTitle',
                },
            },
            freeBuyBonusCounterFont: {
                src: 'images/buyBonus/counter-export@1.5x.fnt',
                name: 'counter-export@1.5x',
                size: 150,
                slot: 'freeBuyBonusCounter',
            },
            buttonsConfig: {
                continue: {
                    regularTextures: {
                        up: 'buttonIdle.png',
                        down: 'buttonClicked.png',
                        over: 'buttonHover.png',
                        disabled: 'acceptInactive.png',
                        hitArea: 'buttonHitArea.png',
                    },
                    slot: 'acceptButton',
                    name: 'okButton',
                },
            },
            spineAnimationNames: {
                idle: 'idleFreeBuyBonus',
                intro: 'introFreeBuyBonus',
                outro: 'outroFreeBuyBonus',
            },
            titleLanguages: [
                'bg',
                'cs',
                'da',
                'de',
                'el',
                'en',
                'es',
                'fi',
                'fr',
                'hr',
                'hu',
                'it',
                'ka',
                'ko',
                'mk',
                'nl',
                'pt',
                'pt-BR',
                'ro',
                'ru',
                'sk',
                'sv',
                'uk',
            ],
            counterLanguagesPosition: {
                en: [-14, 20],
                bg: [-74, 20],
                cs: [-84, 20],
                da: [-44, 20],
                de: [-84, 20],
                el: [-44, 20],
                es: [-74, 20],
                fr: [-80, 20],
                hr: [-34, -10],
                hu: [-74, 20],
                it: [-68, 20],
                ka: [-30, 20],
                mk: [-74, 20],
                nl: [-40, 20],
                pt: [-80, 20],
                ro: [-76, 20],
                ru: [-74, 20],
                sv: [-44, 20],
                uk: [-72, 20],
                fi: [-50, 20],
                sk: [160, -110],
                ko: [-52, 72],
                'pt-BR': [-80, 20],
            },
            counterLanguagesScale: {},
            counterLanguagesPosition2Digits: {
                en: [-14, 20],
                bg: [-74, 20],
            },
            counterLanguagesPosition1Award: {
                sk: [-14, 20],
            },
        },
    }

    this.desktopVectorGraphicsOffsetY = 0

    this.landscapeGameNameY = 0
    this.mobileLandscapeGameNameY = 0
    this.mobileLandscapeGameNameScale = 1
    this.hasSeparateGameNames = true
    this.portraitGameNameY = 2

    this.numImages = 13
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 10
    this.linesCount = [1, 5, 10, 15, 20]
    this.fixedLinesCount = true
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.coinAnimationCoef = -1

    this.hasBulbs = false
    this.hasLinesIndicator = false

    this.bigWinLoopSoundDelay = 0.312
    this.hugeWinLoopSoundDelay = 0.493
    this.megaWinLoopSoundDelay = 0.443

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
        font: {
            name: 'counter-export.fnt',
            src: 'bigWin/counter-export.fnt',
        },
        asset: {
            name: 'extraWin',
            src: 'bigWin/bigWin.json',
        },
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 150],
            portraitOverride: {
                textOffset: [0, 0],
                counterOffset: [-50, 150],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIn',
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
                    intro: 'bigInPortrait',
                    idle: 'bigIdlePortrait',
                },
            },
            huge: {
                intro: 'hugeIn',
                idle: 'hugeIdle',
                outro: '',
                transitions: ['bigHuge'],
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeInPortrait',
                    idle: 'hugeIdlePortrait',
                    transitions: ['bigHugePortrait'],
                },
            },
            mega: {
                intro: 'megaIn',
                idle: 'megaIdle',
                outro: '',
                transitions: ['hugeMega', 'bigMega'],
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaInPortrait',
                    idle: 'megaIdlePortrait',
                    transitions: ['hugeMegaPortrait', 'bigMegaPortrait'],
                    portraitScale: 1,
                },
            },
        },
        portraitScale: 1,
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 24,
            align: 'center',
            portraitScale: 1.1,
        },
        dinosaurRun: {
            bigWin: {
                name: 'bigDinosaurRun',
                slot: 'BW_Spawn_Slot',
                fps: 30,
                frames: 50,
                passBeforeNextTransitionPoint: 1,
                runSoundDelay: 0.3,
            },
            hugeWin: {
                name: 'hugeDinosaurRun',
                slot: 'HW_Spawn_Slot',
                fps: 30,
                frames: 50,
                passOnTransitionPoints: 0.1,
                passBeforeNextTransitionPoint: 0.5,
                runSoundDelay: 0.17,
            },
            megaWin: {
                name: 'megaWin_dinosaurRun',
                slot: 'MW_Spawn_Slot',
                fps: 30,
                frames: 50,
                passOnTransitionPoints: 0.3,
                passBeforeNextTransitionPoint: 0.5,
                runSoundDelay: 0.25,
            },
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [105, 200],
            quantity: [50, 75, 10],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'cannon',
            loaderName: 'coin',
            videoConfig: { src: 'images/videos/coin.json', fps: 30, loop: true }, // or videoConfig: null if the particle is not a video
            startXRange: [650, 750],
            endXMaxDeviation: 350,
            portraitOverride: {
                sizeRange: [105, 200],
                animationType: 'cannon',
                quantity: [50, 75, 100],
                endXMaxDeviation: 350,
                startXRange: [350, 450],
                yRange: [100, 400],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
    ]

    this.winVisualizationType = 'spineLines'
    this.spineLinesConfig = { portraitOffsetY: 50 }

    this.hasInstantWin = true
    this.instantWinConfig = {
        resources: [
            {
                src: 'images/instantWin/instantWin.json',
                name: 'instantWin',
            },
        ],
    }

    this.infoLineConfig = {
        landscape: {
            linePositionY: 683,
        },
        portrait: {
            linePositionY: 665,
        },
    }

    this.gambleConfig = {
        height: 604,
        offsetY: -16,
    }

    this.bonusPopUpStrokeColor = 0xf0ac18

    this.hasBackgroundMusic = true
    this.hasSeparateBackgrounds = true
    this.portraitBackgroundY = 0
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'portraitBackground.png'
    this.multiPackBackgroundResources = ['images/background-0.json', 'images/background-1.json']

    this.portraitReelsBackgroundPosition = { x: 0, y: 1 }
    this.portraitReelBorderPosition = { x: 0, y: 1 }

    this.scatterConfig = [
        {
            index: 11,
            bonusIndex: 12,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [true, false, true, false, true],
            freespinVideoIndex: 11,
            freespinSound: 'win11',
            stopSounds: ['scatterHit1', null, 'scatterHit2', null, 'scatterHit3'],
        },
    ]

    this.wildSoundsConfig = ['wildHit', 'wildHit', 'wildHit', 'wildHit', 'wildHit']

    this.reelVideos = [
        { src: ['images/videos/00.json'], fps: 30, repeatCount: 1 },
        { src: ['images/videos/01.json'], fps: 30, repeatCount: 1 },
        { src: ['images/videos/02.json'], fps: 30, repeatCount: 1 },
        { src: ['images/videos/03.json'], fps: 30, repeatCount: 1 },
        { src: ['images/videos/04.json'], fps: 30 },
        { src: ['images/videos/05.json'], fps: 30 },
        { src: ['images/videos/06.json'], fps: 30 },
        { src: ['images/videos/07.json'], fps: 30 },
        { src: ['images/videos/08.json'], fps: 30 },
        { src: ['images/videos/09.json'], fps: 30 },
        { src: ['images/videos/10.json'], fps: 30 },
        { src: ['images/videos/11-0.json', 'images/videos/11-1.json'], fps: 30 },
        { src: ['images/videos/12-0.json', 'images/videos/12-1.json'], fps: 30 },
    ]

    this.stopVideos = [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        { src: ['images/videos/11_popup.json'], fps: 30, frameName: '11_popup_' },
    ]

    this.hasAnticipation = true
    this.anticipation = {
        reelVideo: {
            src: ['images/anticipation/anticipation.json'],
            fps: 15,
            loop: true,
        },
    }

    this.anticipationVideoOffset = { x: -5, y: -6, widthScale: 2, heightScale: 2, scale: 2 }

    this.reelImages = ['reelImages.json']

    this.jackpotDropDownConfig = {
        landscapeSize: [
            { width: 149, height: 80 },
            { width: 149, height: 80 },
            { width: 149, height: 80 },
            { width: 149, height: 40 },
        ],
    }

    this.fullLineSounds = [
        { card: 0, name: 'fullLine2' },
        { card: 1, name: 'fullLine2' },
        { card: 2, name: 'fullLine2' },
        { card: 3, name: 'fullLine2' },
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
                    start: 0,
                    duration: 24,
                    type: 'ducking-slave',
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'anticipation',
                    start: 0,
                    duration: 3.067,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWin',
                    start: 3.117,
                    duration: 13.714,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinDino',
                    start: 16.881,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 18.931,
                    duration: 3.313,
                    type: 'ducking-master',
                },
                {
                    name: 'brontosaursIn',
                    start: 22.294,
                    duration: 10,
                    type: 'ducking-slave',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 32.344,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusAccept',
                    start: 34.394,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecline',
                    start: 36.444,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecrease',
                    start: 38.494,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusIncrease',
                    start: 40.544,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSound',
                    start: 42.594,
                    duration: 1.715,
                    type: 'common',
                },
                {
                    name: 'dinoIdleEatsABug',
                    start: 44.358,
                    duration: 8,
                    type: 'ducking-slave',
                },
                {
                    name: 'dinoIdleHeadshot',
                    start: 52.408,
                    duration: 4,
                    type: 'common',
                },
                {
                    name: 'dinoIdlePointing',
                    start: 56.458,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'dinoIdleScared',
                    start: 59.508,
                    duration: 4,
                    type: 'common',
                },
                {
                    name: 'dinoIdleSmoke',
                    start: 63.558,
                    duration: 8,
                    type: 'ducking-slave',
                },
                {
                    name: 'dinoInstantWin',
                    start: 71.608,
                    duration: 5,
                    type: 'ducking-master',
                },
                {
                    name: 'dragonflyIn',
                    start: 76.658,
                    duration: 8,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 84.708,
                    duration: 32.073,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinsLabel',
                    start: 116.831,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'fsSplash',
                    start: 119.881,
                    duration: 5.007,
                    type: 'ducking-master',
                },
                {
                    name: 'fsSplashEnd',
                    start: 124.938,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine',
                    start: 126.988,
                    duration: 5.333,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLine2',
                    start: 132.371,
                    duration: 3.556,
                    type: 'ducking-master',
                },
                {
                    name: 'hideFreeSpinsLabel',
                    start: 135.977,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 139.027,
                    duration: 13.521,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinDino',
                    start: 152.598,
                    duration: 2,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 154.648,
                    duration: 3.491,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 158.189,
                    duration: 13.241,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinDino',
                    start: 171.48,
                    duration: 2.25,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 173.78,
                    duration: 3.8,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHit1',
                    start: 177.631,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHit2',
                    start: 180.181,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHit3',
                    start: 182.731,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHit4',
                    start: 185.281,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus1',
                    start: 187.831,
                    duration: 3.871,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus1Melody',
                    start: 191.752,
                    duration: 1.936,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus2',
                    start: 193.737,
                    duration: 3.871,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus2Melody',
                    start: 197.658,
                    duration: 1.936,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus3',
                    start: 199.644,
                    duration: 3.871,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorHitBonus3Melody',
                    start: 203.565,
                    duration: 1.936,
                    type: 'ducking-master',
                },
                {
                    name: 'meteorShower',
                    start: 205.55,
                    duration: 4,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 209.6,
                    duration: 0.857,
                    type: 'common',
                },
                {
                    name: 'numberOfFreeSpins',
                    start: 210.507,
                    duration: 3.871,
                    type: 'ducking-master',
                },
                {
                    name: 'plus1FreeSpins',
                    start: 214.428,
                    duration: 2.903,
                    type: 'ducking-master',
                },
                {
                    name: 'plus2FreeSpins',
                    start: 217.381,
                    duration: 2.903,
                    type: 'ducking-master',
                },
                {
                    name: 'plus3FreeSpins',
                    start: 220.335,
                    duration: 2.903,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterHit1',
                    start: 223.288,
                    duration: 1.421,
                    type: 'common',
                },
                {
                    name: 'scatterHit2',
                    start: 224.759,
                    duration: 1.504,
                    type: 'common',
                },
                {
                    name: 'scatterHit3',
                    start: 226.313,
                    duration: 1.652,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 228.015,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'totalWinEnd',
                    start: 232.065,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                { name: 'wildHit', start: 234.615, duration: 1.25, type: 'common' },
                {
                    name: 'win0',
                    start: 235.915,
                    duration: 3.111,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 239.076,
                    duration: 3.111,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 242.237,
                    duration: 3.111,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 245.398,
                    duration: 3.556,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 249.004,
                    duration: 5.333,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 254.387,
                    duration: 5.333,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 259.771,
                    duration: 6.222,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 266.043,
                    duration: 6.222,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 272.315,
                    duration: 3.892,
                    type: 'ducking-master',
                },
                {
                    name: 'win9',
                    start: 276.257,
                    duration: 5.429,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 281.736,
                    duration: 6.007,
                    type: 'ducking-master',
                },
                {
                    name: 'win11',
                    start: 287.792,
                    duration: 5.333,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 293.176,
                    duration: 4.966,
                    type: 'ducking-master',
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
        'pt-BR',
        'sk',
        'ko',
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
        'fi',
        'pt-BR',
        'sk',
        'ko',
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
    ]

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 280
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 89
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.landscapeBackground = 'background.png'
        this.portraitBackground = 'portraitBackground.png'
        this.hasSeparateGameNames = true
        this.portraitReelsBackgroundPosition = { x: 0, y: 89 }
        this.portraitReelBorderPosition = { x: 0, y: 88 }
        // this.landscapeReelBorderPosition = { x: 207, y: 83 }
        // this.landscapeReelsBackgroundPosition = { x: 234, y: 95 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 90
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.multiPackBackgroundResources = [
            'images/externalUI/background-0.json',
            'images/externalUI/background-1.json',
        ]
        this.backgroundAnimationsResources = { src: 'images/externalUI/backgroundAnimations/idle.json' }
        this.idleAnimationResource = { src: 'images/externalUI/idleAnimations/dinosaurInBackground.json' }
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 404, y: 722.5 }
        this.gambleConfig = {
            offsetY: -29,
            portraitOffsetY: 180,
        }
        this.idleAnimationConfig = {
            portraitX: 315,
            portraitY: 765,
            portraitScale: 0.89898989,
        }
        this.externalUIComponentsToHideDuringFSAnimation = {
            portrait: {
                jpBoxes: true,
                infoline: true,
                buttons: true,
                playerInfo: true,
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
