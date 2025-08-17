function CommonConfig() {
    this.moneyAnimationTimeConfig = {
        minRange: 0.5,
        maxRange: 250,
        minTime: 1.5,
        maxTime: 15,
        easing: 'M0,0 C0.088,0.32 0.134,0.48 0.215,0.588 0.272,0.664 0.435,0.768 0.533,0.82 0.705,0.906 0.827,0.951 1,1 ',
    }

    this.commonSounds = [
        {
            src: 'mainGameSounds.mp3',
            id: 'mainSounds',
            sounds: [
                { name: 'betSlide', start: 0, duration: 0.065, type: 'common' },
                {
                    name: 'changeDenominationSound',
                    start: 0.115,
                    duration: 0.75,
                    type: 'common',
                },
                { name: 'coinsSound', start: 0.915, duration: 10, type: 'common' },
                {
                    name: 'collectSound',
                    start: 10.965,
                    duration: 1.839,
                    type: 'common',
                },
                {
                    name: 'creditSound',
                    start: 12.854,
                    duration: 0.777,
                    type: 'common',
                },
                {
                    name: 'currencySound',
                    start: 13.68,
                    duration: 1.464,
                    type: 'common',
                },
                {
                    name: 'fastPlayButtonSound_0',
                    start: 15.194,
                    duration: 0.464,
                    type: 'common',
                },
                {
                    name: 'fastPlayButtonSound_1',
                    start: 15.708,
                    duration: 0.5,
                    type: 'common',
                },
                {
                    name: 'fastPlayButtonSound_2',
                    start: 16.258,
                    duration: 0.504,
                    type: 'common',
                },
                {
                    name: 'fullLine1',
                    start: 16.812,
                    duration: 4.839,
                    type: 'common',
                },
                {
                    name: 'fullLine2',
                    start: 21.701,
                    duration: 4.839,
                    type: 'common',
                },
                {
                    name: 'fullLine3',
                    start: 26.59,
                    duration: 4.839,
                    type: 'common',
                },
                {
                    name: 'fullLine4',
                    start: 31.479,
                    duration: 5.839,
                    type: 'common',
                },
                {
                    name: 'gambleCardClickSound',
                    start: 37.368,
                    duration: 0.099,
                    type: 'common',
                },
                {
                    name: 'gambleLostSound',
                    start: 37.517,
                    duration: 0.995,
                    type: 'common',
                },
                {
                    name: 'gambleOpenSound',
                    start: 38.563,
                    duration: 1.964,
                    type: 'common',
                },
                {
                    name: 'gambleWonSound',
                    start: 40.577,
                    duration: 1,
                    type: 'common',
                },
                {
                    name: 'hideDenominationsSound',
                    start: 41.627,
                    duration: 0.991,
                    type: 'common',
                },
                {
                    name: 'lineChangeSound1',
                    start: 42.668,
                    duration: 0.964,
                    type: 'common',
                },
                {
                    name: 'lineChangeSound2',
                    start: 43.682,
                    duration: 0.964,
                    type: 'common',
                },
                {
                    name: 'lineChangeSound3',
                    start: 44.696,
                    duration: 0.964,
                    type: 'common',
                },
                {
                    name: 'lineChangeSound4',
                    start: 45.71,
                    duration: 0.964,
                    type: 'common',
                },
                {
                    name: 'lineChangeSound5',
                    start: 46.724,
                    duration: 0.964,
                    type: 'common',
                },
                {
                    name: 'moneyAnimationEndSound',
                    start: 47.738,
                    duration: 1.714,
                    type: 'common',
                },
                {
                    name: 'paytableSound',
                    start: 49.502,
                    duration: 0.839,
                    type: 'common',
                },
                {
                    name: 'showDenominationsSound',
                    start: 50.391,
                    duration: 0.983,
                    type: 'common',
                },
                {
                    name: 'spinSound',
                    start: 51.423,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'startAutoplaySound',
                    start: 52.223,
                    duration: 0.777,
                    type: 'common',
                },
                {
                    name: 'stopAutoplaySound',
                    start: 53.05,
                    duration: 0.902,
                    type: 'common',
                },
                {
                    name: 'stopReelAllSound',
                    start: 54.001,
                    duration: 0.688,
                    type: 'common',
                },
                {
                    name: 'stopReelSound',
                    start: 54.739,
                    duration: 0.75,
                    type: 'common',
                },
                {
                    name: 'unmuteSound',
                    start: 55.539,
                    duration: 1.777,
                    type: 'common',
                },
            ],
        },
        {
            src: 'mobileMainSounds.mp3',
            id: 'mobileMainSounds',
            sounds: [
                { name: 'selectBetSound1', start: 16.036, duration: 0.75 },
                { name: 'selectBetSound2', start: 17.036, duration: 0.6 },
                { name: 'selectBetSound3', start: 18.036, duration: 0.7 },
                { name: 'selectBetSound4', start: 19.036, duration: 0.55 },
                { name: 'selectBetSound5', start: 20.036, duration: 0.7 },
            ],
        },
    ]

    this.jackpotSounds = [
        {
            src: 'jackpotSounds.mp3',
            id: 'jackpotSounds',
            sounds: [
                { name: 'jackpotBackgroundSound', start: 0.036, duration: 8 },
                { name: 'jackpotCardOpenSound', start: 9.036, duration: 0.29 },
                { name: 'jackpotShowWinnerSound', start: 10.036, duration: 0.79 },
                { name: 'jackpotWinSound1', start: 12.036, duration: 6.85 },
                { name: 'jackpotWinSound2', start: 20.036, duration: 5.96 },
                { name: 'jackpotWinSound3', start: 27.036, duration: 6.85 },
                { name: 'jackpotWinSound4', start: 35.036, duration: 6.05 },
                { name: 'jackpotIntroSound', start: 42.036, duration: 5.15 },
                { name: 'jackpotCardClickSound', start: 48.036, duration: 0.18 },
                { name: 'jackpotCardFigurePulse', start: 49.036, duration: 0.28 },
                { name: 'jackpotCardFigureMove', start: 50.036, duration: 0.6 },
            ],
        },
    ]

    this.redesignedJackpotSounds = [
        {
            src: 'redesignedJackpotSounds.mp3',
            id: 'jackpotSounds',
            sounds: [
                {
                    name: 'bangupLoop',
                    start: 0,
                    duration: 2,
                },
                {
                    name: 'bangupLoopEnd',
                    start: 2.05,
                    duration: 0.75,
                },
                {
                    name: 'jackpotBackgroundSound',
                    start: 2.85,
                    duration: 8.002,
                },
                {
                    name: 'jackpotBellSound',
                    start: 10.902,
                    duration: 3.024,
                },
                {
                    name: 'jackpotCardClickSound',
                    start: 13.976,
                    duration: 1.111,
                },
                {
                    name: 'jackpotCardFigureMove',
                    start: 15.137,
                    duration: 1.248,
                },
                {
                    name: 'jackpotIntroSound',
                    start: 16.434,
                    duration: 7.516,
                },
                {
                    name: 'jackpotShowWinnerSound',
                    start: 24,
                    duration: 0.932,
                },
                {
                    name: 'jackpotWinSound1',
                    start: 24.982,
                    duration: 6.842,
                },
                {
                    name: 'jackpotWinSound2',
                    start: 31.873,
                    duration: 5.962,
                },
                {
                    name: 'jackpotWinSound3',
                    start: 37.885,
                    duration: 6.852,
                },
                {
                    name: 'jackpotWinSound4',
                    start: 44.787,
                    duration: 6.049,
                },
                {
                    name: 'rumble',
                    start: 50.886,
                    duration: 2.75,
                },
            ],
        },
    ]

    this.jackpotScarabSounds = [
        {
            src: 'jackpotScarabSounds.mp3',
            id: 'jackpotScarabSounds',
            sounds: [
                { name: 'jackpotScarabIntroSound', start: 0, duration: 4.475 },
                { name: 'jackpotScarabCrackSound', start: 5, duration: 0.472 },
                { name: 'jackpotScarabPlacingCrystalSound', start: 6, duration: 1.132 },
                { name: 'jackpotScarabStepsSound', start: 8, duration: 0.7 },
                { name: 'jackpotScarabBackgroundSound', start: 9, duration: 9.6 },
                { name: 'jackpotScarabPopUpSound', start: 19, duration: 16.695 },
                { name: 'jackpotScarabLevelComplete0', start: 36, duration: 1.2 },
                { name: 'jackpotScarabLevelComplete1', start: 38, duration: 1.2 },
                { name: 'jackpotScarabLevelComplete2', start: 40, duration: 1.2 },
                { name: 'jackpotScarabLevelComplete3', start: 42, duration: 1.2 },
                { name: 'jackpotScarabLevelComplete4', start: 44, duration: 1.2 },
                { name: 'jackpotScarabCollect', start: 46, duration: 0.879 },
                { name: 'jackpotShowWinnerSound', start: 47, duration: 0.984 },
            ],
        },
    ]

    this.jackpotLinkSounds = [
        {
            src: 'jackpotLinkSounds.mp3',
            id: 'jackpotLinkSounds',
            sounds: [
                {
                    name: 'jackpotLink_3GrandsActivation',
                    start: 0,
                    duration: 2.563,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_anticipation3rdGrand',
                    start: 2.613,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_anticipation20thCoin',
                    start: 7.163,
                    duration: 4.5,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_coinCollect',
                    start: 11.712,
                    duration: 1.658,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_coinFlip',
                    start: 13.421,
                    duration: 1.5,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_coinLanding',
                    start: 14.971,
                    duration: 1.25,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_flyingCoinToPot',
                    start: 16.271,
                    duration: 2,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_flyingCoinToWheel',
                    start: 18.321,
                    duration: 1.986,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_grandLanding',
                    start: 20.357,
                    duration: 1.595,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_grandWin',
                    start: 22.001,
                    duration: 7.111,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_grandWinEnd',
                    start: 29.163,
                    duration: 3.073,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_grandWinStart',
                    start: 32.286,
                    duration: 3.709,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_holdAndSpinBackgroundSound',
                    start: 36.045,
                    duration: 50.087,
                    type: 'ducking-slave',
                },
                {
                    name: 'jackpotLink_jackpotTriggerSplash',
                    start: 86.182,
                    duration: 6.578,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_jackpotTriggerStart',
                    start: 92.811,
                    duration: 2.674,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_majorLanding',
                    start: 95.535,
                    duration: 1.567,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_majorWin',
                    start: 97.151,
                    duration: 7.68,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_majorWinEnd',
                    start: 104.881,
                    duration: 2.912,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_majorWinStart',
                    start: 107.843,
                    duration: 3.253,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_miniLanding',
                    start: 111.146,
                    duration: 1.333,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_minorLanding',
                    start: 112.53,
                    duration: 1.233,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_reelStop',
                    start: 113.813,
                    duration: 0.354,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_risingPotToJackpotLink',
                    start: 114.217,
                    duration: 4.284,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_spinBoostFlyToWheel',
                    start: 118.551,
                    duration: 2.568,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_spinBoostImpact',
                    start: 121.17,
                    duration: 2.401,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_spinBoostLanding',
                    start: 123.621,
                    duration: 1.406,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_spinBoostRespinCounterTransform',
                    start: 125.077,
                    duration: 3.26,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_splashCollectedCoins',
                    start: 128.387,
                    duration: 3.5,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_totalWin',
                    start: 131.937,
                    duration: 5.723,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_totalWinEnd',
                    start: 137.71,
                    duration: 1.913,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_wheelAppear',
                    start: 139.673,
                    duration: 3,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelMultiplierFlyingToCoin',
                    start: 142.723,
                    duration: 1.867,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSelectSector1',
                    start: 144.64,
                    duration: 0.744,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSelectSector2',
                    start: 145.434,
                    duration: 0.732,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSelectSector3',
                    start: 146.216,
                    duration: 0.777,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelShakingScreen',
                    start: 147.043,
                    duration: 3.483,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSpinButton',
                    start: 150.576,
                    duration: 4.588,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSpinningLoop',
                    start: 155.213,
                    duration: 2.016,
                    type: 'common',
                },
                {
                    name: 'jackpotLink_wheelSplashOutro',
                    start: 157.279,
                    duration: 3.25,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_wheelSplashStart',
                    start: 160.579,
                    duration: 4.385,
                    type: 'ducking-master',
                },
                {
                    name: 'jackpotLink_wheelStop',
                    start: 165.015,
                    duration: 14.315,
                    type: 'common',
                },
            ],
        },
    ]

    this.jackpotDropDownConfig = {
        portraitTooltipPositions: [
            { x: 78, y: 92, arrowOffsetX: 0 },
            { x: 312, y: 92, arrowOffsetX: 0 },
            { x: 60, y: 47, arrowOffsetX: 0 },
            { x: 330, y: 47, arrowOffsetX: 0 },
        ],
    }
}

window['egtGlobal'].CommonConfig = CommonConfig
