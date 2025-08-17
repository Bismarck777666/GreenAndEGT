function Config() {
    this.reelWidth = 198
    this.reelHeight = 600
    this.reelSpacing = 24
    this.externalUIComponentStates = {
        isBonusSystemComponentActive: true,
    }
    this.reelCoordY = 78

    this.portraitReelWidth = 144
    this.portraitReelSpacing = 18

    this.helpParams = {
        rulesIds: ['1', '2', '3', '6', '5'],
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        hasScatters: true,
        fixedLines: true,
        numSymbols: 12,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 12
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 10
    this.linesCount = [1, 10, 20, 30, 40]
    this.fixedLinesCount = true
    this.iOSSelectedElements = ['#PaytableContent .paytableLine']

    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true
    this.landscapeBackground = 'background.png'

    this.coinAnimationCoef = 25

    this.linesSelectActiveColor = 0xffff00
    this.linesSelectInactiveColor = 0xffffff
    this.linesSelectActiveGlowColor = 0xbf0000
    this.linesSelectInactiveGlowColor = 0x303030
    this.bonusPopUpStrokeColor = 0xff9e00

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xff9e00
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xff9e00
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xff9e00

    this.portraitGameNameBackgroundColor = '#9b0400'
    this.gambleBackgroundBorderColor = 0xff9e00
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#004009'
    this.jackpotBackgroundBorderColor = '#ff9e00'

    this.winCellsOffset = { width: -1, height: -1 }

    this.infoLineConfig = { landscape: { linePositionY: 683 } }

    this.scatterConfig = [
        {
            index: 11,
            minCount: 3,
            validReels: [true, true, true, true, true],
            stopSounds: [
                'stopScatterSound1',
                'stopScatterSound2',
                'stopScatterSound3',
                'stopScatterSound4',
                'stopScatterSound5',
            ],
        },
    ]

    this.chanceOfMaxWinProbability = '1:57472'

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 14 },
        { src: ['images/videos/01-0.json'], fps: 14 },
        { src: ['images/videos/02-0.json'], fps: 14 },
        { src: ['images/videos/03-0.json'], fps: 14 },
        { src: ['images/videos/04-0.json'], fps: 14 },
        { src: ['images/videos/05-0.json'], fps: 14 },
        { src: ['images/videos/06-0.json'], fps: 14 },
        { src: ['images/videos/07-0.json'], fps: 14 },
        { src: ['images/videos/08-0.json'], fps: 14 },
        { src: ['images/videos/09-0.json'], fps: 14 },
        {
            top: {
                src: ['images/videos/10top-0.json'],
                fps: 14,
            },
        },
        { src: ['images/videos/11-0.json'], fps: 14 },
    ]

    this.reelImages = ['reelImages.json', 'reelImages-1.json']

    this.linesCoords = [
        {
            coords: [186, 309, 1252.5, 309],
            color: '0xc170c2',
        },
        {
            coords: [186, 462, 1252.5, 462],
            color: '0xe0a23d',
        },
        {
            coords: [186, 163.5, 1252.5, 163.5],
            color: '0xac53a1',
        },
        {
            coords: [186, 606, 1252.5, 606],
            color: '0x4cc3b9',
        },
        {
            coords: [186, 316.5, 295.5, 316.5, 715.5, 595.5, 1143, 316.5, 1252.5, 316.5],
            color: '0xb8d1da',
        },
        {
            coords: [186, 453, 295.5, 453, 715.5, 175.5, 1143, 453, 1252.5, 453],
            color: '0x5ec5df',
        },
        {
            coords: [186, 157.5, 483, 157.5, 1152, 598.5, 1252.5, 598.5],
            color: '0xd2cfbf',
        },
        {
            coords: [186, 613.5, 483, 613.5, 1152, 171, 1252.5, 171],
            color: '0xa16a5f',
        },
        {
            coords: [186, 468, 285, 468, 510, 613.5, 921, 613.5, 1143, 468, 1252.5, 468],
            color: '0xd579e1',
        },
        {
            coords: [186, 301.5, 280.5, 301.5, 501, 157.5, 927, 157.5, 1158, 301.5, 1252.5, 301.5],
            color: '0x7ac496',
        },
        {
            coords: [186, 172.5, 280.5, 172.5, 940.5, 613.5, 1252.5, 613.5],
            color: '0xc7c8e3',
        },
        {
            coords: [186, 598.5, 280.5, 598.5, 945, 157.5, 1252.5, 157.5],
            color: '0x8f63c6',
        },
        {
            coords: [186, 447, 271.5, 447, 510, 603, 934.5, 322.5, 1165.5, 474, 1252.5, 474],
            color: '0xa780d8',
        },
        {
            coords: [186, 321, 268.5, 321, 510, 163.5, 933, 444, 1159.5, 295.5, 1252.5, 295.5],
            color: '0xfa668d',
        },
        {
            coords: [186, 150, 264, 150, 499.5, 309, 715.5, 163.5, 931.5, 304.5, 1165.5, 150, 1252.5, 150],
            color: '0x957812',
        },
        {
            coords: [186, 621, 264, 621, 499.5, 462, 715.5, 604.5, 931.5, 463.5, 1170, 621, 1252.5, 621],
            color: '0xd84950',
        },
        {
            coords: [186, 295.5, 276, 295.5, 499.5, 442.5, 936, 153, 1204.5, 324, 1252.5, 324],
            color: '0x9bdef8',
        },
        {
            coords: [186, 474, 270, 474, 499.5, 327, 933, 616.5, 1195.5, 445.5, 1252.5, 445.5],
            color: '0xa454b8',
        },
        {
            coords: [186, 142.5, 267, 142.5, 495, 300, 924, 300, 1164, 142.5, 1252.5, 142.5],
            color: '0xb8dc50',
        },
        {
            coords: [186, 625.5, 267, 625.5, 504, 466.5, 924, 466.5, 1168.5, 625.5, 1252.5, 625.5],
            color: '0xdebe36',
        },
        {
            coords: [186, 288, 472.5, 288, 979.5, 631.5, 1252.5, 631.5],
            color: '0x4463e5',
        },
        {
            coords: [186, 478.5, 475.5, 478.5, 990, 138, 1252.5, 138],
            color: '0xb6c7f3',
        },
        {
            coords: [186, 178.5, 274.5, 178.5, 679.5, 451.5, 940.5, 451.5, 1155, 591, 1252.5, 591],
            color: '0xcb712',
        },
        {
            coords: [186, 591, 279, 591, 694.5, 315, 945, 315, 1156.5, 177, 1252.5, 177],
            color: '0xd6e3d7',
        },
        {
            coords: [186, 327, 295.5, 327, 484.5, 451.5, 952.5, 451.5, 1158, 585, 1252.5, 585],
            color: '0xe0a47e',
        },
        {
            coords: [186, 441, 297, 441, 489, 315, 955.5, 315, 1158, 181.5, 1252.5, 181.5],
            color: '0x77847e',
        },
        {
            coords: [186, 138, 480, 138, 712.5, 291, 955.5, 130.5, 1252.5, 130.5],
            color: '0x9b9f0d',
        },
        {
            coords: [186, 631.5, 477, 631.5, 712.5, 475.5, 955.5, 636, 1252.5, 636],
            color: '0xd2b267',
        },
        {
            coords: [186, 486, 525, 486, 715.5, 610.5, 915, 480, 1252.5, 480],
            color: '0x8c79b8',
        },
        {
            coords: [186, 282, 528, 282, 715.5, 157.5, 916.5, 288, 1252.5, 288],
            color: '0x71b4e8',
        },
        {
            coords: [186, 129, 685.5, 129, 1153.5, 436.5, 1252.5, 436.5],
            color: '0xe2aec3',
        },
        {
            coords: [186, 636, 685.5, 636, 1153.5, 328.5, 1252.5, 328.5],
            color: '0x3eaec8',
        },
        {
            coords: [186, 490.5, 310.5, 490.5, 504, 619.5, 721.5, 619.5, 1155, 334.5, 1252.5, 334.5],
            color: '0x784eb2',
        },
        {
            coords: [186, 276, 307.5, 276, 499.5, 150, 730.5, 150, 1156.5, 430.5, 1252.5, 430.5],
            color: '0x1f7c94',
        },
        {
            coords: [186, 183, 270, 183, 477, 322.5, 759, 322.5, 1153.5, 580.5, 1252.5, 580.5],
            color: '0x99c6d4',
        },
        {
            coords: [186, 585, 276, 585, 483, 445.5, 762, 445.5, 1162.5, 187.5, 1252.5, 187.5],
            color: '0xc781d3',
        },
        {
            coords: [186, 435, 270, 435, 528, 606, 1162.5, 192, 1252.5, 192],
            color: '0x98a9db',
        },
        {
            coords: [186, 331.5, 259.5, 331.5, 526.5, 159, 1156.5, 573, 1252.5, 573],
            color: '0x708cb5',
        },
        {
            coords: [186, 181.5, 267, 181.5, 943.5, 613.5, 1132.5, 484.5, 1252.5, 484.5],
            color: '0x128bcd',
        },
        {
            coords: [186, 580.5, 282, 580.5, 937.5, 142.5, 1153.5, 283.5, 1252.5, 283.5],
            color: '0x5fcefe',
        },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine2' },
        { card: 7, name: 'fullLine2' },
        { card: 8, name: 'fullLine3' },
        { card: 9, name: 'fullLine3' },
        { card: 10, name: 'fullLine4' },
        { card: 11, name: 'fullLine3' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'stopScatterSound1', start: 0, duration: 0.731 },
                { name: 'stopScatterSound2', start: 1, duration: 0.818 },
                { name: 'stopScatterSound3', start: 2, duration: 0.804 },
                { name: 'stopScatterSound4', start: 3, duration: 0.812 },
                { name: 'stopScatterSound5', start: 4, duration: 0.789 },
                { name: 'reelAccelerateSound', start: 5, duration: 2.04 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 1.106 },
                { name: 'win1', start: 2, duration: 1.804 },
                { name: 'win2', start: 6, duration: 2.07 },
                { name: 'win3', start: 4, duration: 1.964 },
                { name: 'win4', start: 9, duration: 3.108 },
                { name: 'win5', start: 13, duration: 3.304 },
                { name: 'win6', start: 17, duration: 3.925 },
                { name: 'win7', start: 21, duration: 3.757 },
                { name: 'win8', start: 25, duration: 3.124 },
                { name: 'win9', start: 29, duration: 2.649 },
                { name: 'win10', start: 32, duration: 4.137 },
                { name: 'win11', start: 37, duration: 4.568 },
                { name: 'creditAnimationSound', start: 42, duration: 10.0 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingHeight: 67,
        },
    }

    this.helpLanguages = [
        'en',
        'bg',
        'ro',
        'es',
        'pt',
        'cs',
        'it',
        'ru',
        'de',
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
        'tr',
        'pt-BR',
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
        'de',
        'cs',
        'it',
        'pt',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'tr',
        'pt-BR',
        'sk',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.linesConfig = {
        portraitOffsetY: 162,
    }
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.landscapeGameNameY = -35
    this.mobileLandscapeGameNameY = -35
    this.portraitGameNameY = 105

    this.gambleConfig = {
        portraitOffsetY: 114,
    }

    // should delete the check for externalUI once we got the games ready for demo/prod
    // and apply the values in the if block
    const urlParams = new URLSearchParams(window.location.search)
    const hasExternalUI = urlParams.get('hasExternalUI') === 'true'

    if (hasExternalUI) {
        this.externalUIConfig = 'slotConfigA'
        this.portraitReelCoordY = 288
        this.flipLIOnLeftHandMode = false
        this.LIpositionXLeft = 93
        this.LIpositionYLeft = 325
        this.LIpositionXRight = 1350
        this.LIpositionYRight = 325
        this.portraitBackground = 'background_Portrait.png'
        this.hasSeparateGameNames = true
        this.portraitGameName = 'gameName_Portrait.png'
        this.portraitReelsBackgroundPosition = { x: 9, y: 288 }
        this.portraitReelBorderPosition = { x: 5, y: 285 }
        this.landscapeReelBorderPosition = { x: 164, y: 72 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 82 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 175
        this.landscapeGameNameY = 0
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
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
    }
}

window['egtGlobal'].Config = Config
