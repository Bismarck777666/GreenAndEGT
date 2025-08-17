function Config() {
    this.reelWidth = 210
    this.reelHeight = 576
    this.reelSpacing = 0
    this.reelCoordX = 195
    this.reelCoordY = 94

    this.portraitReelWidth = 159
    this.portraitReelSpacing = 0
    this.portraitReelCoordX = 8

    this.hasSeparateBackgrounds = true
    this.mobileLandscapeGameNameScale = 1
    this.portraitGameNameY = 2

    this.numImages = 11
    this.numReels = 5
    this.numReelCards = 3
    this.wildIndex = 9
    this.linesCount = [1, 10, 15, 20, 25]
    this.fixedLinesCount = true
    this.hasFreespins = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.coinAnimationCoef = -1
    this.hasLinesIndicator = false
    this.flipLIOnLeftHandMode = false

    this.useLIImage = true
    this.LIpositionXLeft = 75
    this.LIpositionYLeft = 220

    this.spineLinesConfig = {
        offsetX: 0,
        offsetY: 27,
        portraitOffsetX: 0,
        portraitOffsetY: 75,
    }

    this.infoLineConfig = {
        desktop: {
            moneyLabelOffsetY: -2,
        },
    }

    this.freespinsAnimation = {
        portrait: {
            scale: 1,
            x: 0,
            y: 0,
        },
    }

    this.extraWinConfig = {
        shouldSkipToFinalStage: true,
        isSkinBased: false,
        enableTwoColorTint: false,
        loader: 'extraWinResources',
        hasBackgroundFade: true,
        backgroundFadeInDuration: 1,
        backgroundFadeAlpha: 0.5,
        fadeOutDuration: 0.5,
        offsetConfig: {
            textOffset: [0, 0],
            counterOffset: [0, 140],
            portraitOverride: {
                textOffset: [200, -60],
                counterOffset: [215, 105],
            },
        },
        stagesConfig: {
            big: {
                intro: 'bigIntro',
                idle: 'bigIdle',
                outro: 'bigIntro',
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
                    intro: 'bigIntro',
                    idle: 'bigIdle',
                },
            },
            huge: {
                intro: 'hugeIntro',
                idle: 'hugeIdle',
                outro: 'hugeIntro',
                transitions: [],
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'hugeIntro',
                    idle: 'hugeIdle',
                    transitions: [],
                },
            },
            mega: {
                intro: 'megaIntro',
                idle: 'megaIdle',
                outro: 'megaIntro',
                transitions: [],
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'megaIntro',
                    idle: 'megaIdle',
                    transitions: [],
                },
            },
        },
        portraitScale: 0.67,
        font: {
            loader: 'extraWinResources',
            src: 'extraWin/fonts/counter-export.fnt',
            name: 'counter-export',
        },
        counterTextConfig: {
            fontFamily: 'counter-export',
            moneyFontSize: 24,
            align: 'center',
            portraitScale: 1,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [150, 200],
            quantity: [50, 75, 10],
            rotationRange: [-1, 1],
            durationRange: [1.5, 2.5],
            animationType: 'waterfall',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/videos/coin.json', fps: 30, loop: true },
            startXRange: [0, 50],
            portraitOverride: {
                sizeRange: [98, 127],
                animationType: 'waterfall',
                quantity: [50, 75, 100],
                startXRange: [0, 810],
                yRange: [580, 650],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
    ]

    this.helpParams = {
        introIds: ['1', '4', '8', '9'],
        cascadeGame: 'default',
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '8', '6', '5'],
        freeSpinIds: [
            'scFree_Spins',
            '4',
            '20',
            '5',
            '7',
            '8',
            '9',
            '10',
            '11',
            '21',
            '13',
            '14',
            'scBuy_Free_Spins',
            '2',
        ],
        freeSpinTitleId: 3,
        buyFreeSpins: ['7'],
        featureCosts: 30,
        hasMultiplier: false,
        buyBonus: true,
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
        useWith: true,
        useToPlay: true,
        useFS: true,
        cannotRetriggered: true,
        orFreeSpins: true,
        orWhich: true,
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
            headerColors: ['#ba7f05', '#feda2e', '#ba7f05'],
            headerLabelColor: '#211c21',
            bodyColors: ['#3f393f 0%', '#3f393f 100%'],
            footerColors: ['#ba7f05', '#feda2e', '#ba7f05'],
            balanceColor: '#211c21',
            moneyColor: '#ffffff',
            labelColor: '#fee880',
            closeButtonColor: '#211c21',
            amountInputBackgroundColors: ['#211c21'],
        },
        bbButtonPortraitPosY: 873,
        bbButtonLandscapePosY: 612,
        bbButtonPosY: 652,
        animatedPopUpConfig: {
            buyBonusButtons: {
                src: 'images/buyBonus/buyBonusButtons.json',
                name: 'buyBonusButtons',
            },
            buttonsConfig: {
                increase: {
                    regularTextures: {
                        up: 'arrowPlusIdle.png',
                        down: 'arrowPlusDown.png',
                        disabled: 'arrowPlusInactive.png',
                        hitArea: 'arrowPlusHitArea.png',
                    },
                    slot: 'plusButton',
                    name: 'increaseButton',
                },
                decrease: {
                    regularTextures: {
                        up: 'arrowMinusIdle.png',
                        down: 'arrowMinusDown.png',
                        disabled: 'arrowMinusInactive.png',
                        hitArea: 'arrowMinusHitArea.png',
                    },
                    slot: 'minusButton',
                    name: 'decreaseButton',
                },
                accept: {
                    regularTextures: {
                        up: 'acceptIdle.png',
                        down: 'acceptDown.png',
                        over: 'acceptHover.png',
                        disabled: 'acceptInactive.png',
                        hitArea: 'acceptHitArea.png',
                    },
                    slot: 'acceptButton',
                    name: 'acceptButton',
                },
                decline: {
                    regularTextures: {
                        up: 'cancelIdle.png',
                        down: 'cancelDown.png',
                        over: 'cancelHover.png',
                        hitArea: 'cancelHitArea.png',
                    },
                    slot: 'declineButton',
                    name: 'declineButton',
                },
            },
            priceMoneyConfig: {
                fontFamily: 'bonusPrizeMoney',
                moneyFontSize: 48,
                align: 'center',
                bounds: { width: 460, height: 10 },
                offsetY: -50,
                debug: false,
                slot: '15euro',
                centerAlignOnlyMoney: false,
            },
            betCurrencyConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 100, height: 12 },
                offsetY: 7,
                align: 'center',
                debug: false,
                slot: 'betCurrency',
            },
            betMoneyConfig: {
                fontFamily: 'ArialBold30Bitmap-scb',
                align: 'center',
                moneyFontSize: 45,
                bounds: { width: 190, height: 30 },
                offsetY: 35,
                debug: false,
                slot: 'betMoney',
            },
            betLabelConfig: {
                fontSize: 15,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 100, height: 12 },
                offsetY: 67,
                align: 'center',
                debug: false,
                slot: 'betLabel',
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
                'pt-BR',
                'tr',
                'sk',
            ],
            portraitScale: 1.3334,
            desktopScale: 1.3334,
            landscapeScale: 1,
        },
        freeBuyBonusConfig: {
            portraitScale: 1.3334,
            desktopScale: 1.3334,
            landscapeScale: 1,
            showStartMessageSound: 'buttonBuyBonusAccept',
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
            buttonsConfig: {
                continue: {
                    regularTextures: {
                        up: 'okButtonIdle.png',
                        down: 'okButtonDown.png',
                        over: 'okButtonHover.png',
                        disabled: 'acceptInactive.png',
                        hitArea: 'okButtonHitArea.png',
                    },
                    slot: 'okButton',
                    name: 'continueButton',
                },
            },
            spineAnimationNames: {
                idle: 'idleFreeBuyBonus',
                intro: 'introFreeBuyBonus',
                outro: 'outroFreeBuyBonus',
            },
            freeBuyBonusCounterFont: {
                src: 'images/buyBonus/counterFreeBuyBonus.fnt',
                name: 'counterFreeBuyBonus',
                size: 85,
                slot: 'freeBuyBonusCounter',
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
                'tr',
                'pt-BR',
                'sk',
            ],
            counterLanguagesPosition: {
                bg: [-172, 25],
                en: [-88, 15],
                cs: [-142, 22],
                da: [-140, 15],
                de: [-165, 5],
                el: [-145, 15],
                es: [-168, 20],
                fr: [-170, 22],
                hr: [-168, 43],
                hu: [-172, 51],
                it: [-132, 17],
                ka: [-135, 12],
                mk: [-165, 22],
                nl: [-138, 15],
                pt: [-155, 30],
                ro: [-170, 15],
                ru: [-165, 35],
                sv: [-135, 17],
                uk: [-165, 20],
                fi: [-185, 20],
                tr: [-100, 75],
                sk: [-90, 100],
                'pt-BR': [-155, 30],
            },
            counterLanguagesPosition2Digits: {
                bg: [-172, 25],
                en: [-88, 15],
                cs: [-142, 22],
                da: [-140, 15],
                de: [-165, 5],
                el: [-145, 15],
                es: [-168, 20],
                fr: [-170, 22],
                hr: [-168, 43],
                hu: [-172, 51],
                it: [-132, 17],
                ka: [-135, 12],
                mk: [-165, 22],
                nl: [-138, 15],
                pt: [-155, 30],
                ro: [-170, 15],
                ru: [-165, 35],
                sv: [-135, 17],
                uk: [-165, 20],
                fi: [-185, 20],
                tr: [-100, 75],
                sk: [-100, 100],
                'pt-BR': [-175, 30],
            },
            counterLanguagesScale: {
                bg: 1,
                en: 1,
                sk: 0.6,
            },
        },
    }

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

    this.linesConfig = { offsetX: -1, offsetY: 0, portraitOffsetX: -80, portraitOffsetY: 102 }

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
            freespinSound: 'win10',
            freespinVideoIndex: 10,
            stopSounds: ['scatterStopSound1', 'scatterStopSound2', 'scatterStopSound3', null, null],
        },
    ]

    this.chanceOfMaxWinProbability = '1:1010'

    this.reelVideos = [
        { src: ['images/videos/00.json'], fps: 30, loop: false },
        { src: ['images/videos/01.json'], fps: 30, loop: false },
        { src: ['images/videos/02.json'], fps: 30, loop: false },
        { src: ['images/videos/03.json'], fps: 30, loop: false },
        { src: ['images/videos/04.json'], fps: 30, loop: false },
        { src: ['images/videos/05.json'], fps: 30, loop: false },
        { src: ['images/videos/06.json'], fps: 30, loop: false },
        { src: ['images/videos/07-0.json', 'images/videos/07-1.json'], fps: 30, loop: false, offsetY: 0 },
        { src: ['images/videos/08-0.json', 'images/videos/08-1.json'], fps: 30, loop: false },
        { src: ['images/videos/09-0.json', 'images/videos/09-1.json'], fps: 30, loop: false },
        { src: ['images/videos/10-0.json', 'images/videos/10-1.json'], fps: 30, loop: false },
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
        { src: ['images/videos/09land.json'], fps: 30, loaderId: '09_stop', frameName: '09land_' },
        { src: ['images/videos/10idle.json'], fps: 30, loaderId: '10_stop', frameName: '10idle_' },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = []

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
    ]

    this.gameSounds = [
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 64,
                    type: 'ducking-slave',
                },
            ],
        },
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'bigWinStart',
                    start: 0,
                    duration: 6.375,
                    type: 'ducking-master',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 6.425,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusAccept',
                    start: 7.975,
                    duration: 1.805,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecline',
                    start: 9.83,
                    duration: 1.438,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecrease',
                    start: 11.317,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusIncrease',
                    start: 12.367,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'creditAnimationSound',
                    start: 13.417,
                    duration: 11,
                    type: 'common',
                },
                {
                    name: 'disappearSound',
                    start: 24.467,
                    duration: 2.625,
                    type: 'common',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 27.142,
                    duration: 13.714,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinSplash',
                    start: 40.907,
                    duration: 5.25,
                    type: 'ducking-slave',
                },
                {
                    name: 'fullLine',
                    start: 46.207,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 50.257,
                    duration: 5.375,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 55.682,
                    duration: 6.5,
                    type: 'ducking-master',
                },
                {
                    name: 'reelAccelerationSound1',
                    start: 62.232,
                    duration: 2.25,
                    type: 'ducking-master',
                },
                {
                    name: 'scatterStopSound1',
                    start: 64.532,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'scatterStopSound2',
                    start: 65.582,
                    duration: 1.25,
                    type: 'common',
                },
                {
                    name: 'scatterStopSound3',
                    start: 66.882,
                    duration: 3.969,
                    type: 'common',
                },
                {
                    name: 'spinSound',
                    start: 70.9,
                    duration: 0.219,
                    type: 'common',
                },
                {
                    name: 'stopReelAllSound',
                    start: 71.169,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 71.594,
                    duration: 0.25,
                    type: 'common',
                },
                {
                    name: 'stopWildSound',
                    start: 71.894,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'totalWinStart',
                    start: 72.944,
                    duration: 4.844,
                    type: 'ducking-master',
                },
                {
                    name: 'unmuteSound',
                    start: 77.838,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'win0',
                    start: 79.888,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win1',
                    start: 83.938,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win2',
                    start: 87.988,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win3',
                    start: 92.038,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win4',
                    start: 96.088,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win5',
                    start: 100.138,
                    duration: 4,
                    type: 'ducking-master',
                },
                {
                    name: 'win6',
                    start: 104.188,
                    duration: 5,
                    type: 'ducking-master',
                },
                {
                    name: 'win7',
                    start: 109.238,
                    duration: 4.547,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 113.835,
                    duration: 5,
                    type: 'ducking-master',
                },
                {
                    name: 'win10',
                    start: 118.885,
                    duration: 4.75,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 123.685,
                    duration: 3.714,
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
        'fi',
        'pt-BR',
        'tr',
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
        'tr',
        'sk',
        'ko',
    ]

    this.jackpotDropDownConfig = {
        landscapeSize: [
            { width: 149, height: 38 },
            { width: 149, height: 38 },
            { width: 149, height: 38 },
            { width: 149, height: 38 },
        ],
    }

    this.gameLabelsBackgroundConfig = {
        landscape: {
            gradient: {
                x: 0,
                y: 630,
                height: 180,
                alpha: 1,
                gradientStops: [
                    { position: 0.07, color: '#00000000' },
                    { position: 0.53, color: '#000000' },
                    { position: 1, color: '#000000' },
                ],
            },
            gradientPositionY: 447,
            gradientCanvasHeight: 93,
            gradientStops: [
                { position: 0.0, color: '#00000000' },
                { position: 0.6, color: '#000000' },
            ],
        },
        desktop: {
            gradient: {
                x: 0,
                y: 630,
                height: 180,
                alpha: 1,
                gradientStops: [
                    { position: 0.07, color: '#00000000' },
                    { position: 0.53, color: '#000000' },
                    { position: 1, color: '#000000' },
                ],
            },
            gradientPositionY: 447,
            gradientCanvasHeight: 93,
            gradientStops: [
                { position: 0.0, color: '#00000000' },
                { position: 0.6, color: '#000000' },
            ],
        },
    }

    this.hasResponsivePaytableLayout = true

    // These props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod

    this.portraitReelCoordY = 212.5
    this.mobileLandscapeGameNameY = -12
    this.landscapeGameNameY = -12

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 284
        this.portraitGameName = 'gameName_Portrait.png'
        this.mobileLandscapeGameNameY = 0
        this.landscapeGameNameY = 0
        this.portraitGameNameY = 168
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/backgrounds.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/backgrounds.json']
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 168, y: 0 }
        this.backgroundConfig = {
            mainBackgroundAnimationSrc: 'images/externalUI/idle/idleBase.json',
            freespinBackgroundAnimationSrc: 'images/externalUI/idle/idleFS.json',
        }
        this.gambleConfig = {
            height: 600,
            portraitOffsetY: 179,
        }

        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
        this.extraWinConfig = {
            ...this.extraWinConfig,
            offsetConfig: {
                counterOffset: [0, 140],
                portraitOverride: {
                    textOffset: [200, 55],
                    counterOffset: [215, 220],
                },
            },
        }
        this.gameLabelsCurrentWinConfig = {
            currentWinAmountPortraitY: 500,
        }
        this.gameLabelsConfig = {
            desktop: {
                maxCapOffset: { x: 20, y: 0 },
            },
            portrait: {
                maxCapOffset: { x: 290, y: 55 },
            },
            landscape: {
                maxCapOffset: { x: 105, y: -20 },
            },
        }
    }
}

window['egtGlobal'].Config = Config
