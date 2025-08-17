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

    this.landscapeBackground = 'background.png'
    this.doesGameSupportResourcesByResolution = false
    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.freespinViewScale = 1.5

    this.helpParams = {
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['1', '5', '7', '8', '9', '10', '11', '13', '14'],
        useWith: true,
        useFreeSpinsHu: 'one',
        useFS: true,
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        allWinsSentence: 'exceptScatters',
        hasNumFreeSpins: true,
        numFreeSpins: ['7'],
        useToPlay: true,
        fixedScatters: true,
        numScatters: ['3'],
        freeSpinsMultiplier: 3,
        hasScatters: true,
        fixedLines: false,
        numSymbols: 12,
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
    }

    this.numImages = 12
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 10
    this.linesCount = [1, 10, 20, 30, 50]
    this.hasFreespins = true
    this.fixedLinesCount = false
    this.coinAnimationCoef = 20
    this.doesGameSupportResourcesByResolution = true

    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']

    this.linesSelectActiveColor = 0xfbfa2b
    this.linesSelectInactiveColor = 0xb6afaf
    this.linesSelectActiveGlowColor = 0x040017
    this.linesSelectInactiveGlowColor = 0x241d24
    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xdfa92f
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xdfa92f
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xdfa92f

    this.portraitGameNameBackgroundColor = '#05628b'
    this.gambleBackgroundBorderColor = 0xc28602
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#b57513'
    this.jackpotBackgroundBorderColor = '#c28602'

    this.bonusPopUpStrokeColor = 0xc08500

    this.scatterConfig = [
        {
            index: 11,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [false, true, true, true, false],
            freespinVideoIndex: 11,
            freespinSound: 'win11',
            stopSounds: [null, 'stopScatterSound', 'stopScatterSound', 'stopScatterSound', null],
        },
    ]

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 10 },
        { src: ['images/videos/01-0.json'], fps: 10 },
        { src: ['images/videos/02-0.json'], fps: 10 },
        { src: ['images/videos/03-0.json'], fps: 10 },
        { src: ['images/videos/04-0.json'], fps: 10 },
        { src: ['images/videos/05-0.json'], fps: 10 },
        { src: ['images/videos/06-0.json'], fps: 10 },
        { src: ['images/videos/07-0.json'], fps: 10 },
        { src: ['images/videos/08-0.json'], fps: 10 },
        { src: ['images/videos/09-0.json'], fps: 10 },
        { src: ['images/videos/10-0.json'], fps: 10 },
        { src: ['images/videos/11-0.json'], fps: 10 },
    ]

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        { coords: [186, 309, 1252.5, 309], color: 12677314 },
        { coords: [186, 462, 1252.5, 462], color: 14721597 },
        { coords: [186, 163.5, 1252.5, 163.5], color: 11293601 },
        { coords: [186, 606, 1252.5, 606], color: 5030841 },
        { coords: [186, 316.5, 295.5, 316.5, 715.5, 595.5, 1143, 316.5, 1252.5, 316.5], color: 12112346 },
        { coords: [186, 453, 295.5, 453, 715.5, 175.5, 1143, 453, 1252.5, 453], color: 6211039 },
        { coords: [186, 157.5, 483, 157.5, 1152, 598.5, 1252.5, 598.5], color: 13815743 },
        { coords: [186, 613.5, 483, 613.5, 1152, 171, 1252.5, 171], color: 10578527 },
        { coords: [186, 468, 285, 468, 510, 613.5, 921, 613.5, 1143, 468, 1252.5, 468], color: 13990369 },
        { coords: [186, 301.5, 280.5, 301.5, 501, 157.5, 927, 157.5, 1158, 301.5, 1252.5, 301.5], color: 8045718 },
        { coords: [186, 172.5, 280.5, 172.5, 940.5, 613.5, 1252.5, 613.5], color: 13093091 },
        { coords: [186, 598.5, 280.5, 598.5, 945, 157.5, 1252.5, 157.5], color: 9397190 },
        { coords: [186, 447, 271.5, 447, 510, 603, 934.5, 322.5, 1165.5, 474, 1252.5, 474], color: 10977496 },
        { coords: [186, 321, 268.5, 321, 510, 163.5, 933, 444, 1159.5, 295.5, 1252.5, 29], color: 16410253 },
        {
            coords: [186, 150, 264, 150, 499.5, 309, 715.5, 163.5, 931.5, 304.5, 1165.5, 150, 1252.5, 150],
            color: 9795602,
        },
        {
            coords: [186, 621, 264, 621, 499.5, 462, 715.5, 604.5, 931.5, 463.5, 1170, 621, 1252.5, 621],
            color: 14174544,
        },
        { coords: [186, 295.5, 276, 295.5, 499.5, 442.5, 936, 153, 1204.5, 324, 1252.5, 324], color: 10215160 },
        { coords: [186, 474, 270, 474, 499.5, 327, 933, 616.5, 1195.5, 445.5, 1252.5, 445.5], color: 10769592 },
        { coords: [186, 142.5, 267, 142.5, 495, 300, 924, 300, 1164, 142.5, 1252.5, 142.5], color: 12115024 },
        { coords: [186, 625.5, 267, 625.5, 504, 466.5, 924, 466.5, 1168.5, 625.5, 1252.5, 625.5], color: 14597686 },
        { coords: [186, 288, 472.5, 288, 979.5, 631.5, 1252.5, 631.5], color: 4482021 },
        { coords: [186, 478.5, 475.5, 478.5, 990, 138, 1252.5, 138], color: 11978739 },
        { coords: [186, 178.5, 274.5, 178.5, 679.5, 451.5, 940.5, 451.5, 1155, 591, 1252.5, 591], color: 833298 },
        { coords: [186, 591, 279, 591, 694.5, 315, 945, 315, 1156.5, 177, 1252.5, 177], color: 14083031 },
        { coords: [186, 327, 295.5, 327, 484.5, 451.5, 952.5, 451.5, 1158, 585, 1252.5, 585], color: 14722174 },
        { coords: [186, 441, 297, 441, 489, 315, 955.5, 315, 1158, 181.5, 1252.5, 181.5], color: 7832702 },
        { coords: [186, 138, 480, 138, 712.5, 291, 955.5, 130.5, 1252.5, 130.5], color: 10198797 },
        { coords: [186, 631.5, 477, 631.5, 712.5, 475.5, 955.5, 636, 1252.5, 636], color: 13808231 },
        { coords: [186, 486, 525, 486, 715.5, 610.5, 915, 480, 1252.5, 480], color: 9206200 },
        { coords: [186, 282, 528, 282, 715.5, 157.5, 916.5, 288, 1252.5, 288], color: 7451880 },
        { coords: [186, 129, 685.5, 129, 1153.5, 436.5, 1252.5, 436.5], color: 14855875 },
        { coords: [186, 636, 685.5, 636, 1153.5, 328.5, 1252.5, 328.5], color: 4107976 },
        { coords: [186, 490.5, 310.5, 490.5, 504, 619.5, 721.5, 619.5, 1155, 334.5, 1252.5, 334.5], color: 7884466 },
        { coords: [186, 276, 307.5, 276, 499.5, 150, 730.5, 150, 1156.5, 430.5, 1252.5, 430.5], color: 2063508 },
        { coords: [186, 183, 270, 183, 477, 322.5, 759, 322.5, 1153.5, 580.5, 1252.5, 580.5], color: 10077908 },
        { coords: [186, 585, 276, 585, 483, 445.5, 762, 445.5, 1162.5, 187.5, 1252.5, 187.5], color: 13074899 },
        { coords: [186, 435, 270, 435, 528, 606, 1162.5, 192, 1252.5, 192], color: 10004955 },
        { coords: [186, 331.5, 259.5, 331.5, 526.5, 159, 1156.5, 573, 1252.5, 573], color: 7376053 },
        { coords: [186, 181.5, 267, 181.5, 943.5, 613.5, 1132.5, 484.5, 1252.5, 484.5], color: 1215437 },
        { coords: [186, 580.5, 282, 580.5, 937.5, 142.5, 1153.5, 283.5, 1252.5, 283.5], color: 6278910 },
        {
            coords: [186, 274.5, 270, 274.5, 499.5, 448.5, 721.5, 130.5, 936, 606, 1153.5, 268.5, 1252.5, 268.5],
            color: 6781846,
        },
        {
            coords: [186, 456, 271.5, 454.5, 492, 300, 711, 612, 928.5, 156, 1153.5, 457.5, 1252.5, 457.5],
            color: 11947342,
        },
        {
            coords: [186, 142.5, 270, 142.5, 490.5, 313.5, 700.5, 606, 930, 453, 1149, 150, 1252.5, 150],
            color: 12103117,
        },
        {
            coords: [186, 610.5, 273, 610.5, 526.5, 457.5, 706.5, 153, 937.5, 301.5, 1162.5, 615, 1252.5, 615],
            color: 1790629,
        },
        {
            coords: [186, 303, 267, 303, 495, 303, 712.5, 466.5, 934.5, 156, 1159.5, 610.5, 1252.5, 610.5],
            color: 611076,
        },
        {
            coords: [186, 451.5, 273, 451.5, 492, 451.5, 712.5, 306, 934.5, 609, 1153.5, 153, 1252.5, 153],
            color: 7752889,
        },
        { coords: [186, 297, 264, 297, 492, 465, 705, 604.5, 934.5, 150, 1159.5, 315, 1252.5, 315], color: 473205 },
        { coords: [186, 456, 273, 456, 493.5, 300, 709.5, 148.5, 939, 612, 1159.5, 456, 1252.5, 456], color: 2077979 },
        { coords: [186, 453, 271.5, 453, 490.5, 594, 711, 300, 934.5, 609, 1147.5, 153, 1252.5, 153], color: 9704980 },
        {
            coords: [186, 298.5, 273, 298.5, 496.5, 148.5, 711, 457.5, 934.5, 153, 1155, 604.5, 1252.5, 604.5],
            color: 13381240,
        },
    ]

    this.fullLineSounds = [
        { card: 0, name: 'fullLine1' },
        { card: 1, name: 'fullLine1' },
        { card: 2, name: 'fullLine1' },
        { card: 3, name: 'fullLine1' },
        { card: 4, name: 'fullLine2' },
        { card: 5, name: 'fullLine2' },
        { card: 6, name: 'fullLine3' },
        { card: 7, name: 'fullLine3' },
        { card: 8, name: 'fullLine3' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 2, duration: 2.05 },
                { name: 'stopScatterSound', start: 0, duration: 1.3 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win6', start: 0, duration: 3.4 },
                { name: 'win7', start: 4, duration: 4 },
                { name: 'win8', start: 9, duration: 5.1 },
                { name: 'win9', start: 15, duration: 4.5 },
                { name: 'win10', start: 20, duration: 5.4 },
                { name: 'win11', start: 26, duration: 7.4 },
                { name: 'creditAnimationSound', start: 35, duration: 10.0 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'introSound', start: 9, duration: 8.1 },
                { name: 'outroSound', start: 18, duration: 9.2 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingHeight: 65,
        },
    }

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
        'cs',
        'it',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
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
        'cs',
        'de',
        'el',
        'hu',
        'uk',
        'hr',
        'da',
        'sv',
        'ka',
        'pt-BR',
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.LIpositionYLeft = 5
    this.LIpositionYRight = 5
    this.linesConfig = { offsetX: 0, offsetY: 0, portraitOffsetX: -120, portraitOffsetY: 162 }
    this.portraitBackground = 'portraitBackground.png'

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
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 70 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 76 }
        this.mobileLandscapeGameNameY = 5
        this.portraitGameNameY = 207
        this.landscapeGameNameY = 5
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.leadElementOffset = { x: 0, y: 0 }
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
        this.freespinsAnimation = {
            landscape: {
                scale: 1,
                x: 0,
                y: 0,
            },
            portrait: {
                scale: 0.585,
                x: -11,
                y: 189,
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
