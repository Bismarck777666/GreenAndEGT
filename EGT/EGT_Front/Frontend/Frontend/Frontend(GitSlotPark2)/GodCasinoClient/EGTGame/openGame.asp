<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Game Platform</title>
    <meta
      name="viewport"
      content="width=device-width,height=device-height,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,minimal-ui,viewport-fit=cover"
    />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <base href="https://egtfront.jcplay.vip/EGTGame/egt-game/" />
    <link rel="icon" href="favicon.ico" />
    <style>
      html,
      body,
      body.sidebars {
        width: 100%;
        height: 100%;
        margin: 0;
        padding: 0;
      }
    </style>
    <script src="lib/jquery.min.js"></script>
    <script>
      $(function () {
        <%
            Dim req_agentid, req_userid, req_token, req_symbol, req_lang, req_lobbyurl
	        req_agentid			= request("agentid")
	        req_userid			= request("userid")
	        req_token			= request("token")
	        req_symbol      	= request("symbol")
	        req_lang    		= request("lang")
	        req_lobbyurl		= request("lobbyurl")
        %>
        var req_agentid			=  '<%=req_agentid%>';
        var req_userid			=  '<%=req_userid%>';
        var req_token			= '<%=req_token%>';
        var req_symbol	        = '<%=req_symbol%>';
        var req_lang		    = '<%=req_lang%>';
        var req_lobbyurl		= '<%=req_lobbyurl%>';

        const gameIdentificationNumber = {
          "diceofmagic": "894",
          "supremedice": "845",
          "100cats": "847",
          "100dice": "893",
          "100superdice": "534",
          "40burningdice": "536",
          "40superdice": "844",
          "50horses": "879",
          "aztecglory": "511",
          "casinomania": "850",
          "coralisland": "514",
          "diceofra": "856",
          "fastmoney": "501",
          "hotdeco": "411",
          "incagoldii": "865",
          "likeadiamond": "515",
          "magellanplus": "502",
          "morediceandroll": "875",
          "morelikeadiamond": "516",
          "oilcompanyii": "848",
          "retrostyle": "889",
          "rollingdice": "860",
          "royalgardens": "883",
          "summerbliss": "855",
          "thegreategypt": "885",
          "20diamonds": "854",
          "20superdice": "843",
          "2dragons": "882",
          "40megaclover": "547",
          "5hotdice": "886",
          "burningdice": "842",
          "diceandroll": "824",
          "flamingdice": "509",
          "gameofluck": "823",
          "greekfortune": "416",
          "luckyandwild": "868",
          "luckyhot": "849",
          "moreluckyandwild": "869",
          "neondice": "861",
          "super20": "897",
          "thewhitewolf": "863",
          "flaminghot": "805",
          "100burninghot": "548",
          "100superhot": "527",
          "10burningheart": "533",
          "20burninghot": "530",
          "20hotblast": "558",
          "40burninghot": "566",
          "40burninghot5": "529",
          "40luckyking": "546",
          "5burningheart": "532",
          "ageoftroy": "812",
          "amazingamazonia": "808",
          "blueheart": "814",
          "bookofmagic": "826",
          "burninghot": "801",
          "dazzlinghot": "810",
          "dragonreels": "813",
          "flaminghot6": "432",
          "fortunespells": "820",
          "fruitskingdom": "811",
          "graceofcleopatra": "817",
          "majesticforest": "830",
          "olympusglory": "819",
          "riseofra": "806",
          "royalsecrets": "809",
          "shiningcrown": "831",
          "superhot20": "803",
          "superhot40": "804",
          "supremehot": "821",
          "thebigjourney": "513",
          "ultimatehot": "802",
          "versaillesgold": "818",
          "wirchescharm": "815",
          "zodiacwheel": "807",
          "candypalace": "405",
          "cavemenanddinosaurs": "442",
          "diceanddinosaurs": "663",
          "coingobblerchristmasedition": "911",
          "candypalacechristmasedition": "621",
          "coingobbler": "910",
          "stoichkov": "475",
          "aztecdice": "457",
          "kemetstreasures": "452",
          "aztectforest": "443",
          "candydice": "455",
          "fruitytime": "407",
          "20piratebombs": "641",
          "40wenshilion": "635",
          "luckywood": "573",
            "secretsofalchemy": "828",
            "mythicaltreasure": "577",
            "20goldencoins": "592",
            "100goldencoins": "470",
            "great27": "555",
            "100bulkyfruits": "441",
            "40bulkyfruits": "445",
            "40goldencoins": "468",
            "extracrown": "446",
            "7crystals": "480",
        };

        var connectionParams = {
          client: "desktop",
          nsPlayerId: "sl_playerDemo Player - 1471551000579",
          portalCode: "Corporate_All_Portal_FUN",
          gameIdentificationNumber: gameIdentificationNumber[req_symbol],
          tcpHost: "egtapifront.jcplay.vip",
          // tcpHost: "192.168.88.43",
          tcpPort: "28089",
          tcpProtocol: "wss",
          // tcpProtocol: "ws",
          sessionKey: req_agentid + "ÿ" + req_userid + "ÿ" + req_token + "ÿ" + req_symbol,
          lang: req_lang || "en",
          baseUrl: "https://egtfront.jcplay.vip/EGTGame/egt-game/",
          // baseUrl: "http://192.168.88.43:5555/EGTGame/egt-game/",
          defaultBet: { default: 0, overrides: {} },
          promoModes: [],
          chatEnabled: true,
          hasBuyBonus: true,
          lastWinMode: "keepUntilNextWinningRound",
          currencyInfo: { default: {}, overrides: {} },
          autoplayLimit: null,
          betButtonsMode: "bet",
          defaultBetIndex: 2,
          hasDoubleChance: true,
          shouldHideQBets: false,
          socketUrlMapping: {},
          messageMapperType: "",
          shouldShowUTCTime: false,
          winnersListEnabled: true,
          dontVisualizePortal: false,
          shouldEnforceMaxBet: false,
          activePlayersEnabled: true,
          disableSharedBetIndex: false,
          maxAllowedBuyBonusBet: { default: -1, overrides: {} },
          shouldHideHelpSection: false,
          shouldShowGameHistory: false,
          shouldDisableTurbospin: false,
          shouldEnableUltraSpeed: false,
          shouldShowAdditionalWin: false,
          shouldPollRemoteJackpots: true,
          shouldShowChanceOfMaxWin: false,
          shouldNotUseSocketWebWorker: false,
          shouldShowCentsOnMoneyLimit: false,
          shouldHideJackpotWinnerNames: false,
          shouldSendLaunchLobbyMessage: true,
          hasDetailedMobilePlatformType: false,
          shouldEnableExplicitBetSelect: false,
          shouldShowPaytableConfirmation: false,
          shouldHideDisabledAutoplayButton: false,
          parametersWhichDoNotAffectGameplay: {
            shouldShowRtpRange: false,
            shouldShowMaxProbability: false,
            shouldShowGameHistoryInHelp: false,
            shouldHideBonusSpinParagraph: false,
            shouldShowBonusMoneySentence: false,
            isUsingBetsSlideFunctionality: false,
            shouldShowScatterAwardSentence: false,
            shouldShowHelpButtonsPerCurrency: true,
            shouldUseAlternativeVersionInHelp: "r",
            shouldDisableDoubleChancePercentage: false,
            shouldShowAdditionalRecoverySentence: false,
          },
          shouldShowInsufficientBalancePopUp: false,
          doesOperatorSupportReloadFunctionality: false,
          shouldShowPercentageInRTPSentenceInHelp: false,
          shouldSkipLaunchLobbyMessageWhenGameFailed: false,
          doesOperatorAddWinToBalanceDuringBonusSpins: true,
        //   aRecord: "free-pod.games.amusnet.io",
          isSeamlessPerGame: false,
        };
        $.ajax({
          type: "GET",
          crossDomain: "false",
          url: "init.js",
          dataType: "script",
          contentType: "text/plain",
          success: function () {
            initDesktopHtml(connectionParams);
          },
        });
      });
    </script>
  </head>
  <body></body>
</html>
