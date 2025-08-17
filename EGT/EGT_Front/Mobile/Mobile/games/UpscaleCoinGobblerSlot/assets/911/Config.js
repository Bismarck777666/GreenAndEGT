function Config() {
    this.numImages = 9
    this.numReels = 6
    this.numReelCards = 6
    this.wildIndex = 7
    this.linesCount = [1, 1, 1, 1, 1]
    this.fixedLinesCount = true
    this.winVisualizationType = 'videoPads'
    this.hasFreespins = true
    this.hasBackgroundMusic = true
    this.coinAnimationCoef = -1

    this.reelWidth = 132
    this.reelHeight = 792
    this.reelCoordX = 420
    this.reelCoordY = 76
    this.reelSpacing = 2.5
    this.reelFramesCoordY = -122.5

    this.hasDoubleChance = false

    this.externalUIComponentsToHideDuringFSAnimation = {
        landscape: {
            jpBoxes: false,
            infoline: false,
            buttons: false,
            playerInfo: false,
        },
        portrait: {
            jpBoxes: true,
            infoline: false,
            buttons: false,
            playerInfo: false,
        },
    }

    this.landscapeReelsBackgroundPosition = { x: 419, y: 76 }
    this.portraitReelsBackgroundPosition = { x: 4, y: 192 }
    this.reelBackgroundLandscapeTexture = 'reelsBackground_Landscape.png'

    this.landscapeReelBorderPosition = { x: 366, y: 4 }
    this.portraitReelBorderPosition = { x: 0, y: 111 }
    this.reelBorderPortraitTexture = 'reelBorderPortrait.png'

    this.portraitReelCoordX = 4
    this.portraitReelCoordY = 192
    this.portraitReelSpacing = 2
    this.portraitReelWidth = 132
    this.portraitReelHeight = 792

    this.portraitReelsScaleFactor = 1
    this.landscapeReelsScaleFactor = 0.75

    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'
    this.portraitBackground = 'backgroundPortrait.png'
    this.portraitBackgroundY = 0

    this.bonusSpinsInfoConfig = {
        popUpOffsetX: -100,
        popUpOffsetY: -100,
    }

    this.particleConfig = {
        blue: { src: 'images/blueParticles.json', fps: 30, loop: true },
        purple: { src: 'images/purpleParticles.json', fps: 30, loop: true },
    }

    this.landscapeGameNameY = 4.5
    this.portraitGameNameY = 132
    this.mobileLandscapeGameNameScale = 1

    this.hasBulbs = false

    this.gameNumberLabelConfig = {
        landscapeConfig: {
            align: 'left',
            coordX: 15,
            coordY: 785,
        },
        portraitConfig: {
            align: 'left',
            coordX: 20.5,
            coordY: 1410,
        },
    }

    this.linesConfig = { offsetX: 9, offsetY: 0, portraitOffsetX: -135, portraitOffsetY: 153 }

    this.chanceOfMaxWinProbability = '1:12439539750'

    this.helpParams = {}

    this.reelRotationSpeed = 40
    this.lastReelTopRotationSpeed = 40
    this.lastReelStopBouncePercent = 10

    this.prizeCoinsParticlesMinimumSize = 0.1
    this.prizeCoinsParticlesMaximumSize = 0.3

    this.reelSpines = [
        { src: 'spines/00.json', name: '0', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/01.json', name: '1', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/02.json', name: '2', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/03.json', name: '3', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/04.json', name: '4', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/05.json', name: '5', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        { src: 'spines/06.json', name: '6', skin: 'default', respinOnly: false, winAnimation: 'animation' },
        {
            src: 'spines/07.json',
            name: '7',
            skin: 'default',
            respinOnly: false,
            winAnimation: 'win1x1',
            stopAnimation: 'start1x1',
            idleAnimation: 'collect1x1',
        },
        {
            src: 'spines/08.json',
            name: '8',
            skin: 'default',
            respinOnly: false,
            winAnimation: 'win',
            stopAnimation: 'stop',
            idleAnimation: 'Idle',
            shouldCoverNeighboringCards: true,
        },
    ]

    this.spinePad = {
        src: 'spines/video_pad.json',
        name: 'spinePad',
        skin: 'default',
        winAnimation: 'animation',
    }

    this.reelExplosion = {
        src: 'images/reelEffects/boom.json',
        name: 'boom',
    }

    this.reelEffects = {
        src: 'images/reelEffects/ReelEffects.json',
        name: 'reelEffects',
    }

    this.reelEffectsCoords = {
        landscape: {
            x: 395,
            y: 420,
        },
        portrait: {
            x: 401,
            y: 523,
        },
    }

    this.spinButtonConfig = {
        desktopSpinButtonX: 239,
        desktopSpinButtonY: 98,
        spinButtonPortrait: {
            y: 1200,
        },
        portraitPosition: [356, 1119],
    }

    this.speedButtonConfig = {
        desktopCoords: {
            x: 52.5,
            y: 88.5,
        },
        landscapeCoords: {
            x: 49.5,
            y: 100.5,
        },
        portraitCoords: {
            x: null,
            y: -91.5,
        },
    }

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xffcc00
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xffcc00
    this.toolTipDateTextColor = 0xffffff
    this.toolTipNumberOfWinnersTextColor = 0xffcc00
    this.toolTipDateSeparator = '/'

    this.gambleBackgroundBorderColor = 0xffcc00
    this.jackpotBackgroundColorStart = '#231300'
    this.jackpotBackgroundColorEnd = '#aa2d53'
    this.jackpotBackgroundBorderColor = '#ffcc00'
    this.portraitGameNameBackgroundColor = '#4a075d'

    this.jackpotConfig = {
        portrait: {
            podiumGradientBottom: {
                y: 6,
                height: 400,
            },
        },
    }

    this.reelVideos = []

    this.reelImages = ['reelImages.json']

    this.fullLineSounds = [
        { card: 0, name: 'fullLineLow' },
        { card: 1, name: 'fullLineLow' },
        { card: 2, name: 'fullLineLow' },
        { card: 3, name: 'fullLineLow' },
        { card: 4, name: 'fullLineHigh' },
        { card: 5, name: 'fullLineHigh' },
        { card: 6, name: 'fullLineHigh' },
        { card: 7, name: 'fullLineHigh' },
    ]

    this.scatterConfig = [
        {
            index: 8,
            minCount: 1,
            freespinMinCount: 4,
            anticipationTime: 2,
            anticipationSoundName: 'anticipation',
            validReels: [true, true, true, true, true, true],
            stopSounds: ['scatterHit1', 'scatterHit2', 'scatterHit3', 'scatterHit4', 'scatterHit5', 'scatterHit6'],
            freespinSound: 'win7',
            freespinSoundInFs: null,
        },
    ]

    this.betButtonsConfig = {
        buttonsPosition: {
            desktop: { x: 400, y: 720 },
            landscape: { x: 378, y: 711 },
            portrait: { x: 0, y: 1029 },
        },
    }

    this.mainButtonsConfig = {
        landscapeRedGambleButton: {
            textureName: 'btn_gamble_red_L.png',
            desktop: {
                x: 1185,
                y: 228.75,
            },
            landscape: {
                width: 96,
                height: 112.5,
                leftHandMode: {
                    x: 85.5,
                    y: 165,
                },
                rightHandMode: {
                    x: 1257,
                    y: 174,
                },
            },
        },
        landscapeBlackGambleButton: {
            textureName: 'btn_gamble_black_L.png',
            desktop: {
                x: 1185,
                y: 434.25,
            },
            landscape: {
                width: 96,
                height: 112.5,
                leftHandMode: {
                    x: 85.5,
                    y: 451.5,
                },
                rightHandMode: {
                    x: 1257,
                    y: 448.5,
                },
            },
        },
        portraitRedGambleButton: {
            textureName: 'btn_gamble_red_P.png',
            x: 486,
            y: 1146,
            width: 126,
            height: 108,
        },
        portraitBlackGambleButton: {
            textureName: 'btn_gamble_black_P.png',
            x: 199.5,
            y: 1146,
            width: 126,
            height: 108,
        },
        collectButton: {
            width: 172.5,
            height: 172.5,
            desktop: {
                x: 1221,
                y: 374.25,
            },
            landscape: {
                leftHandMode: {
                    x: 139.5,
                    y: 371.25,
                },
                rightHandMode: {
                    x: 1305,
                    y: 369,
                },
            },
            portrait: {
                x: 405.75,
                y: 1200,
            },
        },
        stopAutoplayButton: {
            width: 172.5,
            height: 172.5,
            desktop: {
                x: 1221,
                y: 374.25,
            },
            landscape: {
                leftHandMode: {
                    x: 139.5,
                    y: 371.25,
                },
                rightHandMode: {
                    x: 1305,
                    y: 369,
                },
            },
            portrait: {
                x: 405.75,
                y: 1200,
            },
        },
        homeButton: {
            portrait: {
                x: 16.5,
                width: 105,
                height: 66,
            },
        },
        backgroundMusicButton: {
            portrait: {
                x: 571.5,
                y: 1309.5,
                width: 66,
                height: 66,
            },
        },
        soundButton: {
            portrait: {
                x: 649.5,
                width: 66,
                height: 66,
            },
        },
        menuButton: {
            portrait: {
                x: 727.5,
                y: 1309.5,
            },
        },
        toggleCreditsButton: {
            portrait: {
                x: 237,
                y: 1360.5,
                width: 337.5,
                height: 90,
            },
        },
    }

    this.gameLabelsBackgroundConfig = {
        landscape: {
            gradient: {
                y: 680,
                height: 115.5,
                gradientStops: [
                    { position: 0.0, color: '#00000000' },
                    { position: 0.9, color: '#000000' },
                ],
            },
        },
        desktop: {
            gradient: {
                y: 680,
                height: 115.5,
                gradientStops: [
                    { position: 0.07, color: '#00000000' },
                    { position: 0.73, color: '#000000' },
                    { position: 1, color: '#000000' },
                ],
            },
        },
        portrait: {
            gradient: {
                y: 921,
                height: 261,
            },
            bottomBackground: {
                y: 1290,
                height: 0,
            },
        },
    }

    this.gameLabelsCurrentWinConfig = {
        currentWinAmountConfigSize: {
            desktop: 108,
            landscape: 108,
            portrait: 115,
        },
        winAmountShadowOffset: {
            y: {
                desktop: 10,
                landscape: -5,
                portrait: 0,
            },
        },
        currentWinAmountOffset: {
            landscape: {
                x: 0,
                y: 395,
            },
            portrait: {
                x: 0,
                y: 610,
            },
        },
        initialCurrentWinAmountShadowScale: {
            desktop: { x: 0.4, y: 0.4 },
            landscape: { x: 0.75, y: 0.72 },
            portrait: { x: 0.75, y: 0.8 },
        },
        currentWinAmountTextScale: {
            desktop: { initialX: 0.7, initialY: 0.7, finalX: 0.8, finalY: 0.8 },
            landscape: { initialX: 0.78, initialY: 0.78, finalX: 0.88, finalY: 0.88 },
            portrait: { initialX: 0.9, initialY: 0.9, finalX: 1, finalY: 1 },
        },
    }

    this.progressionBarConfig = {
        positions: {
            landscape: {
                holders: [715, 410],
                bar: [0, 0],
                wild: [0, 0],
            },
            portrait: {
                holders: [397.5, 715],
                bar: [0, 0],
                wild: [0, 0],
            },
        },
        scale: {
            holders: [0.75, 0.75],
            bar: [1, -1],
            wild: [1, -1],
        },
    }

    this.totalWinCounterTextConfig = {
        fontFamily: 'counter-export',
        moneyFontSize: 50,
        align: 'center',
        bounds: { width: 165, height: 60 },
    }

    this.freespinsConfig = {
        containerScale: 1,
        coinAnimationScale: 2,
        positions: {
            bg: {
                congratsText: { x: -40, y: -320 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 180 },
                respinText: { x: -40, y: -270 },
                totalWinText: { x: -50, y: -300 },
            },
            en: {
                startText: {
                    landscape: [757.5, 710],
                    portrait: [390, 909],
                },
                totalWinAmount: {
                    desktop: { x: 61.5, y: 150 },
                    mobile: { x: 61.5, y: 150 },
                },
                congratsText: { x: -40, y: -390 },
                youWonText: { x: -40, y: -125 },
                freespinsText: { x: -40, y: 200 },
                respinText: { x: -40, y: -390 },
                totalWinText: { x: -50, y: -390 },
            },
            cs: {
                congratsText: { x: -20, y: -310 },
                youWonText: { x: -40, y: -95 },
                freespinsText: { x: -40, y: 145 },
                respinText: { x: -20, y: -310 },
                totalWinText: { x: -50, y: -290 },
            },
            da: {
                congratsText: { x: -30, y: -330 },
                youWonText: { x: -40, y: -95 },
                freespinsText: { x: -40, y: 160 },
                respinText: { x: -30, y: -320 },
                totalWinText: { x: -50, y: -290 },
            },
            de: {
                congratsText: { x: -40, y: -280 },
                youWonText: { x: -40, y: -90 },
                freespinsText: { x: -40, y: 160 },
                respinText: { x: -40, y: -320 },
                totalWinText: { x: -50, y: -300 },
            },
            el: {
                congratsText: { x: -30, y: -310 },
                youWonText: { x: -40, y: -95 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -30, y: -280 },
                totalWinText: { x: -50, y: -300 },
            },
            es: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -90 },
                freespinsText: { x: -40, y: 160 },
                respinText: { x: -40, y: -320 },
                totalWinText: { x: -50, y: -300 },
            },
            fr: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -90 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -40, y: -320 },
                totalWinText: { x: -50, y: -300 },
            },
            hr: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 160 },
                respinText: { x: -30, y: -320 },
                totalWinText: { x: -50, y: -300 },
            },
            hu: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -85 },
                freespinsText: { x: -40, y: 145 },
                respinText: { x: -30, y: -300 },
                totalWinText: { x: -50, y: -300 },
            },
            it: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -90 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -30, y: -300 },
                totalWinText: { x: -50, y: -300 },
            },
            ka: {
                congratsText: { x: -30, y: -295 },
                youWonText: { x: -40, y: -90 },
                freespinsText: { x: -40, y: 155 },
                respinText: { x: -30, y: -300 },
                totalWinText: { x: -50, y: -300 },
            },
            mk: {
                congratsText: { x: -40, y: -320 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -40, y: -260 },
                totalWinText: { x: -50, y: -300 },
            },
            nl: {
                congratsText: { x: -30, y: -310 },
                youWonText: { x: -40, y: -95 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -40, y: -300 },
                totalWinText: { x: -50, y: -300 },
            },
            pt: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 140 },
                respinText: { x: -30, y: -310 },
                totalWinText: { x: -50, y: -300 },
            },
              'pt-BR': {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 140 },
                respinText: { x: -30, y: -310 },
                totalWinText: { x: -50, y: -300 },
            },
            ro: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 140 },
                respinText: { x: -30, y: -310 },
                totalWinText: { x: -50, y: -300 },
            },
            ru: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -30, y: -260 },
                totalWinText: { x: -50, y: -300 },
            },
            sv: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -100 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -30, y: -300 },
                totalWinText: { x: -50, y: -300 },
            },
            uk: {
                congratsText: { x: -30, y: -305 },
                youWonText: { x: -40, y: -95 },
                freespinsText: { x: -40, y: 150 },
                respinText: { x: -30, y: -260 },
                totalWinText: { x: -50, y: -300 },
            },
        },
    }

    this.gameLabelsConfig = {
        totalSessionMoneyFont: { mobileSize: 15.75, desktopSize: 14.25, fontFamily: 'ArialBold12-12Bitmap' },
        desktop: {
            moneyTextOffsetY: 4,
        },
        landscape: {
            totalLabelsPositionY: 789,
            moneyTextOffsetY: 4,
        },
        portrait: {
            balanceMoneyOffset: { x: 0, y: 107 },
            winMoneyPosition: { x: null, y: 904.5 },
            maxCapOffset: { x: -60, y: 94.5 },
            limitReachedTopOffset: { x: 0, y: -3 },
            limitReachedBottomOffset: { x: 0, y: 69 },
            mysteryWinFontSize: 24,
            totalLabelsPositionY: 1381.5,
            totalLabelsLine2OffsetY: 16.5,
            totalSessionWinMoneyMarginFromLabel: 3,
            totalSessionBetMoneyMarginFromLabel: 3,
        },
    }

    this.infoLineConfig = {
        leftHandOffsetX: -990,
        desktop: {
            countOffsetY: -5,
            currentFreespinXPosition: 80,
            freespinTextMargin: 66,
            freespinTextContainerPosition: { x: 1105.5, y: 57 },
            totalFreespinXPosition: 215,
            currentAndTotalTextFontSize: 61,
            linePositionY: 692,
            smallImagesContainerOffsetY: -0.75,
        },
        landscape: {
            countOffsetY: 1,
            currentFreespinXPosition: 80,
            freespinTextMargin: 66,
            freespinTextContainerPosition: { x: 1105.5, y: 57 },
            totalFreespinXPosition: 215,
            currentAndTotalTextFontSize: 63,
            linePositionY: 682.5,
            moneyLabelOffsetY: 1.5,
            smallImagesContainerOffsetY: 4,
        },
        portrait: {
            currentFreespinXPosition: -16.5,
            freespinTextContainerPosition: { x: 660, y: 140 },
            linePositionY: 995.5,
        },
    }

    this.fsCounterTextsLanguageOffsets = {
        bg: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 3, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 7.5, y: 0 },
            },
        },
        cs: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 7.5, y: 0 },
            },
        },
        da: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 7.5, y: 0 },
            },
        },
        de: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 9, y: 0 },
            },
        },
        el: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 9, y: 0 },
            },
        },
        es: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -1.5, y: 0 },
                totalFreespinsOffsets: { x: 9, y: 0 },
            },
        },
        fr: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -1.5, y: 0 },
                totalFreespinsOffsets: { x: 9, y: 0 },
            },
        },
        hr: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -1.5, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        hu: {
            desktop: {
                currentFreespinsOffsets: { x: 0, y: 0 },
                totalFreespinsOffsets: { x: -1.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: 0, y: 0 },
                totalFreespinsOffsets: { x: -1.5, y: 0 },
            },
        },
        mk: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        nl: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        pt: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        ro: {
            desktop: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        ru: {
            desktop: {
                currentFreespinsOffsets: { x: -1, y: 0 },
                totalFreespinsOffsets: { x: 4.5, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 3, y: 0 },
            },
        },
        sv: {
            desktop: {
                currentFreespinsOffsets: { x: -4.5, y: 0 },
                totalFreespinsOffsets: { x: 3, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: -3, y: 0 },
                totalFreespinsOffsets: { x: 6, y: 0 },
            },
        },
        uk: {
            desktop: {
                currentFreespinsOffsets: { x: 3, y: 0 },
                totalFreespinsOffsets: { x: 0, y: 0 },
            },
            mobile: {
                currentFreespinsOffsets: { x: 1.5, y: 0 },
                totalFreespinsOffsets: { x: 3, y: 0 },
            },
        },
    }

    this.smallImagesScale = 0.25

    this.audioEngineType = 1 // @sound/AudioEngineType.TONE_AUDIO_ENGINE
    this.shouldUseStandardWinSoundBehavior = false

    this.gameSounds = [
        {
            src: 'allSounds.mp3',
            id: 'allSounds',
            sounds: [
                {
                    name: 'anticipation1',
                    start: 0,
                    duration: 3.016,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation2',
                    start: 3.066,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'anticipation3',
                    start: 6.116,
                    duration: 3,
                    type: 'ducking-master',
                },
                { name: 'bangupLoop', start: 9.166, duration: 4.8, type: 'common' },
                {
                    name: 'bangupLoopEnd',
                    start: 14.016,
                    duration: 1.25,
                    type: 'common',
                },
                {
                    name: 'bigWin',
                    start: 15.316,
                    duration: 7.385,
                    type: 'ducking-master',
                },
                {
                    name: 'bigWinStart',
                    start: 22.75,
                    duration: 2.292,
                    type: 'ducking-master',
                },
                {
                    name: 'buttonBuyBonus',
                    start: 25.093,
                    duration: 1.498,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusAccept',
                    start: 26.641,
                    duration: 1.2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecline',
                    start: 27.891,
                    duration: 1.2,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusDecrease',
                    start: 29.141,
                    duration: 0.623,
                    type: 'common',
                },
                {
                    name: 'buttonBuyBonusIncrease',
                    start: 29.814,
                    duration: 0.6,
                    type: 'common',
                },
                {
                    name: 'freeSpinsBackgroundSound',
                    start: 30.464,
                    duration: 41.143,
                    type: 'ducking-slave',
                },
                {
                    name: 'freeSpinsSplash',
                    start: 71.657,
                    duration: 5.5,
                    type: 'ducking-master',
                },
                {
                    name: 'freeSpinsStart',
                    start: 77.207,
                    duration: 3,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineHigh',
                    start: 80.257,
                    duration: 2.5,
                    type: 'ducking-master',
                },
                {
                    name: 'fullLineLow',
                    start: 82.807,
                    duration: 2.25,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWin',
                    start: 85.107,
                    duration: 6.857,
                    type: 'ducking-master',
                },
                {
                    name: 'hugeWinStart',
                    start: 92.014,
                    duration: 2.198,
                    type: 'ducking-master',
                },
                {
                    name: 'magAppear',
                    start: 94.262,
                    duration: 1.912,
                    type: 'common',
                },
                { name: 'magBomb1', start: 96.224, duration: 1, type: 'common' },
                { name: 'magBomb2', start: 97.274, duration: 1, type: 'common' },
                { name: 'magBomb3', start: 98.324, duration: 1, type: 'common' },
                {
                    name: 'magDisappear',
                    start: 99.374,
                    duration: 1.739,
                    type: 'common',
                },
                {
                    name: 'magHuggingPiggyBank',
                    start: 101.163,
                    duration: 3.39,
                    type: 'common',
                },
                {
                    name: 'magShake',
                    start: 104.603,
                    duration: 1.938,
                    type: 'common',
                },
                {
                    name: 'magThrowingPig',
                    start: 106.591,
                    duration: 3.015,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWin',
                    start: 109.656,
                    duration: 6.4,
                    type: 'ducking-master',
                },
                {
                    name: 'megaWinStart',
                    start: 116.106,
                    duration: 2.584,
                    type: 'ducking-master',
                },
                {
                    name: 'progressBarMagCoin',
                    start: 118.74,
                    duration: 2.5,
                    type: 'common',
                },
                {
                    name: 'progressBarShow',
                    start: 121.29,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'progressBarStartCoin',
                    start: 123.34,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'progressBarWildCollect1',
                    start: 124.89,
                    duration: 1.75,
                    type: 'common',
                },
                {
                    name: 'progressBarWildCollect2',
                    start: 126.69,
                    duration: 1.75,
                    type: 'common',
                },
                {
                    name: 'progressBarWildCollect3',
                    start: 128.49,
                    duration: 1.75,
                    type: 'common',
                },
                {
                    name: 'progressBarWildCollect4',
                    start: 130.29,
                    duration: 2.25,
                    type: 'common',
                },
                {
                    name: 'respinSplash',
                    start: 132.59,
                    duration: 6,
                    type: 'ducking-master',
                },
                { name: 'scatterHit1', start: 138.64, duration: 2, type: 'common' },
                { name: 'scatterHit2', start: 140.69, duration: 2, type: 'common' },
                { name: 'scatterHit3', start: 142.74, duration: 2, type: 'common' },
                { name: 'scatterHit4', start: 144.79, duration: 2, type: 'common' },
                { name: 'scatterHit5', start: 146.84, duration: 2, type: 'common' },
                { name: 'scatterHit6', start: 148.89, duration: 3, type: 'common' },
                {
                    name: 'spinningReelsSound',
                    start: 151.94,
                    duration: 2.5,
                    type: 'common',
                },
                { name: 'spinSound', start: 154.49, duration: 1, type: 'common' },
                {
                    name: 'stopReelAllSound',
                    start: 155.54,
                    duration: 0.406,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 155.996,
                    duration: 0.375,
                    type: 'common',
                },
                {
                    name: 'totalWin',
                    start: 156.421,
                    duration: 8,
                    type: 'ducking-master',
                },
                {
                    name: 'voxAwesome',
                    start: 164.471,
                    duration: 1.486,
                    type: 'common',
                },
                {
                    name: 'voxBingo',
                    start: 166.007,
                    duration: 1.529,
                    type: 'common',
                },
                {
                    name: 'voxChaChing',
                    start: 167.586,
                    duration: 1.792,
                    type: 'common',
                },
                {
                    name: 'voxDelightfulCoin',
                    start: 169.428,
                    duration: 2.352,
                    type: 'common',
                },
                { name: 'voxHop1', start: 171.83, duration: 0.991, type: 'common' },
                {
                    name: 'voxHop2',
                    start: 172.871,
                    duration: 1.247,
                    type: 'common',
                },
                {
                    name: 'voxHop3',
                    start: 174.168,
                    duration: 1.248,
                    type: 'common',
                },
                {
                    name: 'voxHop4',
                    start: 175.466,
                    duration: 1.249,
                    type: 'common',
                },
                {
                    name: 'voxJustOneMore',
                    start: 176.765,
                    duration: 2.387,
                    type: 'common',
                },
                { name: 'voxLaugh', start: 179.202, duration: 2, type: 'common' },
                {
                    name: 'voxLevelUp',
                    start: 181.252,
                    duration: 1.37,
                    type: 'common',
                },
                {
                    name: 'voxLevelUpAccent',
                    start: 182.672,
                    duration: 1.852,
                    type: 'common',
                },
                {
                    name: 'voxMoreForMe',
                    start: 184.574,
                    duration: 1.693,
                    type: 'common',
                },
                {
                    name: 'voxSweet',
                    start: 186.317,
                    duration: 1.46,
                    type: 'common',
                },
                {
                    name: 'voxSweetAccent',
                    start: 187.826,
                    duration: 1.906,
                    type: 'common',
                },
                { name: 'voxYes', start: 189.782, duration: 1.413, type: 'common' },
                {
                    name: 'wildAppearsOnReels',
                    start: 191.246,
                    duration: 1.847,
                    type: 'common',
                },
                {
                    name: 'wildDisappearsOnReels',
                    start: 193.143,
                    duration: 1.978,
                    type: 'common',
                },
                {
                    name: 'win7',
                    start: 195.17,
                    duration: 5.538,
                    type: 'ducking-master',
                },
                {
                    name: 'win8',
                    start: 200.759,
                    duration: 2.588,
                    type: 'ducking-master',
                },
                {
                    name: 'winEnd',
                    start: 203.397,
                    duration: 3.556,
                    type: 'ducking-master',
                },
                {
                    name: 'winLineEffect',
                    start: 207.002,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'winUpToX1',
                    start: 209.052,
                    duration: 2.182,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX2',
                    start: 211.284,
                    duration: 2.182,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX5',
                    start: 213.516,
                    duration: 1.636,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX10',
                    start: 215.202,
                    duration: 2.4,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX15',
                    start: 217.652,
                    duration: 2.308,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX24',
                    start: 220.01,
                    duration: 2.308,
                    type: 'ducking-master',
                },
                {
                    name: 'winUpToX32',
                    start: 222.368,
                    duration: 2.177,
                    type: 'ducking-master',
                },
            ],
        },
        {
            src: 'mainTheme.mp3',
            id: 'mainTheme',
            sounds: [
                {
                    name: 'mainTheme',
                    start: 0,
                    duration: 48,
                    type: 'ducking-slave',
                },
            ],
        },
    ]

    this.buyBonusConfig = {
        bbUseCommonResources: false,
        shouldUseAnimatedPopup: true,
        declineButtonPlaySound: 'buttonBuyBonusDecline',
        acceptButtonPlaySound: 'buttonBuyBonusAccept',
        increaseButtonPlaySound: 'buttonBuyBonusIncrease',
        decreaseButtonPlaySound: 'buttonBuyBonusDecrease',
        bbButtonPortraitPosX: 619.5,
        bbButtonPortraitPosY: 1135.5,
        bbButtonPosX: 1144.5,
        bbButtonPosY: 561,
        bbButtonLandscapePosX: 1054.5,
        bbButtonLandscapePosY: 556.5,
        bbButtonLeftHandPosX: 228,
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
            headerColors: ['#480008', '#B8122F', '#480008'],
            bodyColors: ['#5E001D', '#AE072D'],
            footerColors: ['#480008', '#B8122F', '#480008'],
            amountInputBackgroundColors: ['#240205'],
            moneyColor: '#FFCF1F',
            labelColor: '#FFFFFF',
        },
        animatedPopUpConfig: {
            betLabelConfig: {
                fontSize: 25,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 150, height: 18 },
                offsetY: 0,
                align: 'center',
                debug: false,
                slot: 'betLabel',
            },
            betCurrencyConfig: {
                fontSize: 25,
                fontWeight: 'bold',
                tint: 0xffd100,
                bounds: { width: 150, height: 18 },
                offsetY: 0,
                align: 'center',
                debug: false,
                slot: 'betCurrency',
            },
            priceMoneyConfig: {
                fontFamily: 'bonusPrizeMoney',
                moneyFontSize: 100,
                align: 'center',
                bounds: { width: 600, height: 60 },
                offsetY: 0,
                debug: false,
                slot: 'bonusPrizeMoney',
                centerAlignOnlyMoney: false,
            },
            betMoneyConfig: {
                fontFamily: 'ArialBold30Bitmap-scb',
                moneyFontSize: 64,
                align: 'center',
                bounds: { width: 200, height: 45 },
                offsetY: 0,
                debug: false,
                slot: 'betMoney',
            },
            buyBonusCounterFont: {
                src: 'shared/buyBonus/bonusPrizeMoney.fnt',
                name: 'buy-counter-export',
            },
            buyBonusButtons: {
                src: 'shared/buyBonus/boutBonusButtons.json',
                name: 'buyBonusButtons',
            },
            buyBonusSpine: {
                src: 'shared/buyBonus/buyBonus.json',
                name: 'buyBonusSpine',
            },
            buyBonusTitle: {
                src: 'shared/buyBonus/buyBonusTitle_',
                name: 'buyBonusTitle',
                textureName: 'buyBonusTitle.png',
                slot: 'buyBonusTitle',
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
                'ka',
                'mk',
                'nl',
                'pt',
                'ro',
                'ru',
                'sv',
                'uk',
                'pt-BR',
            ],
            portraitScale: 1,
            landscapeScale: 1,
        },
        freeBuyBonusConfig: {
            buyBonusButtons: {
                src: 'shared/buyBonus/buttonsFreeSpinsSplash_',
                name: 'freeBuyBonusButtons',
            },
            buyBonusSpine: {
                src: 'shared/buyBonus/buyBonus.json',
                name: 'freeBuyBonusSplash',
            },
            freeBuyBonusCounterFont: {
                src: 'shared/buyBonus/freeBuyBonusCounter.fnt',
                name: 'freeBuyBonusCounter',
                size: 276,
                slot: 'freeBuyBonusCounter',
            },
            buttonsConfig: {
                continue: {
                    regularTextures: {
                        up: 'OkIdle.png',
                        down: 'OkDown.png',
                        over: 'OkHover.png',
                        disabled: 'OkInactive.png',
                        hitArea: 'OkHitArea.png',
                    },
                    slot: 'freeBuyBonus/OkIdle',
                    name: 'continueButton',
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
                'fr',
                'hr',
                'hu',
                'it',
                'ka',
                'mk',
                'nl',
                'pt',
                'ro',
                'ru',
                'sv',
                'uk',
            ],
            freeTextPluralLanguages: ['bg', 'de', 'fr', 'hr', 'ru', 'uk'],
            counterLanguagesPosition: {
                bg: [-225, -37.5],
                cs: [-15, 22.5],
                da: [-180, -67.5],
                de: [-232.5, -37.5],
                el: [-232.5, -37.5],
                en: [-180, -37.5],
                es: [-15, 30],
                fr: [-15, 33],
                hr: [-210, 7.5],
                hu: [-210, 0],
                it: [-15, 33],
                ka: [-210, -37.5],
                mk: [-240, -37.5],
                nl: [-210, -37.5],
                pt: [-15, 30],
                ro: [-15, 22.5],
                ru: [-225, -7.5],
                sv: [-210, -67.5],
                uk: [-225, -37.5],
            },
        },
        buttonLanguages: [
            'bg',
            'cs',
            'da',
            'de',
            'el',
            'en',
            'es',
            'fr',
            'hr',
            'hu',
            'it',
            'ka',
            'mk',
            'nl',
            'pt',
            'ro',
            'ru',
            'sv',
            'uk',
            'pt-BR',
        ],
    }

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
            counterOffset: [0, 270],
            portraitOverride: {
                textOffset: [0, 0],
                counterOffset: [0, 435],
            },
        },
        stagesConfig: {
            big: {
                intro: 'BigIntro',
                idle: 'BigIdle',
                outro: '',
                transition: '',
                skin: 'default',
                threshold: 20,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.5,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'BigIntroPortrait',
                    idle: 'BigIdlePortrait',
                },
            },
            huge: {
                intro: 'HugeIntro',
                idle: 'HugeIdle',
                outro: '',
                transition: 'BigToHuge',
                skin: 'default',
                threshold: 40,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.5,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'HugeIntroPortrait',
                    idle: 'HugeIdlePortrait',
                    transition: 'BigToHugePortrait',
                },
            },
            mega: {
                intro: 'MegaIntro',
                idle: 'MegaIdle',
                outro: '',
                transitions: ['HugeToMega', 'BigToMega'],
                skin: 'default',
                threshold: 80,
                sounds: {
                    introSoundDelay: 0,
                    loopSoundDelay: 0.5,
                    loopSoundFadeInDuration: 0,
                    loopSoundFadeOutDuration: 0,
                },
                portraitOverride: {
                    intro: 'MegaIntroPortrait',
                    idle: 'MegaIdlePortrait',
                    transitions: ['HugeToMegaPortrait', 'BigToMegaPortrait'],
                },
            },
        },
        portraitScale: 1,
        counterTextConfig: {
            fontFamily: 'counter',
            moneyFontSize: 20,
            align: 'center',
            portraitScale: 1,
        },
    }

    this.extraWinParticleConfigs = [
        {
            asset: 'coin',
            sizeRange: [37.5, 97.5],
            quantity: [20, 30, 40],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'tumbling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [0, 420],
            endXMaxDeviation: 150,
            portraitOverride: {
                sizeRange: [90, 120],
                quantity: [40, 60, 80],
                startXRange: [0, 810],
                yRange: [870, 975],
                rotationRange: [0, 0],
                durationRange: [1.5, 2.5],
            },
        },
        {
            asset: 'coin',
            sizeRange: [37.5, 97.5],
            quantity: [20, 30, 40],
            rotationRange: [0, 10],
            durationRange: [1.5, 2.5],
            animationType: 'tumbling',
            loaderName: 'coin',
            videoConfig: { src: 'extraWin/coin.json', fps: 30, loop: true },
            startXRange: [1020, 1440],
            endXMaxDeviation: 150,
            portraitOverride: {
                quantity: [0, 0, 0],
            },
        },
        {
            asset: 'star',
            sizeRange: [52.5, 112.5],
            quantity: [10, 15, 20],
            durationRange: [5, 9],
            rotationDuration: [0.2, 3],
            animationType: 'explosion',
            loaderName: 'star',
            videoConfig: { src: 'extraWin/star.json', fps: 30, loop: true },
            startPositions: [720, 480],
            radius: 1215,
            portraitOverride: {
                startPositions: [390, 480],
            },
        },
        {
            asset: 'star2',
            sizeRange: [52.5, 112.5],
            quantity: [10, 15, 20],
            durationRange: [5, 9],
            rotationDuration: [0.2, 3],
            animationType: 'explosion',
            loaderName: 'star2',
            videoConfig: { src: 'extraWin/star2.json', fps: 30, loop: true },
            startPositions: [720, 480],
            radius: 1215,
            portraitOverride: {
                startPositions: [390, 480],
            },
        },
    ]

    this.customResult = {
        landscapeScaleCorrection: 0.2,
    }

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
        'hr',
        'fr',
        'hu',
        'mk',
        'nl',
        'uk',
        'ka',
        'pt-BR',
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
        'pt-BR',
    ]

    this.hasResponsivePaytableLayout = true

    this.desktopConfig = {
        reelCoordY: 88,
        landscapeReelsBackgroundPosition: { x: 419, y: 88 },
        landscapeReelBorderPosition: { x: 366, y: 16 },
    }

    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigD'
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.externalUIComponentsToHideDuringFSAnimation = {
            portrait: {
                jpBoxes: true,
                infoline: false,
                buttons: false,
                playerInfo: false,
            },
            landscape: {
                jpBoxes: false,
                infoline: false,
                buttons: false,
                playerInfo: false,
            },
        }
    }
}

window.egtGlobal.Config = Config
