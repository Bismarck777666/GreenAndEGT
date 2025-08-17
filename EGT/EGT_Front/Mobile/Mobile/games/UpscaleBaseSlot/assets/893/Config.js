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

    this.mobileLandscapeGameNameScale = 0.97

    this.helpParams = {
        hasScatters: true,
        fixedLines: false,
        numSymbols: 12,
        fixedScatters: true,
        numScatters: ['3'],
        numSpecialSymbols: 2,
        specialSymbols: ['Wild', 'Scatter'],
        introIds: ['1', '4', '8'],
        specialSymbolsCase: 'oneIs',
        exceptScatters: true,
        allWinsSentence: 'exceptScatters',
        rulesIds: ['1', '2', '3', '6', '5'],
        freeSpinIds: ['1', '5', '7', '8', '9', '10', '11', '13', '14'],
        useToPlay: true,
        useFreeSpinsHu: 'one',
        useFS: true,
        hasNumFreeSpins: true,
        numFreeSpins: ['10'],
    }

    this.numImages = 12
    this.numReels = 5
    this.numReelCards = 4
    this.wildIndex = 10
    this.linesCount = [1, 20, 30, 50, 100]
    this.fixedLinesCount = false
    this.hasFreespins = true
    this.restoreReels = true
    this.iOSSelectedElements = ['#PaytableContent .textLine.lineContent']
    this.doesGameSupportResourcesByResolution = true

    this.coinAnimationCoef = 20

    this.linesSelectActiveColor = 0x142b4b
    this.linesSelectInactiveColor = 0xc2c2c2
    this.linesSelectActiveGlowColor = 0xd1ebf4
    this.linesSelectInactiveGlowColor = 0x01060f
    this.gameNumberTimeHelpColor = 0xfff600
    this.labelsColor = 0xb2c9e4
    this.paytableExitColor = 0x1e3348
    this.bonusPopUpStrokeColor = 0xb2c9e4

    this.toolTipMainTextColor = 0xffffff
    this.toolTipUsernameTextColor = 0xb2c9e4
    this.toolTipWinAmountTextColor = 0xffffff
    this.toolTipCurrencyTextColor = 0xb2c9e4
    this.toolTipDateTextColor = 0xbfbfbf
    this.toolTipNumberOfWinnersTextColor = 0xb2c9e4
    this.toolTipDateSeparator = '/'

    this.shouldUseMobileResolutionOnDesktop = true
    this.hasSeparateBackgrounds = true

    this.landscapeBackground = 'background.png'

    this.freespinViewScale = 1.125

    this.paytablePageCount = 5
    this.paytableGamblePage = 2

    this.portraitGameNameBackgroundColor = '#67a8e1'
    this.gambleBackgroundBorderColor = 0xbfdeff
    this.jackpotBackgroundColorStart = '#000000'
    this.jackpotBackgroundColorEnd = '#2f79da'
    this.jackpotBackgroundBorderColor = '#bfdeff'

    this.scatterConfig = [
        {
            index: 11,
            minCount: 3,
            freespinMinCount: 3,
            validReels: [false, true, true, true, false],
            freespinVideoIndex: 11,
            freespinSound: 'winScatterFs',
            stopSounds: [
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
                'stopScatterSound',
            ],
        },
    ]

    this.winCellsOffset = { width: -1, height: -1 }

    this.reelVideos = [
        { src: ['images/videos/00-0.json'], fps: 30 },
        { src: ['images/videos/01-0.json'], fps: 30 },
        { src: ['images/videos/02-0.json'], fps: 30 },
        { src: ['images/videos/03-0.json'], fps: 30 },
        { src: ['images/videos/04-0.json'], fps: 30 },
        { src: ['images/videos/05-0.json'], fps: 30 },
        { src: ['images/videos/06-0.json'], fps: 30 },
        { src: ['images/videos/07-0.json'], fps: 30 },
        { src: ['images/videos/08-0.json'], fps: 30 },
        { src: ['images/videos/09-0.json'], fps: 30 },
        { src: ['images/videos/10-0.json', 'images/videos/10-1.json'], fps: 20 },
        { src: ['images/videos/11-0.json'], fps: 30 },
    ]

    this.infoLineConfig = {
        landscape: {
            linePositionY: 683,
        },
        portrait: {
            linePositionY: 658,
        },
    }

    this.reelImages = ['reelImages.json']

    this.linesCoords = [
        {
            coords: [186, 306, 1252.5, 306],
            color: '0xc61310',
        },
        {
            coords: [186, 459, 1252.5, 459],
            color: '0x47b9da',
        },
        {
            coords: [186, 159, 1252.5, 159],
            color: '0x1653bc',
        },
        {
            coords: [186, 610.5, 1252.5, 610.5],
            color: '0x4eb1a1',
        },
        {
            coords: [186, 466.5, 283.5, 466.5, 499.5, 616.5, 936, 616.5, 1158, 466.5, 1252.5, 466.5],
            color: '0xcb9a5f',
        },
        {
            coords: [186, 300, 273, 300, 499.5, 150, 937.5, 150, 1159.5, 300, 1252.5, 300],
            color: '0x43cd91',
        },
        {
            coords: [186, 163.5, 277.5, 163.5, 493.5, 312, 937.5, 312, 1162.5, 163.5, 1252.5, 163.5],
            color: '0x86b9b2',
        },
        {
            coords: [186, 603, 285, 603, 496.5, 453, 945, 453, 1164, 603, 1252.5, 603],
            color: '0xd18e9e',
        },
        {
            coords: [186, 472.5, 283.5, 472.5, 487.5, 616.5, 717, 463.5, 945, 616.5, 1158, 472.5, 1252.5, 472.5],
            color: '0xa6e29a',
        },
        {
            coords: [186, 294, 271.5, 294, 486, 150, 721.5, 301.5, 949.5, 150, 1164, 295.5, 1252.5, 295.5],
            color: '0xc45556',
        },
        {
            coords: [186, 148.5, 262.5, 148.5, 501, 310.5, 721.5, 159, 931.5, 310.5, 1176, 148.5, 1252.5, 148.5],
            color: '0x427ba0',
        },
        {
            coords: [186, 619.5, 271.5, 619.5, 504, 456, 717, 606, 940.5, 456, 1179, 619.5, 1252.5, 619.5],
            color: '0x43a1eb',
        },
        {
            coords: [186, 295.5, 268.5, 295.5, 487.5, 616.5, 720, 307.5, 945, 616.5, 1164, 294, 1252.5, 294],
            color: '0x4dd771',
        },
        {
            coords: [186, 472.5, 280.5, 472.5, 484.5, 151.5, 717, 451.5, 949.5, 150, 1162.5, 472.5, 1252.5, 472.5],
            color: '0x64583a',
        },
        {
            coords: [186, 142.5, 262.5, 142.5, 501, 468, 721.5, 159, 939, 468, 1176, 142.5, 1252.5, 142.5],
            color: '0xc33257',
        },
        {
            coords: [186, 640.5, 268.5, 640.5, 504, 310.5, 714, 619.5, 931.5, 309, 1176, 640.5, 1252.5, 640.5],
            color: '0x24a950',
        },
        {
            coords: [186, 163.5, 493.5, 163.5, 721.5, 307.5, 942, 163.5, 1252.5, 163.5],
            color: '0x5cd3b8',
        },
        {
            coords: [186, 601.5, 504, 601.5, 717, 456, 931.5, 601.5, 1252.5, 601.5],
            color: '0x741a8e',
        },
        {
            coords: [186, 465, 505.5, 465, 717, 612, 933, 465, 1252.5, 465],
            color: '0x971c18',
        },
        {
            coords: [186, 301.5, 504, 301.5, 721.5, 151.5, 925.5, 301.5, 1252.5, 301.5],
            color: '0x7aa7c8',
        },
        {
            coords: [186, 169.5, 280.5, 169.5, 493.5, 600, 721.5, 151.5, 939, 600, 1164, 169.5, 1252.5, 169.5],
            color: '0x7eb59b',
        },
        {
            coords: [186, 595.5, 283.5, 595.5, 489, 163.5, 714, 616.5, 951, 163.5, 1170, 595.5, 1252.5, 595.5],
            color: '0x62d3c6',
        },
        {
            coords: [186, 285, 268.5, 285, 499.5, 451.5, 720, 291, 937.5, 453, 1162.5, 285, 1252.5, 285],
            color: '0xa639a7',
        },
        {
            coords: [186, 480, 280.5, 480, 501, 315, 714, 463.5, 931.5, 307.5, 1158, 480, 1252.5, 480],
            color: '0x66d91',
        },
        {
            coords: [186, 177, 316.5, 177, 703.5, 447, 955.5, 447, 1158, 631.5, 1252.5, 631.5],
            color: '0x733c6b',
        },
        {
            coords: [186, 595.5, 303, 595.5, 694.5, 318, 949.5, 318, 1158, 178.5, 1252.5, 178.5],
            color: '0x6f8a42',
        },
        {
            coords: [186, 318, 279, 318, 471, 600, 960, 600, 1153.5, 318, 1252.5, 318],
            color: '0x821810',
        },
        {
            coords: [186, 451.5, 286.5, 451.5, 468, 163.5, 966, 163.5, 1155, 451.5, 1252.5, 451.5],
            color: '0xb5995b',
        },
        {
            coords: [186, 184.5, 288, 184.5, 492, 462, 712.5, 616.5, 889.5, 367.5, 1164, 184.5, 1252.5, 184.5],
            color: '0x208838',
        },
        {
            coords: [186, 591, 291, 591, 493.5, 303, 720, 150, 901.5, 403.5, 1158, 619.5, 1252.5, 619.5],
            color: '0x6e4bb6',
        },
        {
            coords: [186, 324, 303, 324, 493.5, 601.5, 711, 456, 954, 138, 1158, 444, 1252.5, 444],
            color: '0x3fcb68',
        },
        {
            coords: [186, 444, 310.5, 444, 486, 163.5, 717, 312, 949.5, 630, 1158, 322.5, 1252.5, 322.5],
            color: '0xb90909',
        },
        {
            coords: [186, 190.5, 346.5, 190.5, 717, 451.5, 1099.5, 190.5, 1252.5, 190.5],
            color: '0x449471',
        },
        {
            coords: [186, 582, 330, 582, 723, 303, 1102.5, 582, 1252.5, 582],
            color: '0x4867',
        },
        {
            coords: [186, 487.5, 291, 487.5, 486, 621, 720, 163.5, 951, 634.5, 1158, 328.5, 1252.5, 328.5],
            color: '0x57126c',
        },
        {
            coords: [186, 277.5, 283.5, 277.5, 484.5, 142.5, 712.5, 606, 960, 136.5, 1158, 435, 1252.5, 435],
            color: '0xafb671',
        },
        {
            coords: [186, 330, 340.5, 330, 504, 447, 714, 447, 933, 595.5, 1176, 136.5, 1252.5, 136.5],
            color: '0x93c88a',
        },
        {
            coords: [186, 436.5, 345, 436.5, 505.5, 316.5, 717, 316.5, 945, 163.5, 1185, 664.5, 1252.5, 664.5],
            color: '0x67184d',
        },
        {
            coords: [186, 151.5, 493.5, 151.5, 712.5, 589.5, 925.5, 294, 1126.5, 448.5, 1252.5, 448.5],
            color: '0x535b8e',
        },
        {
            coords: [186, 616.5, 493.5, 616.5, 721.5, 175.5, 925.5, 468, 1126.5, 316.5, 1252.5, 316.5],
            color: '0x30a9ad',
        },
        {
            coords: [186, 294, 510, 294, 712.5, 592.5, 957, 126, 1158, 430.5, 1252.5, 430.5],
            color: '0xbbc451',
        },
        {
            coords: [186, 472.5, 504, 472.5, 717, 172.5, 949.5, 645, 1162.5, 334.5, 1252.5, 334.5],
            color: '0x8554db',
        },
        {
            coords: [186, 168, 504, 168, 721.5, 445.5, 937.5, 294, 1138.5, 595.5, 1252.5, 595.5],
            color: '0xc9ae76',
        },
        {
            coords: [186, 598.5, 511.5, 598.5, 726, 309, 945, 469.5, 1144.5, 196.5, 1252.5, 196.5],
            color: '0x6956ac',
        },
        {
            coords: [186, 337.5, 358.5, 337.5, 510, 442.5, 721.5, 142.5, 957, 310.5, 1138.5, 589.5, 1252.5, 589.5],
            color: '0x66a0be',
        },
        {
            coords: [186, 430.5, 364.5, 430.5, 505.5, 324, 712.5, 585, 967.5, 453, 1146, 202.5, 1252.5, 202.5],
            color: '0xa850c2',
        },
        {
            coords: [186, 196.5, 291, 196.5, 499.5, 622.5, 717, 475.5, 961.5, 637.5, 1164, 340.5, 1252.5, 340.5],
            color: '0x526e7e',
        },
        {
            coords: [186, 574.5, 286.5, 574.5, 492, 142.5, 723, 288, 967.5, 127.5, 1164, 423, 1252.5, 423],
            color: '0x77bae1',
        },
        {
            coords: [186, 285, 436.5, 285, 925.5, 621, 1144.5, 210, 1252.5, 210],
            color: '0xc1d273',
        },
        {
            coords: [186, 478.5, 432, 478.5, 949.5, 132, 1158, 570, 1252.5, 570],
            color: '0x44c3b3',
        },
        {
            coords: [186, 202.5, 309, 202.5, 501, 595.5, 744, 595.5, 1168.5, 277.5, 1252.5, 277.5],
            color: '0xae1c3a',
        },
        {
            coords: [186, 568.5, 306, 568.5, 499.5, 166.5, 721.5, 166.5, 1168.5, 489, 1252.5, 489],
            color: '0xae8e54',
        },
        {
            coords: [186, 496.5, 291, 496.5, 493.5, 631.5, 727.5, 318, 951, 480, 1141.5, 216, 1252.5, 216],
            color: '0x987a6a',
        },
        {
            coords: [186, 267, 291, 267, 486, 138, 721.5, 436.5, 945, 283.5, 1132.5, 568.5, 1252.5, 568.5],
            color: '0x73afae',
        },
        {
            coords: [186, 210, 298.5, 210, 501, 483, 717, 186, 951, 657, 1164, 348, 1252.5, 348],
            color: '0x437a70',
        },
        {
            coords: [186, 561, 301.5, 561, 504, 277.5, 711, 583.5, 961.5, 111, 1164, 415.5, 1252.5, 415.5],
            color: '0x777a27',
        },
        {
            coords: [186, 151.5, 516, 151.5, 1144.5, 577.5, 1252.5, 577.5],
            color: '0xbe3a36',
        },
        {
            coords: [186, 621, 511.5, 621, 1114.5, 211.5, 1252.5, 211.5],
            color: '0x332957',
        },
        {
            coords: [186, 343.5, 364.5, 343.5, 706.5, 580.5, 939, 141, 1152, 280.5, 1252.5, 280.5],
            color: '0x71bb7f',
        },
        {
            coords: [186, 424.5, 370.5, 424.5, 711, 180, 934.5, 634.5, 1156.5, 486, 1252.5, 486],
            color: '0x4c764a',
        },
        {
            coords: [186, 289.5, 496.5, 289.5, 712.5, 441, 955.5, 127.5, 1158, 559.5, 1252.5, 559.5],
            color: '0xc27360',
        },
        {
            coords: [186, 478.5, 484.5, 478.5, 711, 313.5, 931.5, 616.5, 1144.5, 219, 1252.5, 219],
            color: '0x888e42',
        },
        {
            coords: [186, 276, 466.5, 276, 711, 624, 967.5, 457.5, 1141.5, 214.5, 1252.5, 214.5],
            color: '0xa0d3a6',
        },
        {
            coords: [186, 478.5, 474, 478.5, 720, 135, 961.5, 307.5, 1137, 582, 1252.5, 582],
            color: '0x97c6c8',
        },
        {
            coords: [186, 180, 340.5, 180, 939, 637.5, 1252.5, 637.5],
            color: '0x2c89ac',
        },
        {
            coords: [186, 585, 337.5, 585, 916.5, 169.5, 1252.5, 169.5],
            color: '0x81ac92',
        },
        {
            coords: [186, 501, 291, 501, 493.5, 634.5, 724.5, 175.5, 1110, 454.5, 1252.5, 454.5],
            color: '0x206892',
        },
        {
            coords: [186, 259.5, 291, 259.5, 489, 127.5, 724.5, 603, 1116, 307.5, 1252.5, 307.5],
            color: '0xa238a1',
        },
        {
            coords: [186, 507, 288, 507, 493.5, 642, 1102.5, 229.5, 1252.5, 229.5],
            color: '0x33c668',
        },
        {
            coords: [186, 253.5, 291, 253.5, 483, 126, 1134, 567, 1252.5, 567],
            color: '0x55935d',
        },
        {
            coords: [186, 145.5, 499.5, 145.5, 748.5, 463.5, 927, 585, 1110, 325.5, 1252.5, 325.5],
            color: '0x658b85',
        },
        {
            coords: [186, 625.5, 504, 625.5, 748.5, 297, 960, 145.5, 1152, 435, 1252.5, 435],
            color: '0xad99de',
        },
        {
            coords: [186, 189, 334.5, 189, 490.5, 322.5, 706.5, 637.5, 969, 463.5, 1164, 195, 1252.5, 195],
            color: '0x514c83',
        },
        {
            coords: [186, 579, 301.5, 579, 493.5, 442.5, 717, 127.5, 963, 301.5, 1186.5, 646.5, 1252.5, 646.5],
            color: '0x409ba4',
        },
        {
            coords: [186, 213, 295.5, 213, 493.5, 478.5, 711, 322.5, 955.5, 658.5, 1167, 352.5, 1252.5, 352.5],
            color: '0x71215e',
        },
        {
            coords: [186, 552, 298.5, 552, 487.5, 291, 700.5, 451.5, 963, 106.5, 1168.5, 411, 1252.5, 411],
            color: '0x2c8939',
        },
        {
            coords: [186, 211.5, 291, 211.5, 481.5, 468, 703.5, 468, 957, 661.5, 1168.5, 355.5, 1252.5, 355.5],
            color: '0x85bc6c',
        },
        {
            coords: [186, 552, 291, 552, 474, 300, 691.5, 298.5, 975, 114, 1168.5, 405, 1252.5, 405],
            color: '0x9ed6d7',
        },
        {
            coords: [186, 510, 285, 510, 460.5, 624, 714, 624, 892.5, 376.5, 1134, 211.5, 1252.5, 211.5],
            color: '0x92a158',
        },
        {
            coords: [186, 249, 286.5, 249, 451.5, 139.5, 732, 139.5, 945, 427.5, 1180.5, 591, 1252.5, 591],
            color: '0x6caf96',
        },
        {
            coords: [186, 219, 285, 219, 457.5, 447, 717, 622.5, 990, 624, 1188, 339, 1252.5, 339],
            color: '0x468596',
        },
        {
            coords: [186, 547.5, 285, 547.5, 469.5, 297, 720, 130.5, 988.5, 130.5, 1183.5, 420, 1252.5, 420],
            color: '0x91cdc4',
        },
        {
            coords: [186, 138, 292.5, 138, 514.5, 619.5, 744, 166.5, 960, 457.5, 1116, 343.5, 1252.5, 343.5],
            color: '0x5d5629',
        },
        {
            coords: [186, 631.5, 253.5, 631.5, 493.5, 124.5, 726, 598.5, 951, 282, 1143, 414, 1252.5, 414],
            color: '0x2eac92',
        },
        {
            coords: [186, 351, 295.5, 351, 496.5, 648, 741, 156, 963, 453, 1164, 177, 1252.5, 177],
            color: '0x267764',
        },
        {
            coords: [186, 415.5, 300, 415.5, 493.5, 115.5, 726, 585, 949.5, 271.5, 1180.5, 631.5, 1252.5, 631.5],
            color: '0x2cac48',
        },
        {
            coords: [186, 357, 291, 357, 493.5, 651, 748.5, 300, 955.5, 153, 1120.5, 399, 1252.5, 399],
            color: '0x9e5941',
        },
        {
            coords: [186, 409.5, 295.5, 409.5, 483, 118.5, 748.5, 462, 925.5, 577.5, 1078.5, 361.5, 1252.5, 361.5],
            color: '0x15658c',
        },
        {
            coords: [186, 130.5, 280.5, 130.5, 514.5, 630, 732, 328.5, 931.5, 474, 1120.5, 331.5, 1252.5, 331.5],
            color: '0x934b9d',
        },
        {
            coords: [186, 648, 243, 648, 487.5, 120, 727.5, 424.5, 925.5, 288, 1131, 427.5, 1252.5, 427.5],
            color: '0x136ae',
        },
        {
            coords: [186, 361.5, 327, 361.5, 715.5, 627, 916.5, 627, 1146, 225, 1252.5, 225],
            color: '0x783c69',
        },
        {
            coords: [186, 403.5, 304.5, 403.5, 715.5, 121.5, 957, 121.5, 1164, 558, 1252.5, 558],
            color: '0x21631e',
        },
        {
            coords: [186, 267, 291, 267, 492, 423, 960, 118.5, 1174.5, 570, 1252.5, 570],
            color: '0x3a5462',
        },
        {
            coords: [186, 489, 294, 489, 499.5, 337.5, 921, 625.5, 1159.5, 211.5, 1252.5, 211.5],
            color: '0x72b493',
        },
        {
            coords: [186, 124.5, 270, 124.5, 510, 631.5, 709.5, 631.5, 925.5, 328.5, 1110, 457.5, 1252.5, 457.5],
            color: '0x7067ac',
        },
        {
            coords: [186, 652.5, 235.5, 652.5, 483, 117, 717, 117, 946.5, 423, 1114.5, 297, 1252.5, 297],
            color: '0x79be5b',
        },
        {
            coords: [186, 117, 261, 117, 505.5, 633, 940.5, 345, 1099.5, 456, 1252.5, 456],
            color: '0x97c3ae',
        },
        {
            coords: [186, 658.5, 222, 658.5, 477, 117, 933, 424.5, 1105.5, 297, 1252.5, 297],
            color: '0x9cb153',
        },
        {
            coords: [186, 244.5, 265.5, 244.5, 501, 421.5, 717, 117, 952.5, 117, 1207.5, 654, 1252.5, 654],
            color: '0x2dac69',
        },
        {
            coords: [186, 517.5, 259.5, 517.5, 495, 339, 694.5, 627, 924, 627, 1212, 127.5, 1252.5, 127.5],
            color: '0x5b8b98',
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
        { card: 8, name: 'fullLine4' },
        { card: 9, name: 'fullLine4' },
        { card: 10, name: 'fullLine4' },
        { card: 11, name: 'fullLine4' },
    ]

    this.gameSounds = [
        {
            src: 'shortSounds.mp3',
            sounds: [
                { name: 'reelAccelerateSound', start: 1, duration: 2.04 },
                { name: 'stopScatterSound', start: 0, duration: 0.662 },
            ],
        },
        {
            src: 'winSounds.mp3',
            sounds: [
                { name: 'win0', start: 0, duration: 2.935 },
                { name: 'win1', start: 0, duration: 2.935 },
                { name: 'win2', start: 0, duration: 2.935 },
                { name: 'win3', start: 0, duration: 2.935 },
                { name: 'win4', start: 0, duration: 2.935 },
                { name: 'win5', start: 0, duration: 2.935 },
                { name: 'win6', start: 4, duration: 2.405 },
                { name: 'win7', start: 7, duration: 3.2 },
                { name: 'win8', start: 15, duration: 3.72 },
                { name: 'win9', start: 11, duration: 3.085 },
                { name: 'win10', start: 19, duration: 4.885 },
                { name: 'winScatterFs', start: 25, duration: 5.005 },
                { name: 'creditAnimationSound', start: 31, duration: 10 },
            ],
        },
    ]

    this.freespinSounds = [
        {
            src: 'freespinSounds.mp3',
            id: 'freespinSounds',
            sounds: [
                { name: 'pressStartSound', start: 0, duration: 8 },
                { name: 'doorClose', start: 9, duration: 0.603 },
                { name: 'doorHit', start: 10, duration: 1.4 },
                { name: 'outroSound', start: 12, duration: 6.77 },
            ],
        },
    ]

    this.customResultConfig = {
        commonTabConfig: {
            reelSpriteWithPaddingHeight: 64,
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
    ]

    // these props are overwridden in the if block below
    // should be deleted after the new design is ready for demo/prod
    this.linesConfig = {
        portraitOffsetY: 161,
    }
    this.mobileLandscapeGameNameY = 1
    this.portraitBackground = 'portraitBackground.png'
    this.reelBackgroundLandscapeTexture = 'reelsBackground.png'
    this.landscapeReelsBackgroundPosition = { x: 0, y: 0 }
    this.portraitReelsBackgroundPosition = { x: 0, y: 0 }
    this.gambleConfig = { portraitOffsetY: 114.5 }
    this.freespinsAnimation = {
        landscape: {
            scale: 1,
            x: 0,
            y: 0,
        },
        portrait: {
            scale: 0.585,
            x: -11,
            y: 193,
        },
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
        this.portraitReelBorderPosition = { x: 6, y: 285 }
        this.landscapeReelBorderPosition = { x: 171, y: 70 }
        this.landscapeReelsBackgroundPosition = { x: 177, y: 76 }
        this.mobileLandscapeGameNameY = 0
        this.portraitGameNameY = 198
        this.landscapeGameNameY = 0
        this.mainResourcesPath = 'images/externalUI/mainResources.json'
        this.backgroundResourcePaths = ['images/externalUI/background.jpg']
        this.separateBackgroundResourcePaths = ['images/externalUI/background.json']
        this.reelBackgroundLandscapeTexture = 'reelBackground.png'
        this.reelBackgroundPortraitTexture = 'reelBackground_Portrait.png'
        this.leadElementResourcePath = 'images/externalUI/leadElement.json'
        this.linesConfig = { offsetX: 0, offsetY: 5, portraitOffsetX: -120, portraitOffsetY: 233 }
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
                y: 242,
            },
        }
        this.bonusSpinsInfoConfig = {
            infoLinePosition: {
                portrait: { x: 48, y: 874 },
            },
        }
    }

    this.hasResponsivePaytableLayout = true
}

window['egtGlobal'].Config = Config
