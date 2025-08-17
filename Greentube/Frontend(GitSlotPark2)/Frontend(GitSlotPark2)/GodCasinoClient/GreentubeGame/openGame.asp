<!DOCTYPE html>
<html lang="en" style="overflow: hidden;">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Game</title>

    <script src="/Content/libraries/jquery.min.js"></script>

    <link rel="stylesheet" href="/Content/assets/wp-content/themes/greentube/style.css" type="text/css" media="all">

    <style>
        .acceptance-overlay {
            position: fixed;
            z-index: 9999;
            top: 0;
            left: 0;
            width: 100% !important;
            height: 100% !important;
            background: rgba(0, 0, 0, 0.8);
            overflow: auto;
            display: grid;
            place-items: center;
        }

        .acceptance-overlay__content {
            background: black;
            padding: 5px;
            text-align: center;
            max-width: 600px;
            width: 100%;
        }

        .overlay__content-inner {
            padding: 10px 5px;
            border: 1px solid #67d811;
        }

        .acceptance-overlay__title {
            text-transform: uppercase;
            color: #67d811;
        }

        .acceptance-overlay__text {
            padding-bottom: 10px;
        }

        .acceptance-overlay__title {
            font-size: 20px;
        }

        @media all and (max-width: 767.98px) {
            .button {
                padding: 5px 8px;
                width: auto;
                margin: 10px 5px 0 5px !important;
                font-size: 15px !important;
            }
            .acceptance-overlay__text {
                font-size: 14px;
            }
        }

        @media all and (min-width: 768px) {
            .overlay__content-inner {
                padding: 65px;
                padding-bottom: 40px;
            }
            .acceptance-overlay__content {
                padding: 10px;
            }
            .acceptance-overlay__text {
                padding: 20px 0 50px 0;
            }
            .button-exit {
                margin-top: 20px !important;
            }
            .acceptance-overlay__title {
                font-size: 40px;
            }
        }
    </style>

    <style>
        body {
            height: 9999px !important;
            overflow: hidden;
            margin: 0;
            padding: 0;
        }
    </style>
</head>

<body>

    <script>
        jQuery(document).ready(function($) {
            $('.acceptance-overlay__button--accept').on('click', function() {
                $('.acceptance-overlay').hide(200);

                if (window.parent) {
                    window.parent.postMessage('acceptClicked', '*');
                }
            });

            $('.acceptance-overlay__button--decline').on('click', function() {
                if (window.parent && window.parent.jQuery && window.parent.jQuery.fancybox) {
                    window.parent.jQuery.fancybox.close();
                }
            });
        });
    </script>

    <script>
        <%
            Dim req_token, req_symbol, req_agentid, req_userid, req_currency,  req_lang
	        req_token			= request("token")
	        req_symbol			= request("symbol")
	        req_agentid     	= request("agentid")
	        req_userid		    = request("userid")
	        req_lang			= request("lang")
	        req_currency	    = request("currency")
	        req_lobbyurl		= request("lobbyurl")
            If Request.ServerVariables("HTTPS") = "on" Then
                req_baseurl = "https://" & Request.ServerVariables("HTTP_HOST")
            Else
                req_baseurl = "http://" & Request.ServerVariables("HTTP_HOST")
            End If
        %>
        var req_token			=  '<%=req_token%>';
        var req_symbol			= '<%=req_symbol%>';
        var req_agentid     	= '<%=req_agentid%>';
        var req_userid		= '<%=req_userid%>';
        var req_lang			= '<%=req_lang%>';
        var req_currency  		= '<%=req_currency%>';
        var req_lobbyurl		= '<%=req_lobbyurl%>';
        var req_baseurl         = '<%=req_baseurl%>';
        


        var roomId = req_symbol;
        var hostName = '192.168.88.35:18089';
        var agentId = req_agentid;
        var userId = req_userid;
        var playerId = agentId + "_"+ userId;
        var token = req_token;
        var currency = req_currency;
        var gameTitle = req_symbol;
        var hostPort = '40035';
        var gameUrl = req_baseurl+'/Content/games/greentube/' + req_symbol + '/';
        console.log(gameUrl);

    </script>

    <script>
        var showFreeSpinsFinishSummaryUrl = "";

        (function(params) {
            window.top.postMessage("TITLE:" + gameTitle, "*");
            params.html5 = '1';
            params.basedir = gameUrl;
            if (params.closeUrl) {
                params.closeurl = params.closeUrl;
            }
            if (params.helpUrl) {
                params.helpurl = params.helpUrl;
            }

            $.getScript(gameUrl + "jsout.js", function(data, textStatus, jqxhr) {
                if (SLOT) {
                    SLOT.start({
                            container: {
                                container: 'game',
                                cheat_container: 'cheat',
                                audio_container: 'audio',
                                fullscreen: 'test',
                            },
                        },
                        params);
                } else {
                    console.error("Game JS library failed.");
                }
            });

        })({
            "hostname": hostName,
            "port": hostPort,
            "roomid": roomId,
            "playerid": playerId,
            "password": token,
            "skin": "english,notopbuttons",
            "showrealitycheckbeforeleaving": "0",
            "crypto": "1",
            "debug": "0",
            "hasreplay": "0",
            "html5": "1",
            "isspainversion": "0",
            "nolobby": "1",
            "realitycheckintervalminutes": "0",
            "realitycheckintervalrounds": "0",
            "showsessiontime": "0",
            "showsessionsummary": "0",
            "ukgc.realitycheck.enabled": "0",
            "button.exit.show": "0",
            "button.topup.show": "1",
            "button.deposit.show": "0",
            "button.fullscreen.show": "0",
            "gamename": gameTitle,
            "autopayin": "1",
            "h265video": "1",
            "dummydb.json": '{"currencyIso":"USD","chapterduration":"daily","sessionStart":{"DEFAULTBET":"100"}}',
        });
    </script>

    <iframe src="/Content/nrgs-assets/gi_silence.mp3" allow="autoplay" id="silenceAudio" style="display:none"></iframe>
    <audio id="audio" preload="auto"></audio>
    <div id="game" allowfullscreen="true" webkitallowfullscreen="true" mozallowfullscreen="true" oallowfullscreen="true" msallowfullscreen="true" frameborder="0" scrolling="no" marginheight="0" marginwidth="0"></div>
</body>
</html>

