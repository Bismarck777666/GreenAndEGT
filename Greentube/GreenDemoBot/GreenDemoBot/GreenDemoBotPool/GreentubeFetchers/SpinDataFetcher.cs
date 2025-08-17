using Akka.Actor;
using Akka.Configuration;
using Akka.Event;
using Akka.Util;
using GreenDemoBot.BitReader;
using GreenDemoBot.CQ9Fetchers;
using GreenDemoBot.Database;
using Microsoft.SqlServer.Server;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using NLog.Config;
using PCGSharp;
using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Packaging;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.WebSockets;
using System.Runtime.InteropServices.WindowsRuntime;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.ServiceModel.Channels;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows;
using System.Xml.XPath;
using static System.Net.WebRequestMethods;

namespace GreenDemoBot
{
    public class SpinDataFetcher : ReceiveActor
    {
        protected int _proxyIndex = -1;
        protected IList<string> _httpProxyList = new List<string>();
        protected IList<string> _socks5ProxyList = new List<string>();
        protected string _proxyUserID = null;
        protected string _proxyPassword = null;
        protected string _gameName = "";
        protected int _lineIndex = 0;
        protected int _setlineIndex = 0;
        protected int _setCount = 0;
        protected int _onlyFree = 0;
        protected int _playMini = 0;
        protected double _minOdd = 0.0;
        protected double _maxOdd = 3000.0;
        protected string _gameUrl = null;
        protected int _maxSpinCount = 0;

        protected ClientWebSocket _ws1 = null;
        protected bool _SocketConnected = false;
        protected DateTime _LastMessageTime = new DateTime(1970, 1, 1);
        //protected readonly ILoggingAdapter _logger = Logging.GetLogger(Context);

        protected ICancelable _heartbeatCancelable = null;
        protected IActorRef _self = null;
        protected bool _nowFreeSpin = false;
        protected List<string> _freeSpinStack = new List<string>();
        protected List<string> _tembleSpinStack = null;
        public SpinDataFetcher(int proxyIndex, Config config)
        {
            _proxyIndex = proxyIndex;
            _httpProxyList = config.GetStringList("httpProxyList");
            _socks5ProxyList = config.GetStringList("socks5ProxyList");
            _proxyUserID = config.GetString("proxyUserID");
            _proxyPassword = config.GetString("proxyPassword");
            _gameName = config.GetString("gameName");
            _maxSpinCount = config.GetInt("maxSpinCount");
            Global.bEmptyDown = config.GetBoolean("emptyDown");

            _playMini = config.GetInt("playmini");
            int minbet = int.Parse(Global.gameNumberList[_gameName].minbet);
            _lineIndex = Global.gameNumberList[_gameName].lines.Count - 1;

            #region TEST
            _setlineIndex = config.GetInt("lineIndex");
            _lineIndex = _setlineIndex;
            #endregion
            _setCount = config.GetInt("count");

            if (Global.selecteLineIndex == 0)
                Global.selecteLineIndex = _lineIndex;

            _gameUrl = config.GetString("gameURL");
            _minOdd = config.GetDouble("minOdd");
            _maxOdd = config.GetDouble("maxOdd");
            _onlyFree = config.GetInt("onlyFree");

            ReceiveAsync<string>(processCommand);
            ReceiveAsync<RestartMessage>(procRestartMessage);
        }

        public static Props Props(int proxyIndex, Config config)
        {
            return Akka.Actor.Props.Create(() => new SpinDataFetcher(proxyIndex, config));
        }

        protected override void PreStart()
        {
        }

        protected override void PostStop()
        {
            if (_heartbeatCancelable != null)
                _heartbeatCancelable.Cancel();

            base.PostStop();
        }

        protected override void PostRestart(Exception reason)
        {
            base.PostRestart(reason);
            _self.Tell(new RestartMessage());
        }

        private async Task processCommand(string command)
        {
            switch (command)
            {
                case "start":
                    await startFetch();
                    break;
                case "terminate":
                    Console.WriteLine(string.Format("Close Session"));
                    _self.Tell(PoisonPill.Instance);
                    break;
                case "sendheartbeat":
                    await sendHeartBeat();
                    break;
            }
        }

        protected async Task procRestartMessage(RestartMessage message)
        {
            try
            {
                if (_ws1 != null && _ws1.State == WebSocketState.Open)
                    await _ws1.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                _ws1 = null;

                Context.System.Scheduler.ScheduleTellOnce(500, Context.Parent, new FetcherStopMessage(_self.Path.Name, true), Self);
            }
            catch (Exception ex)
            {
                Console.WriteLine(ex.ToString());
            }
        }

        private async Task startFetch()
        {
            //await ResourceDownload();
            OriginalFetchSwiss();
            //OriginalFetchSlotLauch();
        }
        private async Task ResourceDownload(string baseUrl)
        {
            //string url = baseUrl.Substring(0, baseUrl.Length - 1);
            //var arr = url.Split('/');
            //string name = arr[arr.Length - 2];
            //downloadDirectory = $"E://donwload/{name}";
            //await ImageDownload(url, name);
            //await SoundDownload(url, name);
            //await VideoDownload(url, name);
        }
        string downloadDirectory = "";
        private async Task VideoDownload(string baseUrl, string s_game)
        {
            string videofile = baseUrl + "/video.json";
            HttpClientHandler httpClientHandler = new HttpClientHandler();
            HttpClient httpClient = new HttpClient(httpClientHandler);

            HttpResponseMessage message = await httpClient.GetAsync(videofile);
            if (message.IsSuccessStatusCode)
            {
                string content = await message.Content.ReadAsStringAsync();
                var data = JsonConvert.DeserializeObject<JObject>(content);
                var images = data["videos"] as JObject;
                if (images != null && images.Count > 0)
                {
                    var imagePaths = images.Properties().Select(p => p.Name).ToList();

                    foreach (var imagePath in imagePaths)
                    {
                        for (int i = 0; i < 2; i++)
                        {
                            string ext = i == 0 ? ".bin" : ".webm";
                            string imageFullPath = imagePath + ext;
                            string fullUrl = baseUrl + imageFullPath;
                            if (imageFullPath.StartsWith("/"))
                            {
                                imageFullPath = imageFullPath.Substring(1);
                            }
                            string localDirectory = Path.Combine(downloadDirectory, imageFullPath);
                            string localDirectoryPath = Path.GetDirectoryName(localDirectory);

                            string extension = Path.GetExtension(imageFullPath);
                            string fileName = Path.GetFileName(imageFullPath);
                            string filePath = Path.Combine(localDirectoryPath, fileName);
                            if (System.IO.File.Exists(filePath))
                            {
                                continue;
                            }
                            HttpResponseMessage imageMessage = await httpClient.GetAsync(fullUrl);
                            if (imageMessage.IsSuccessStatusCode)
                            {
                                byte[] imageBytes = await imageMessage.Content.ReadAsByteArrayAsync();
                                if (!Directory.Exists(localDirectoryPath))
                                {
                                    Directory.CreateDirectory(localDirectoryPath);
                                }
                                System.IO.File.WriteAllBytes(filePath, imageBytes);
                                Console.WriteLine($"Downloaded and saved to {filePath}");
                            }
                            else
                            {
                                Console.WriteLine($"Failed to download image: {fullUrl}, Status Code: {imageMessage.StatusCode}");
                            }
                        }

                    }
                }
                else
                {
                    Console.WriteLine("can not find object.");
                }

            }
            else
            {
                Console.WriteLine($"request error: {message.StatusCode}");
            }
        }
        private async Task ImageDownload(string baseUrl, string s_game)
        {
            string imagesfile = baseUrl + "/images.json";

            HttpClientHandler httpClientHandler = new HttpClientHandler();
            HttpClient httpClient = new HttpClient(httpClientHandler);

            HttpResponseMessage message = await httpClient.GetAsync(imagesfile);
            if (message.IsSuccessStatusCode)
            {
                string content = await message.Content.ReadAsStringAsync();
                var data = JsonConvert.DeserializeObject<JObject>(content);
                var images = data["images"] as JObject;
                if (images != null && images.Count > 0)
                {
                    var imagePaths = images.Properties().Select(p => p.Name).ToList();

                    foreach (var imagePath in imagePaths)
                    {
                        string imageFullPath = imagePath + ".webp";
                        string fullUrl = baseUrl + imageFullPath;
                        if (imageFullPath.StartsWith("/"))
                        {
                            imageFullPath = imageFullPath.Substring(1);
                        }
                        string localDirectory = Path.Combine(downloadDirectory, imageFullPath);
                        string localDirectoryPath = Path.GetDirectoryName(localDirectory);

                        string extension = Path.GetExtension(imageFullPath);
                        string fileName = Path.GetFileName(imageFullPath);
                        string filePath = Path.Combine(localDirectoryPath, fileName);
                        if (System.IO.File.Exists(filePath))
                        {
                            continue;
                        }
                        HttpResponseMessage imageMessage = await httpClient.GetAsync(fullUrl);
                        if (imageMessage.IsSuccessStatusCode)
                        {
                            byte[] imageBytes = await imageMessage.Content.ReadAsByteArrayAsync();
                            if (!Directory.Exists(localDirectoryPath))
                            {
                                Directory.CreateDirectory(localDirectoryPath);
                            }
                            System.IO.File.WriteAllBytes(filePath, imageBytes);
                            Console.WriteLine($"Downloaded and saved to {filePath}");
                        }
                        else
                        {
                            Console.WriteLine($"Failed to download image: {fullUrl}, Status Code: {imageMessage.StatusCode}");
                        }
                    }
                }
                else
                {
                    Console.WriteLine("can not find object.");
                }

            }
            else
            {
                Console.WriteLine($"request error: {message.StatusCode}");
            }
        }
        private async Task SoundDownload(string baseUrl, string s_game)
        {
            string soundfile = baseUrl + "/sound_multiple.json";
            HttpClientHandler httpClientHandler = new HttpClientHandler();
            HttpClient httpClient = new HttpClient(httpClientHandler);

            HttpResponseMessage message = await httpClient.GetAsync(soundfile);
            if (message.IsSuccessStatusCode)
            {
                string content = await message.Content.ReadAsStringAsync();
                var data = JsonConvert.DeserializeObject<JObject>(content);
                var images = data["sounds"] as JObject;
                if (images != null && images.Count > 0)
                {
                    var imagePaths = images.Properties().Select(p => p.Name).ToList();

                    foreach (var imagePath in imagePaths)
                    {
                        string imageFullPath = imagePath + ".mp3";
                        string fullUrl = baseUrl + imageFullPath;
                        if (imageFullPath.StartsWith("/"))
                        {
                            imageFullPath = imageFullPath.Substring(1);
                        }
                        string localDirectory = Path.Combine(downloadDirectory, imageFullPath);
                        string localDirectoryPath = Path.GetDirectoryName(localDirectory);

                        string extension = Path.GetExtension(imageFullPath);
                        string fileName = Path.GetFileName(imageFullPath);
                        string filePath = Path.Combine(localDirectoryPath, fileName);
                        if (System.IO.File.Exists(filePath))
                        {
                            continue;
                        }
                        HttpResponseMessage imageMessage = await httpClient.GetAsync(fullUrl);
                        if (imageMessage.IsSuccessStatusCode)
                        {
                            byte[] imageBytes = await imageMessage.Content.ReadAsByteArrayAsync();
                            if (!Directory.Exists(localDirectoryPath))
                            {
                                Directory.CreateDirectory(localDirectoryPath);
                            }
                            System.IO.File.WriteAllBytes(filePath, imageBytes);
                            Console.WriteLine($"Downloaded and saved to {filePath}");
                        }
                        else
                        {
                            Console.WriteLine($"Failed to download image: {fullUrl}, Status Code: {imageMessage.StatusCode}");
                        }
                    }
                }
                else
                {
                    Console.WriteLine("can not find object.");
                }

            }
            else
            {
                Console.WriteLine($"request error: {message.StatusCode}");
            }
        }


        private async Task OriginalFetchSlotLauch()
        {
            _self = Self;
            try
            {
                var httpClientHandler = new HttpClientHandler();
#if PROXY
                var proxy = new WebProxy
                {
                    Address                 = new Uri(string.Format("http://{0}", _httpProxyList[_proxyIndex])),
                    BypassProxyOnLocal      = false,
                    UseDefaultCredentials   = false,
                    Credentials             = new NetworkCredential(
                    userName: _proxyUserID,
                    password: _proxyPassword)
                };
                httpClientHandler.Proxy = proxy;
#endif

                GameInitData data = Global.gameNumberList[_gameName];
                string gameid = data.gameid;
                string ogsgameid = data.ogsgameid;
                string kind = data.kind;
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Ssl3 | SecurityProtocolType.Tls12 | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls;
                HttpClient httpClient = new HttpClient(httpClientHandler);
                string gameURL = $"https://nrgs-b2b-cstg.greentube.com/Nrgs/B2B/Adapter/OGSGCMIntegration/V1/api/v1/games?gameUrl=https%3A%2F%2Fnrgs-b2b-cstg.greentube.com%2FNrgs%2FB2B%2FAdapter%2FGCMLauncher%2FV1%3Fenvid%3Deur%26stage%3D1&gameid={gameid}&operatorid=241&sessionid=Free%3Anu7blco29i087oqnl5mbbkl0gna&currency=USD&lang=EN&lobbyurl=&mode=demo&device=desktop&ogsgameid={ogsgameid}&envid=eur&stage=1&playmode=demo&loggedin=true&gameName={gameid}";
                //string gameURL = preUrlList[_gameName];
                string sessionKey = "";

                Console.WriteLine($"GameName : {_gameName}");

                HttpResponseMessage message = await httpClient.GetAsync(gameURL);
                if (message.IsSuccessStatusCode)
                {
                    string xmlContent = await message.Content.ReadAsStringAsync();

                    // 1. 먼저 <string> 태그에서 URL만 추출
                    string urlPattern = @"<string>(.*?)<\/string>";
                    var urlMatch = Regex.Match(xmlContent, urlPattern);

                    if (urlMatch.Success)
                    {
                        string fullUrl = urlMatch.Groups[1].Value;

                        // 2. 이제 URL에서 GUID (세션 키) 추출
                        string guidPattern = @"([0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})";
                        var guidMatch = Regex.Match(fullUrl, guidPattern);

                        if (guidMatch.Success)
                        {
                            sessionKey = guidMatch.Value;
                            Console.WriteLine("세션 키: " + sessionKey);
                        }
                        else
                        {
                            Console.WriteLine("세션 키(GUID)를 URL에서 찾을 수 없습니다.");
                        }
                    }
                    else
                    {
                        Console.WriteLine("URL을 XML에서 추출하지 못했습니다.");
                    }
                }
                else
                {
                    Console.WriteLine($"요청 실패: {message.StatusCode}");
                }

                string playerId = "";
                string roomId = "";
                string wsPort = "";
                string baseUrl = "";
                string hostName = "";

                //string strGamePageUrl = string.Format(sessionUrlList[_gameName], sessionKey);

                string strGamePageUrl = $"https://nrgs-b2b-cstg.greentube.com/Nrgs/B2B/Web/OGSTest/V5/Fun/Games/{gameid}/Sessions/{sessionKey}/Show/html5?ClientType=desktop";
                HttpResponseMessage gamePageMessage = await httpClient.GetAsync(strGamePageUrl);
                if (gamePageMessage.IsSuccessStatusCode)
                {
                    string content = await gamePageMessage.Content.ReadAsStringAsync();

                    // "playerid":"숫자" 패턴에서 숫자만 추출
                    string pattern = @"""playerid""\s*:\s*""(\d+)""";
                    Match match = Regex.Match(content, pattern);
                    if (match.Success)
                    {
                        playerId = match.Groups[1].Value;
                        Console.WriteLine("Player ID: " + playerId);
                    }
                    else
                    {
                        Console.WriteLine("playerid를 찾을 수 없습니다.");
                    }


                    string pattern1 = @"""roomid""\s*:\s*""(\d+)""";
                    Match match1 = Regex.Match(content, pattern1);
                    if (match1.Success)
                    {
                        roomId = match1.Groups[1].Value;
                        Console.WriteLine("RoomId ID: " + roomId);
                    }
                    else
                    {
                        Console.WriteLine("roomid를 찾을 수 없습니다.");
                    }

                    string pattern2 = @"""port""\s*:\s*""(\d+)""";
                    Match match2 = Regex.Match(content, pattern2);
                    if (match2.Success)
                    {
                        wsPort = match2.Groups[1].Value;
                        Console.WriteLine("Port : " + wsPort);
                    }
                    else
                    {
                        Console.WriteLine("port를 찾을 수 없습니다.");
                    }

                    string pattern3 = @"""GameUrl""\s*:\s*""(https?://[^""]+)""";
                    Match match3 = Regex.Match(content, pattern3);
                    if (match3.Success)
                    {
                        baseUrl = match3.Groups[1].Value;
                        Console.WriteLine("GameBaseUrl : " + baseUrl);
                        await ResourceDownload(baseUrl);
                    }
                    else
                    {
                        Console.WriteLine("GameBaseUrl를 찾을 수 없습니다.");
                    }
                    string pattern4 = @"""hostname""\s*:\s*""([^""]+)"""; // "hostname" 추출 패턴
                    Match match4 = Regex.Match(content, pattern4);
                    if (match4.Success)
                    {
                        hostName = match4.Groups[1].Value;
                        hostName = hostName.ToLower();
                        Console.WriteLine("Host Name (lowercase): " + hostName);
                    }
                    else
                    {
                        Console.WriteLine("cannot find hostname.");
                    }
                }
                else
                {
                    Console.WriteLine($"요청 실패: {gamePageMessage.StatusCode}");
                }

                string strWebSocket = string.Format("wss://{0}/mux?websocket={1}_", hostName, wsPort);

                using (_ws1 = new ClientWebSocket())
                {
                    _ws1.Options.AddSubProtocol("mux");
                    _ws1.Options.SetRequestHeader("Origin", "https://nrgs-b2b-cstg.greentube.com");
                    _ws1.Options.SetRequestHeader("Sec-WebSocket-Key", "AudDxXCdX3TdTZAMupnArg==");
#if PROXY
                    _ws1.Options.Proxy = new WebProxy(_httpProxyList[_proxyIndex])
                    {
                        Credentials = new NetworkCredential(_proxyUserID, _proxyPassword)
                    };
#endif

                    await _ws1.ConnectAsync(new Uri(strWebSocket), CancellationToken.None);
                    Console.WriteLine("WebSocket Connection Succession!");

                    _SocketConnected = true;
                    await sendInitRequest(sessionKey, playerId, roomId, kind);

                    while (_ws1.State == WebSocketState.Open)
                    {
                        ArraySegment<byte> buffer = new ArraySegment<byte>(new byte[8192]);
                        WebSocketReceiveResult result = null;
                        using (var ms = new MemoryStream())
                        {
                            do
                            {
                                result = await _ws1.ReceiveAsync(buffer, CancellationToken.None);
                                if (result.MessageType == WebSocketMessageType.Close)
                                {
                                    _SocketConnected = false;
                                    Console.WriteLine("closed connection : {0}", result.ToString());
                                    _self.Tell(new RestartMessage());
                                    await _ws1.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                                }
                                else
                                {
                                    ms.Write(buffer.Array, buffer.Offset, result.Count);
                                }
                            }
                            while (!result.EndOfMessage);

                            ms.Seek(0, SeekOrigin.Begin);

                            using (var reader = new StreamReader(ms, Encoding.UTF8))
                            {
                                string strResMessage = reader.ReadToEnd();
                                long sessionClose = await parseMessage(strResMessage);

                                if (sessionClose != 0)
                                {
                                    _SocketConnected = false;
                                    //await _ws1.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                                    await _ws1.CloseOutputAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);

                                    // _logger.Info("closed connection : {0}", result.ToString());
                                    if (sessionClose == 1000)
                                    {
                                        return;
                                    }
                                    _self.Tell(new RestartMessage());
                                }
                            }
                        }
                    }
                    Console.WriteLine("WS Closed");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine(string.Format("Exception has been occured in SpinDataFetcher ex:{0}", ex));
                _self.Tell(new RestartMessage());
            }

        }

        private async Task OriginalFetchSwiss()
        {
            _self = Self;
            try
            {
                var httpClientHandler = new HttpClientHandler();

                HttpClient httpClient = new HttpClient(httpClientHandler);
#if PROXY
                        var proxy = new WebProxy
                        {
                            Address                 = new Uri(string.Format("http://{0}", _httpProxyList[_proxyIndex])),
                            BypassProxyOnLocal      = false,
                            UseDefaultCredentials   = false,
                            Credentials             = new NetworkCredential(
                            userName: _proxyUserID,
                            password: _proxyPassword)
                        };
                        httpClientHandler.Proxy = proxy;
#endif

                GameInitData data = Global.gameNumberList[_gameName];
                string gameid = data.gameid;
                string ogsgameid = data.ogsgameid;
                string kind = data.kind;


                string token = "";

                //1. GET: https://gamelauncher-uu-pop.swiss4win.ch/launcher?game=pop_144_grt&casino=swiss4win.ch&clientplatform=web&clienttype=casino&currency=CHF&language=EN&integration=ucip&real=0&backurl=https://casino.swiss4win.ch&cashierurl=https://casino.swiss4win.ch/deposit&gamehistoryurl=https://casino.swiss4win.ch/transaction-history

                string firstUrl = $"https://gamelauncher-uu-pop.swiss4win.ch/launcher?game={ogsgameid}&casino=swiss4win.ch&clientplatform=web&clienttype=casino&currency=CHF&language=EN&integration=ucip&real=0&backurl=https://casino.swiss4win.ch&cashierurl=https://casino.swiss4win.ch/deposit&gamehistoryurl=https://casino.swiss4win.ch/transaction-history";
                HttpResponseMessage firstMessage = await httpClient.GetAsync(firstUrl);
                if (firstMessage.IsSuccessStatusCode)
                {
                    string xmlContent = await firstMessage.Content.ReadAsStringAsync();
                    token = ExtractTokenFromHtml(xmlContent);
                    Console.WriteLine($"TOKEN : {token}");
                }
                else
                {
                    Console.WriteLine($"요청 실패: {firstMessage.StatusCode}");
                }

                //2. POST https://gamelauncher-uu-pop.swiss4win.ch/greentube/game-presentation-url
                //위에서 받은 token을 준다. 여기서 GameUrl을 얻는다.

                string secondUrl = "https://gamelauncher-uu-pop.swiss4win.ch/greentube/game-presentation-url";
                var requestData = new RequestBody
                {
                    ticket = new Ticket
                    {
                        user = "",
                        casino = "swiss4win.ch",
                        rgsId = "131",
                        tokenUid = token
                    },
                    data = new Data
                    {
                        game = gameid,
                        cashier = "https://gamelauncher-uu-pop.swiss4win.ch/dataCenterId/frpg/static/uu-25.5.0.19/fakepager?page=https%3A%2F%2Fcasino.swiss4win.ch%2Fdeposit",
                        history = "https://gamelauncher-uu-pop.swiss4win.ch/dataCenterId/frpg/static/uu-25.5.0.19/fakepager?page=https%3A%2F%2Fcasino.swiss4win.ch%2Ftransaction-history",
                        backurl = "https://gamelauncher-uu-pop.swiss4win.ch/dataCenterId/frpg/static/uu-25.5.0.19/fakepager?page=https%3A%2F%2Fcasino.swiss4win.ch",
                        callbackPage = "https://gamelauncher-uu-pop.swiss4win.ch/dataCenterId/frpg/static/uu-25.5.0.19/fakepage",
                        clientType = "casino",
                        clientPlatform = "web",
                        language = "en",
                        real = "0",
                        imsGameCode = ogsgameid,
                        popCpLobbyOpen = ""
                    }
                };
                string strGamePageUrl = "";
                string sessionKey = "";

                string jsonData = JsonConvert.SerializeObject(requestData);
                var secondContent = new StringContent(jsonData, Encoding.UTF8, "application/json");
                HttpResponseMessage response = await httpClient.PostAsync(secondUrl, secondContent);
                if (response.IsSuccessStatusCode)
                {
                    string responseBody = await response.Content.ReadAsStringAsync();
                    var jData = JObject.Parse(responseBody);
                    strGamePageUrl = jData["GamePresentationURL"]?.ToString();
                    string guidPattern = @"([0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})";
                    var guidMatch = Regex.Match(strGamePageUrl, guidPattern);

                    if (guidMatch.Success)
                    {
                        sessionKey = guidMatch.Value;
                        Console.WriteLine("sessionKey: " + sessionKey);
                    }
                    else
                    {
                        Console.WriteLine("can't find sessionkey.");
                    }

                    Console.WriteLine("Response: " + strGamePageUrl);
                }
                else
                {
                    Console.WriteLine($"request error: {response.StatusCode}");
                }

                string playerId = "";
                string roomId = "";
                string wsPort = "";
                string baseUrl = "";
                string hostName = "";

                //string strGamePageUrl = $"https://nrgs-b2b-cstg.greentube.com/Nrgs/B2B/Web/OGSTest/V5/Fun/Games/{gameid}/Sessions/{sessionKey}/Show/html5?ClientType=desktop";
                HttpResponseMessage gamePageMessage = await httpClient.GetAsync(strGamePageUrl);
                if (gamePageMessage.IsSuccessStatusCode)
                {
                    string content = await gamePageMessage.Content.ReadAsStringAsync();

                    // "playerid":"숫자" 패턴에서 숫자만 추출
                    string pattern = @"""playerid""\s*:\s*""(\d+)""";
                    Match match = Regex.Match(content, pattern);
                    if (match.Success)
                    {
                        playerId = match.Groups[1].Value;
                        Console.WriteLine("Player ID: " + playerId);
                    }
                    else
                    {
                        Console.WriteLine("cannot fint playerid.");
                    }


                    string pattern1 = @"""roomid""\s*:\s*""(\d+)""";
                    Match match1 = Regex.Match(content, pattern1);
                    if (match1.Success)
                    {
                        roomId = match1.Groups[1].Value;
                        Console.WriteLine("RoomId ID: " + roomId);
                    }
                    else
                    {
                        Console.WriteLine("can not find roomid.");
                    }

                    string pattern2 = @"""port""\s*:\s*""(\d+)""";
                    Match match2 = Regex.Match(content, pattern2);
                    if (match2.Success)
                    {
                        wsPort = match2.Groups[1].Value;
                        Console.WriteLine("Port : " + wsPort);
                    }
                    else
                    {
                        Console.WriteLine("can not find port.");
                    }
                    string pattern3 = @"""GameUrl""\s*:\s*""(https?://[^""]+)""";
                    Match match3 = Regex.Match(content, pattern3);
                    if (match3.Success)
                    {
                        baseUrl = match3.Groups[1].Value;
                        Console.WriteLine("GameBaseUrl : " + baseUrl);
                        await ResourceDownload(baseUrl);
                    }
                    else
                    {
                        Console.WriteLine("GameBaseUrl를 찾을 수 없습니다.");
                    }

                    string pattern4 = @"""hostname""\s*:\s*""([^""]+)"""; // "hostname" 추출 패턴
                    Match match4 = Regex.Match(content, pattern4);
                    if (match4.Success)
                    {
                        hostName = match4.Groups[1].Value;
                        hostName = hostName.ToLower();
                        Console.WriteLine("Host Name (lowercase): " + hostName);
                    }
                    else
                    {
                        Console.WriteLine("cannot find hostname.");
                    }
                }
                else
                {
                    Console.WriteLine($"request error: {gamePageMessage.StatusCode}");
                }


                string strWebSocket = string.Format("wss://{0}/mux?websocket={1}_", hostName, wsPort);

                using (_ws1 = new ClientWebSocket())
                {
                    _ws1.Options.AddSubProtocol("mux");
                    _ws1.Options.SetRequestHeader("Origin", "https://nrgs-b2b-cstg.greentube.com");
                    _ws1.Options.SetRequestHeader("Sec-WebSocket-Key", "xjXoFiE+2ud4O9f2iJM6hg==");
#if PROXY
                            _ws1.Options.Proxy = new WebProxy(_httpProxyList[_proxyIndex])
                            {
                                Credentials = new NetworkCredential(_proxyUserID, _proxyPassword)
                            };
#endif

                    await _ws1.ConnectAsync(new Uri(strWebSocket), CancellationToken.None);
                    Console.WriteLine("WebSocket Connection Succession!");

                    await Task.Delay(500);
                    _SocketConnected = true;
                    await sendInitRequest(sessionKey, playerId, roomId, kind);

                    while (_ws1.State == WebSocketState.Open)
                    {
                        ArraySegment<byte> buffer = new ArraySegment<byte>(new byte[8192]);
                        WebSocketReceiveResult result = null;
                        using (var ms = new MemoryStream())
                        {
                            do
                            {
                                result = await _ws1.ReceiveAsync(buffer, CancellationToken.None);
                                if (result.MessageType == WebSocketMessageType.Close)
                                {
                                    _SocketConnected = false;
                                    //_logger.Info("closed connection : {0}", result.ToString());
                                    Console.WriteLine("closed connection : {0}", result.ToString());
                                    _self.Tell(new RestartMessage());
                                    await _ws1.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                                }
                                else
                                {
                                    ms.Write(buffer.Array, buffer.Offset, result.Count);
                                }
                            }
                            while (!result.EndOfMessage);

                            ms.Seek(0, SeekOrigin.Begin);

                            using (var reader = new StreamReader(ms, Encoding.UTF8))
                            {
                                string strResMessage = reader.ReadToEnd();
                                long sessionClose = await parseMessage(strResMessage);

                                if (sessionClose != 0)
                                {
                                    _SocketConnected = false;
                                    //await _ws1.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                                    await _ws1.CloseOutputAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);

                                    Console.WriteLine("closed connection : {0}", result.ToString());
                                    if (sessionClose == 1000)
                                    {
                                        Console.WriteLine("Complete------------------------------------------ : {0}", result.ToString());
                                        return;
                                    }
                                    _self.Tell(new RestartMessage());
                                }
                            }
                        }
                    }

                    Console.WriteLine("WS Closed.-----------------------------");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine(string.Format("Exception has been occured in SpinDataFetcher ex:{0}", ex));
                _self.Tell(new RestartMessage());
            }

        }

        static string ExtractTokenFromHtml(string html)
        {
            string pattern = @"window\.POPClientConfig\s*=\s*({.*?})";
            //string pattern = @"window\.;";
            var regex = new Regex(pattern, RegexOptions.Singleline);

            Match match = regex.Match(html);
            if (match.Success)
            {
                try
                {
                    string jsonConfig = match.Groups[1].Value;
                    string mmm = ExtractClientConfigFromHtml(jsonConfig);
                    string decodedJson = DecodeURIComponent(mmm);

                    var jsonObject = JObject.Parse(decodedJson);

                    var token = jsonObject["token"]?.ToString();
                    return token;
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Error parsing JSON: " + ex.Message);
                    return "";
                }
            }
            else
            {
                Console.WriteLine("POPClientConfig not found.");
                return "";
            }
        }
        static string ExtractClientConfigFromHtml(string html)
        {
            // __clientConfig를 포함하는 부분을 추출하는 정규식
            string pattern = @"__clientConfig\s*:\s*JSON\.parse\(\s*decodeURIComponent\('([^']+)'\)\s*\)";
            var regex = new Regex(pattern, RegexOptions.Singleline);

            Match match = regex.Match(html);
            if (match.Success)
            {
                try
                {
                    // __clientConfig의 값만 추출
                    return match.Groups[1].Value;
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Error extracting __clientConfig: " + ex.Message);
                    return "";
                }
            }
            else
            {
                Console.WriteLine("__clientConfig not found.");
                return "";
            }
        }
        static string DecodeURIComponent(string encoded)
        {
            return System.Net.WebUtility.UrlDecode(encoded); // URL 디코딩을 통해 decodeURIComponent 처리
        }

        #region 소켓이벤트 핸들러
        //public async Task<bool> SendString(ClientWebSocket ws, String data, CancellationToken cancellation)
        //{
        //    var encoded = Encoding.UTF8.GetBytes(data);
        //    var buffer = new ArraySegment<Byte>(encoded, 0, encoded.Length);
        //    try
        //    {
        //        await ws.SendAsync(buffer, WebSocketMessageType.Text, true, cancellation);
        //    }
        //    catch(Exception ex)
        //    {
        //        Console.WriteLine($"SendMessageException ------------- {ex.ToString()}");
        //        return false;
        //    }
        //    return true;
        //}
        private readonly SemaphoreSlim _sendLock = new SemaphoreSlim(1, 1);

        public async Task<bool> SendString(ClientWebSocket ws, String data, CancellationToken cancellation)
        {
            var encoded = Encoding.UTF8.GetBytes(data);
            var buffer = new ArraySegment<Byte>(encoded, 0, encoded.Length);

            await _sendLock.WaitAsync(cancellation);
            try
            {
                if (ws.State == WebSocketState.Open)
                {
                    await ws.SendAsync(buffer, WebSocketMessageType.Text, true, cancellation);
                    return true;
                }
                else
                {
                    Console.WriteLine("SendString failed: WebSocket is not open.");
                    return false;
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"SendMessageException ------------- {ex}");
                return false;
            }
            finally
            {
                _sendLock.Release();
            }
        }

        #endregion

        #region 소켓메시지 종류별 파싱
        protected async Task<long> parseMessage(string msgStr)
        {
            long sessionClose = 0;
            if (Global.IsSpecialFreeSpinGame4(_gameName))
            {
                return await Special4ParseMessage(msgStr);
            }
            else if (Global.IsSpecialFreeSpinGame1(_gameName) || Global.IsSpecialFreeSpinGame2(_gameName))
            {
                return await SpecialParseMessage(msgStr);
            }
            else if (Global.IsSpecialFreeSpinGame3(_gameName))
            {
                return await Special3ParseMessage(msgStr);
            }
            else
            {
                return await NormalParseMessage(msgStr);
            }
        }
        private async Task<long> NormalParseMessage(string msgStr)
        {
            long sessionClose = 0;

            List<GreentubePacketSelection> packetSet = parseStringMessage(msgStr);
            GreentubeNormalGamePacket packet = new GreentubeNormalGamePacket(packetSet, _gameName);
            Logger.DoLog(_gameName, msgStr);
            Logger.DoLog(_gameName, packet.messagetype.ToString());
            if (packet.isSpinSavePacket)
            {

                //Logger.DoLog(msgStr);
                var iParseResult = normalGameSpinDataParse(packet);
                if (!iParseResult)
                {
                    if (Global.bEmptyDown)
                    {
                        return 100;
                    }
                    if (_lineIndex < 0)
                    {
                        return 1000;
                    }
                    else
                    {
                        await sendSpinStartMessage();
                        return sessionClose;
                    }
                }
            }

            if (packet.messagetype == (long)MessageType.NormalSpin)
            {
                if (packet.isBalanceRequestPacket)
                {
                    _ = sendMessage("\u00191000000");
                }
                else if (packet.isFirstSpinRequestPacket)
                {
                    await sendSpinStartMessage();
                }
                else if (packet.isSpinRequestPacket)
                {
                    await this.sendSpinRequest();
                }
                else if (packet.isCollectRequestPacket && packet.messagetype == (long)MessageType.NormalSpin)
                {
                    await this.sendCollectRequest();
                }
            }
            else
            {
                //if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeCashStart)
                //    await sendFreeSpinCollectRequest();
                //else if (packet.messagetype == (long)MessageType.FreeFirstCollect || packet.messagetype == (long)MessageType.FreeSpin)
                //    await sendFreeSpinRequest();
                //else if (packet.messagetype == (long)MessageType.LastFree)
                //    await sendSpinRequest();

                //new --------------------
                if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeCollect)
                    await sendFreeSpinCollectRequest();
                else if (packet.messagetype == (long)MessageType.FreeSpin)
                    await sendFreeSpecialSpinRequest();
                else if (packet.messagetype == (long)MessageType.LastFree)
                    await sendSpinRequest();
            }
            return sessionClose;
        }

        private async Task<long> SpecialParseMessage(string msgStr)
        {
            long sessionClose = 0;
            List<GreentubePacketSelection> packetSet = parseStringMessage(msgStr);
            Logger.DoLog(_gameName, msgStr);

            GreentubeSpecialGamePacket packet = new GreentubeSpecialGamePacket(packetSet, _gameName);
            Logger.DoLog(_gameName, packet.messagetype.ToString());
            if (packet.isSpinSavePacket)
            {

                //if (packet.messagetype != (long)MessageType.NormalSpin)
                //    Logger.DoLog(msgStr);
                var iParseResult = specialGameSpinDataParse(packet);
                if (!iParseResult)
                {
                    if (Global.bEmptyDown)
                    {
                        return 100;
                    }
                    if (_lineIndex < 0)
                    {
                        return 1000;
                    }
                    else
                    {
                        await sendSpinStartMessage();
                        return sessionClose;
                    }
                }
            }

            if (packet.messagetype == (long)MessageType.NormalSpin)
            {
                if (packet.isBalanceRequestPacket)
                {
                    _ = sendMessage("\u00191000000");
                }
                else if (packet.isFirstSpinRequestPacket)
                {
                    await sendSpinStartMessage();
                }
                else if (packet.isSpinRequestPacket)
                {
                    await this.sendSpinRequest();
                }
                else if (packet.isCollectRequestPacket && packet.messagetype == (long)MessageType.NormalSpin)
                {
                    await this.sendCollectRequest();
                }
            }
            else
            {
                if (Global.IsSpecialFreeSpinGame1(_gameName))
                {
                    //:0
                    if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeSpin || packet.messagetype == (long)MessageType.ExtendFree)
                        await sendFreeSpecialSpinRequest();
                    else if (packet.messagetype == (long)MessageType.FreeCashStart)
                        await sendFreeSpinCollectRequest();
                    else if (packet.messagetype == (long)MessageType.FreeCashSpin)
                        await sendFreeReSpinRequest();
                    else if (packet.messagetype == (long)MessageType.LastFree)
                        await sendSpinRequest();
                }
                else if (Global.IsSpecialFreeSpinGame2(_gameName))
                {
                    // :0, :1, :2
                    if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeSpin)
                        await sendFreeSpecialSpinRequest();
                    else if (packet.messagetype == (long)MessageType.FreeCashStart)
                        await sendFreeSpinCollectRequest();
                    else if (packet.messagetype == (long)MessageType.FreeCashSpin)
                        await sendFreeReSpinRequest();
                    else if (packet.messagetype == (long)MessageType.LastFree)
                        await sendSpinRequest();
                    else if (packet.messagetype == (long)MessageType.Respin || packet.messagetype == (long)MessageType.ExtendFree)
                    {
                        if (Global.IsSpecialFreeSpinGame5(_gameName))
                        {
                            await sendSpecialFreeSpinRequest();
                        }
                        else
                            await sendRespinRequest();
                    }
                    else if (packet.messagetype == (long)MessageType.FreeRespinStart)
                    {
                        await sendRespinFreeStartRequest();
                    }
                    else if (packet.messagetype == (long)MessageType.FreeRespinEnd)
                    {
                        await sendRespinFreeEndRequest();
                    }
                    else if (packet.messagetype != (long)MessageType.LastRespin)
                    {
                        await sendSpinRequest();
                    }
                }

            }
            return sessionClose;
        }

        private async Task<long> Special3ParseMessage(string msgStr)
        {
            long sessionClose = 0;
            List<GreentubePacketSelection> packetSet = parseStringMessage(msgStr);
            GreentubeSpecial3GamePacket packet = new GreentubeSpecial3GamePacket(packetSet, _gameName);

            Logger.DoLog(_gameName, msgStr);
            Logger.DoLog(_gameName, packet.messagetype.ToString());
            if (packet.isSpinSavePacket)
            {

                //Logger.DoLog(msgStr);
                var iParseResult = special3GameSpinDataParse(packet);
                if (!iParseResult)
                {
                    if (Global.bEmptyDown)
                    {
                        return 100;
                    }
                    if (_lineIndex < 0)
                    {
                        return 1000;
                    }
                    else
                    {
                        await sendSpinStartMessage();
                        return sessionClose;
                    }
                }
            }

            if (packet.messagetype == (long)MessageType.NormalSpin)
            {
                if (packet.isBalanceRequestPacket)
                {
                    _ = sendMessage("\u00191000000");
                }
                else if (packet.isFirstSpinRequestPacket)
                {
                    await sendSpinStartMessage();
                }
                else if (packet.isSpinRequestPacket)
                {
                    await this.sendSpinRequest();
                }
                else if (packet.isCollectRequestPacket && packet.messagetype == (long)MessageType.NormalSpin)
                {
                    await this.sendCollectRequest();
                }
            }
            else
            {
                if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeSpin || packet.messagetype == (long)MessageType.ExtendFree || packet.messagetype == (long)MessageType.FreeFirstCollect)
                    await sendFreeSpecialSpinRequest();
                else if (packet.messagetype == (long)MessageType.FreeCashStart)
                    await sendFreeSpinCollectRequest();
                else if (packet.messagetype == (long)MessageType.FreeCashSpin)
                    await sendFreeReSpinRequest();
                else if (packet.messagetype == (long)MessageType.LastFree)
                    await sendSpinRequest();

            }
            return sessionClose;
        }

        private async Task<long> Special4ParseMessage(string msgStr)
        {
            long sessionClose = 0;
            List<GreentubePacketSelection> packetSet = parseStringMessage(msgStr);
            GreentubeSpecial4GamePacket packet = new GreentubeSpecial4GamePacket(packetSet, _gameName);

            if (packet.isSpinSavePacket)
            {
                var iParseResult = special4GameSpinDataParse(packet);
                if (!iParseResult)
                {
                    if (Global.bEmptyDown)
                    {
                        return 100;
                    }
                    if (_lineIndex < 0)
                    {
                        return 1000;
                    }
                    else
                    {
                        await sendSpinStartMessage();
                        return sessionClose;
                    }
                }
            }
            //else if (!string.IsNullOrEmpty(packet.reelandwinlineinfos))
            //{
            //    FreeSpinAdd(packet.reelandwinlineinfos);
            //}

            if (packet.messagetype == (long)MessageType.NormalSpin)
            {
                if (packet.isBalanceRequestPacket)
                {
                    _ = sendMessage("\u00191000000");
                }
                else if (packet.isFirstSpinRequestPacket)
                {
                    await sendSpinStartMessage();
                }
                else if (packet.isSpinRequestPacket)
                {
                    await this.sendSpinRequest();
                }
                else if (packet.isCollectRequestPacket && packet.messagetype == (long)MessageType.NormalSpin)
                {
                    await this.sendCollectRequest();
                }
            }
            else
            {
                if (packet.messagetype == (long)MessageType.SpecialFreeStart || packet.messagetype == (long)MessageType.Respin)
                {
                    //:0
                    await sendFreeSpinEmptyRequest();
                }
                else if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.Collect)
                {
                    //40
                    await sendCollectRequest();

                }
                else if (packet.messagetype == (long)MessageType.FreeSpin)
                {
                    //60
                    await sendFreeSpinRequest();
                }
                else if ((packet.messagetype == (long)MessageType.LastFree))
                {
                    //30
                    await sendSpinRequest();
                }
                else if(packet.messagetype == (long) MessageType.ExtendFree)
                {    
                    //:0 이건 일반적으로이고 다른경우도 있음
                    await sendExtendFreeRequest();
                }                                                          
                else if(packet.messagetype == (long) MessageType.SpecialFreeSpin)
                {
                    //:0혹은 :1, :2, 3:,...이렇게 보내기.
                    await sendSpecial1FreeSpinRequest();
                }
                else if(packet.messagetype == (long)MessageType.SelectSpin)
                {
                    //:0 보내기, 이건 랜덤으로 설정할수 있다. :0, :1, :2
                    await sendFreeSpinEmptyRequest();
                }

            }
            return sessionClose;
        }

        private static readonly object _spinLock = new object();
        protected bool normalGameSpinDataParse(GreentubeNormalGamePacket packet)
        {
            lock (_spinLock)
            {
                long sum = 0;
                int maxIndex = Global.gameNumberList[_gameName].lines.Count - 1;

                var line = int.Parse(Global.gameNumberList[_gameName].lines[_lineIndex]);
                int minbet = int.Parse(Global.gameNumberList[_gameName].minbet);
                var _realBet = line * minbet;

                decimal odd = packet.win / (decimal)_realBet;

                bool isInsert = false;

                if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                {
                    if (_onlyFree != 1 && (double)packet.win / (_realBet * _playMini) <= _maxOdd)
                    {
                        if (_lineIndex == _setlineIndex)
                        {
                            if (Global.winCount < _setCount)
                            {
                                if (Global.bEmptyDown)
                                {
                                    if (packet.win == 0)
                                    {

                                        Global.winCount++;
                                        Global.oddSum = odd;
                                        isInsert = true;
                                    }
                                }
                                else
                                {
                                    if (packet.win > 0)
                                    {
                                        if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                        {
                                            Global.winCount++;
                                            Global.oddSum = odd;
                                        }
                                        isInsert = true;
                                    }
                                    else
                                    {
                                        Global.emptyCount++;
                                        isInsert = true;
                                    }
                                }
                                Global.totalCount++;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount + 20)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                if (Global.bEmptyDown)
                                {
                                    return false;
                                }
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }
                        else
                        {
                            if (Global.winCount < _maxSpinCount)
                            {
                                if (packet.win > 0)
                                {
                                    if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                    {
                                        Global.winCount++;
                                        Global.oddSum = odd;
                                    }
                                }
                                else
                                {
                                    Global.emptyCount++;
                                }
                                Global.totalCount++;
                                isInsert = true;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }

                    }
                }
                if (packet.messagetype == (long)MessageType.NormalSpin)
                {

                    SpinResponse spinResponse = new SpinResponse();
                    spinResponse.SpinType = 0;
                    spinResponse.LineType = line;
                    spinResponse.TotalWin = packet.win;
                    spinResponse.Response = packet.reelandwinlineinfos;
                    spinResponse.defaultBet = _realBet;
                    if (isInsert)
                    {
                        Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount},  WinCount:{Global.winCount} ,  odd:{packet.win}");
                        SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                    }

                }
                else
                {
                    try
                    {
                        if (packet.messagetype == (long)MessageType.FreeStart)
                        {
                            _nowFreeSpin = true;
                            _freeSpinStack = new List<string>();
                            _freeSpinStack.Add(packet.reelandwinlineinfos);
                        }
                        else if (packet.messagetype == (long)MessageType.LastFree)
                        {

                            FreeSpinAdd(packet.reelandwinlineinfos);

                            SpinResponse spinResponse = new SpinResponse();
                            spinResponse.SpinType = 100;
                            //spinResponse.LineType = packet.win == 0 ? 0 : line;
                            spinResponse.LineType = line;
                            spinResponse.TotalWin = packet.win;
                            spinResponse.defaultBet = _realBet;
                            spinResponse.Response = string.Join("\n", _freeSpinStack);

                            //if ((double)packet.win / _realBet <= _maxOdd)
                            if (isInsert)
                            {
                                Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount}, WinCount:{Global.winCount} ,  odd:{packet.win}");
                                SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                            }

                            _freeSpinStack.Clear();
                        }
                        else
                        {
                            FreeSpinAdd(packet.reelandwinlineinfos);
                        }

                    }
                    catch
                    {

                    }

                }
                return true;
            }
        }


        protected bool specialGameSpinDataParse(GreentubeSpecialGamePacket packet)
        {
            lock (_spinLock)
            {
                long sum = 0;
                int maxIndex = Global.gameNumberList[_gameName].lines.Count - 1;

                var line = int.Parse(Global.gameNumberList[_gameName].lines[_lineIndex]);
                int minbet = int.Parse(Global.gameNumberList[_gameName].minbet);
                var _realBet = line * minbet;

                decimal odd = packet.win / (decimal)_realBet;

                bool isInsert = false;

                if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree || packet.messagetype == (long)MessageType.LastRespin)
                {
                    if (_onlyFree != 1 && (double)packet.win / (_realBet * _playMini) <= _maxOdd)
                    {
                        if (_lineIndex == _setlineIndex)
                        {
                            if (Global.winCount < _setCount)
                            {
                                if (Global.bEmptyDown)
                                {
                                    if (packet.win == 0)
                                    {

                                        Global.winCount++;
                                        Global.oddSum = odd;
                                        isInsert = true;
                                    }
                                }
                                else
                                {
                                    if (packet.win > 0)
                                    {
                                        if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                        {
                                            Global.winCount++;
                                            Global.oddSum = odd;
                                        }
                                        isInsert = true;
                                    }
                                    else
                                    {
                                        Global.emptyCount++;
                                        isInsert = true;
                                    }
                                }
                                Global.totalCount++;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount + 20)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                if (Global.bEmptyDown)
                                {
                                    return false;
                                }
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }
                        else
                        {
                            if (Global.winCount < _maxSpinCount)
                            {
                                if (packet.win > 0)
                                {
                                    if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                    {
                                        Global.winCount++;
                                        Global.oddSum = odd;
                                    }
                                }
                                else
                                {
                                    Global.emptyCount++;
                                }
                                Global.totalCount++;
                                isInsert = true;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }

                    }
                }
                if (packet.messagetype == (long)MessageType.NormalSpin)
                {

                    SpinResponse spinResponse = new SpinResponse();
                    spinResponse.SpinType = 0;
                    //spinResponse.LineType = packet.win == 0 ? 0 : line;
                    spinResponse.LineType = line;
                    spinResponse.TotalWin = packet.win;
                    spinResponse.Response = packet.reelandwinlineinfos;
                    spinResponse.defaultBet = _realBet;
                    if (isInsert)
                    {
                        Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount},  WinCount:{Global.winCount} ,  odd:{packet.win}");
                        SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                    }

                }
                else
                {
                    try
                    {
                        if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeCashStart || packet.messagetype == (long)MessageType.Respin)
                        {
                            if (_freeSpinStack == null)
                            {
                                _nowFreeSpin = true;
                                _freeSpinStack = new List<string>();
                            }
                            if (!_freeSpinStack.Contains(packet.reelandwinlineinfos))
                            {
                                _freeSpinStack.Add(packet.reelandwinlineinfos);
                            }
                        }
                        else if (packet.messagetype == (long)MessageType.FreeCashSpin || packet.messagetype == (long)MessageType.FreeRespinStart || packet.messagetype == (long)MessageType.FreeRespinEnd)
                        {
                            FreeSpinAdd(packet.reelandwinlineinfos);
                        }
                        else if (packet.messagetype == (long)MessageType.LastFree || packet.messagetype == (long)MessageType.LastRespin)
                        {

                            //FreeSpinAdd(packet.reelandwinlineinfos);
                            SpinResponse spinResponse = new SpinResponse();
                            spinResponse.SpinType = 100;
                            //spinResponse.LineType = packet.win == 0 ? 0 : line;
                            spinResponse.LineType = line;
                            spinResponse.TotalWin = packet.win;
                            spinResponse.defaultBet = _realBet;
                            spinResponse.Response = string.Join("\n", _freeSpinStack);

                            //if ((double)packet.win / _realBet <= _maxOdd)
                            if (isInsert)
                            {
                                Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount}, WinCount:{Global.winCount} ,  odd:{packet.win}");
                                SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                            }

                            _freeSpinStack.Clear();
                        }
                        else
                        {
                            FreeSpinAdd(packet.reelandwinlineinfos);
                        }

                    }
                    catch
                    {

                    }

                }
                return true;
            }
        }

        protected bool special3GameSpinDataParse(GreentubeSpecial3GamePacket packet)
        {
            lock (_spinLock)
            {
                long sum = 0;
                int maxIndex = Global.gameNumberList[_gameName].lines.Count - 1;

                var line = int.Parse(Global.gameNumberList[_gameName].lines[_lineIndex]);
                int minbet = int.Parse(Global.gameNumberList[_gameName].minbet);
                var _realBet = line * minbet;

                decimal odd = packet.win / (decimal)_realBet;

                bool isInsert = false;

                if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                {
                    if (_onlyFree != 1 && (double)packet.win / (_realBet * _playMini) <= _maxOdd)
                    {
                        if (_lineIndex == _setlineIndex)
                        {
                            if (Global.winCount < _setCount)
                            {
                                if (Global.bEmptyDown)
                                {
                                    if (packet.win == 0)
                                    {

                                        Global.winCount++;
                                        Global.oddSum = odd;
                                        isInsert = true;
                                    }
                                }
                                else
                                {
                                    if (packet.win > 0)
                                    {
                                        if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                        {
                                            Global.winCount++;
                                            Global.oddSum = odd;
                                        }
                                        isInsert = true;
                                    }
                                    else
                                    {
                                        Global.emptyCount++;
                                        isInsert = true;
                                    }
                                }
                                Global.totalCount++;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount + 20)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                if (Global.bEmptyDown)
                                {
                                    return false;
                                }
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }
                        else
                        {
                            if (Global.winCount < _maxSpinCount)
                            {
                                if (packet.win > 0)
                                {
                                    if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                    {
                                        Global.winCount++;
                                        Global.oddSum = odd;
                                    }
                                }
                                else
                                {
                                    Global.emptyCount++;
                                }
                                Global.totalCount++;
                                isInsert = true;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }

                    }
                }
                if (packet.messagetype == (long)MessageType.NormalSpin)
                {

                    SpinResponse spinResponse = new SpinResponse();
                    spinResponse.SpinType = 0;
                    //spinResponse.LineType = packet.win == 0 ? 0 : line;
                    spinResponse.LineType = line;
                    spinResponse.TotalWin = packet.win;
                    spinResponse.Response = packet.reelandwinlineinfos;
                    spinResponse.defaultBet = _realBet;
                    if (isInsert)
                    {
                        Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount},  WinCount:{Global.winCount} ,  odd:{packet.win}");
                        SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                    }

                }
                else
                {

                    Logger.DoLog(_gameName, packet.reelandwinlineinfos);
                    Logger.DoLog(_gameName, packet.messagetype.ToString());
                    try
                    {
                        if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.FreeCashStart)
                        {
                            if (_freeSpinStack == null)
                            {
                                _nowFreeSpin = true;
                                _freeSpinStack = new List<string>();
                            }
                            if (!_freeSpinStack.Contains(packet.reelandwinlineinfos))
                            {
                                _freeSpinStack.Add(packet.reelandwinlineinfos);
                            }
                        }
                        else if (packet.messagetype == (long)MessageType.FreeCashSpin)
                        {
                            FreeSpinAdd(packet.reelandwinlineinfos);
                        }
                        else if (packet.messagetype == (long)MessageType.LastFree)
                        {

                            Logger.DoLog(_gameName, "-------------------------------------FreeSpin Finished----------------------------");
                            FreeSpinAdd(packet.reelandwinlineinfos);
                            SpinResponse spinResponse = new SpinResponse();
                            spinResponse.SpinType = 100;
                            //spinResponse.LineType = packet.win == 0 ? 0 : line;
                            spinResponse.LineType = line;
                            spinResponse.TotalWin = packet.win;
                            spinResponse.defaultBet = _realBet;
                            spinResponse.Response = string.Join("\n", _freeSpinStack);

                            //if ((double)packet.win / _realBet <= _maxOdd)
                            if (isInsert)
                            {
                                Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount}, WinCount:{Global.winCount} ,  odd:{packet.win}");
                                SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                            }

                            _freeSpinStack.Clear();
                        }
                        else
                        {
                            FreeSpinAdd(packet.reelandwinlineinfos);
                        }

                    }
                    catch
                    {

                    }

                }
                return true;
            }
        }
        protected bool special4GameSpinDataParse(GreentubeSpecial4GamePacket packet)
        {
            lock (_spinLock)
            {
                long sum = 0;
                int maxIndex = Global.gameNumberList[_gameName].lines.Count - 1;

                var line = int.Parse(Global.gameNumberList[_gameName].lines[_lineIndex]);
                int minbet = int.Parse(Global.gameNumberList[_gameName].minbet);
                var _realBet = line * minbet;

                decimal odd = packet.win / (decimal)_realBet;

                bool isInsert = false;

                if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                {
                    if (_onlyFree != 1 && (double)packet.win / (_realBet * _playMini) <= _maxOdd)
                    {
                        if (_lineIndex == _setlineIndex)
                        {
                            if (Global.winCount < _setCount)
                            {
                                if (Global.bEmptyDown)
                                {
                                    if (packet.win == 0)
                                    {

                                        Global.winCount++;
                                        Global.oddSum = odd;
                                        isInsert = true;
                                    }
                                }
                                else
                                {
                                    if (packet.win > 0)
                                    {
                                        if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                        {
                                            Global.winCount++;
                                            Global.oddSum = odd;
                                        }
                                        isInsert = true;
                                    }
                                    else
                                    {
                                        Global.emptyCount++;
                                        isInsert = true;
                                    }
                                }
                                Global.totalCount++;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount + 20)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                if (Global.bEmptyDown)
                                {
                                    return false;
                                }
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }
                        else
                        {
                            if (Global.winCount < _maxSpinCount)
                            {
                                if (packet.win > 0)
                                {
                                    if (packet.messagetype == (long)MessageType.NormalSpin || packet.messagetype == (long)MessageType.LastFree)
                                    {
                                        Global.winCount++;
                                        Global.oddSum = odd;
                                    }
                                }
                                else
                                {
                                    Global.emptyCount++;
                                }
                                Global.totalCount++;
                                isInsert = true;
                            }
                            else if (Global.oddSum > Global.emptyCount + Global.winCount)
                            {
                                if (packet.win == 0)
                                {
                                    Global.emptyCount++;
                                    isInsert = true;
                                }
                            }
                            else
                            {
                                Global.winCount = 0;
                                _lineIndex--;
                                Global.selecteLineIndex = _lineIndex;
                                return false;
                            }
                        }

                    }
                }
                if (packet.messagetype == (long)MessageType.NormalSpin)
                {

                    SpinResponse spinResponse = new SpinResponse();
                    spinResponse.SpinType = 0;
                    //spinResponse.LineType = packet.win == 0 ? 0 : line;
                    spinResponse.LineType = line;
                    spinResponse.TotalWin = packet.win;
                    spinResponse.Response = packet.reelandwinlineinfos;
                    spinResponse.defaultBet = _realBet;
                    if (isInsert)
                    {
                        Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount},  WinCount:{Global.winCount} ,  odd:{packet.win}");
                        SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                    }

                }
                else
                {
                    try
                    {
                        if (packet.messagetype == (long)MessageType.SpecialFreeStart || packet.messagetype == (long)MessageType.ExtendFree || packet.messagetype == (long)MessageType.SpecialFreeSpin || packet.messagetype == (long)MessageType.Respin)
                        {
                            if (_freeSpinStack == null)
                            {
                                _nowFreeSpin = true;
                                _freeSpinStack = new List<string>();
                            }
                            //if (!_freeSpinStack.Contains(packet.reelandwinlineinfos))
                            //{
                            //    _freeSpinStack.Add(packet.reelandwinlineinfos);
                            //}
                            if (Global.prevSpinType != (long)MessageType.FreeStart && Global.prevSpinType != (long)MessageType.Collect)
                            {
                                _freeSpinStack.Add(packet.reelandwinlineinfos);
                            }
                        }
                        else if (packet.messagetype == (long)MessageType.FreeStart || packet.messagetype == (long)MessageType.Collect || packet.messagetype == (long)MessageType.FreeSpin)
                        {
                            //FreeSpinAdd(packet.reelandwinlineinfos);
                            if (Global.prevSpinType != (long)MessageType.FreeStart && Global.prevSpinType != (long)MessageType.Collect)
                            {
                                _freeSpinStack.Add(packet.reelandwinlineinfos);
                            }
                        }
                        else if(packet.messagetype == (long)MessageType.SelectSpin)
                        {
                            _freeSpinStack.Add(packet.reelandwinlineinfos);
                        }
                        else if (packet.messagetype == (long)MessageType.LastFree)
                        {

                            Logger.DoLog(_gameName, "-------------------------------------FreeSpin Finished----------------------------");
                            FreeSpinAdd1(packet.reelandwinlineinfos);
                            SpinResponse spinResponse = new SpinResponse();
                            spinResponse.SpinType = 100;
                            //spinResponse.LineType = packet.win == 0 ? 0 : line;
                            spinResponse.LineType = line;
                            spinResponse.TotalWin = packet.win;
                            spinResponse.defaultBet = _realBet;
                            spinResponse.Response = string.Join("\n", _freeSpinStack);

                            //if ((double)packet.win / _realBet <= _maxOdd)
                            if (isInsert)
                            {
                                Console.WriteLine($"SelectedLine : {_lineIndex} , TotalCount {Global.totalCount}, WinCount:{Global.winCount} ,  odd:{packet.win}");
                                SpinDataQueue.Instance.insertSpinDataToQueue(spinResponse);
                            }

                            _freeSpinStack.Clear();
                        }
                        else
                        {
                            //FreeSpinAdd(packet.reelandwinlineinfos);
                            if (Global.prevSpinType != (long)MessageType.FreeStart && Global.prevSpinType != (long)MessageType.Collect)
                            {
                                _freeSpinStack.Add(packet.reelandwinlineinfos);
                            }
                        }

                    }
                    catch
                    {

                    }
                    Global.prevSpinType = packet.messagetype;
                }
                return true;
            }
        }
        private void FreeSpinAdd(string data)
        {
            var match = Regex.Match(data, @"f,(\d+),(\d+),");

            if (match.Success)
            {
                string result = $"f,{match.Groups[1].Value},{match.Groups[2].Value},";
                bool containsAsd = _freeSpinStack[_freeSpinStack.Count - 1].Contains(result);

                if (!containsAsd)
                {
                    _freeSpinStack.Add(data);
                }
            }
            else
            {
                _freeSpinStack.Add(data);
            }
        }
        private void FreeSpinAdd1(string data)
        {
            var match = Regex.Match(data, @"f,(\d+),(\d+),");

            if (match.Success)
            {
                string result = $"f,{match.Groups[1].Value},{match.Groups[2].Value},";
                bool containsAsd = _freeSpinStack[_freeSpinStack.Count - 1].Contains(result);

                if (!containsAsd)
                {
                    _freeSpinStack.Add(data);
                }
            }
        }

        public bool bStartSend = false;

        protected async Task sendSpinStartMessage()
        {
            if (_lineIndex != Global.selecteLineIndex)
            {
                _lineIndex = Global.selecteLineIndex;
            }
            string minbet = Global.gameNumberList[_gameName].minbet;
            string lineVal = Global.gameNumberList[_gameName].lines[_lineIndex];
            int index = _lineIndex;
            switch (_gameName)
            {
                case "SizzlingHot6ExtraGold":
                    if (_lineIndex == Global.gameNumberList[_gameName].lines.Count - 1)
                        lineVal = "7";
                    break;
                case "SizzlingHotDeluxe10":
                    if (_lineIndex == Global.gameNumberList[_gameName].lines.Count - 1)
                        lineVal = "1";
                    break;
                case "BookOfRaDeluxe6":
                case "LuckyLadysCharmDeluxe6":
                    if (_lineIndex == Global.gameNumberList[_gameName].lines.Count - 1)
                        lineVal = "10";
                    break;

                case "ApolloGodOfTheSun":
                case "LuckyLadysCharmDeluxe10":
                case "Fruchteparadies10":
                    lineVal = "100";
                    break;
                case "50ExtremeHot":
                case "StarCandy":
                case "JokerParty6":
                case "StarSupreme":
                case "BingoStaxxAmazonFury":
                    lineVal = "50";
                    break;
                case "PiggyPrizesWandOfRiches":
                    lineVal = "40";
                    index = 1;
                    break;
                case "TopOTheMoneyPotsOfWealth":
                case "40SupremeFruits":
                    lineVal = "40";
                    break;
                case "DiamondTalesTheEmperorsNewClothes":
                    lineVal = "40";
                    index = 5;
                    break;
                case "ClashOfLegendsBattleLinesAnteBet":
                    lineVal = "40";
                    index = 3;
                    break;
                case "AChristmasFullOfWilds":
                case "RomeoJulietSealedWithAKiss":
                    lineVal = "30";
                    break;
                case "MythOfMedusaGold":
                    lineVal = "25";
                    break;
                case "IrishCoins":
                    lineVal = "20";
                    break;
                case "CyberWildz":
                    lineVal = "15";
                    break;
                case "BookOfRaDeluxe10Winways":
                case "FeelinRruityWinWays":
                case "LoneStarJackpot":
                case "StarlightJackpotsAthenaGoddessOfWar":
                case "SmashingSevensWinWays":
                case "WishUponAStar":
                case "ArcticRace":
                case "ElectricFlamingo":
                case "FuzanglongFireWilds":
                case "GoddessOfegypt":
                case "SilverTrails":
                case "EgyptianUnderworld":
                case "ChilliElToro":  
                case "MagnificentMerlin":
                    lineVal = "1";
                    break;
                case "ManicPotions":
                    lineVal = "0";
                    break;

                default:
                    break;
            }

            await sendMessage($"2{minbet}ÿ{lineVal}ÿ{index}");
            await Task.Delay(1000);
            await sendMessage("30");
            bStartSend = true;
        }

        protected List<GreentubePacketSelection> parseStringMessage(string strMsg)
        {
            string raw = strMsg;

            var sections = raw.Split('ÿ');

            var result = new List<GreentubePacketSelection>();
            foreach (var section in sections)
            {
                if (string.IsNullOrWhiteSpace(section))
                    continue;

                if (section.StartsWith(":") || section.StartsWith("\u0006S"))
                {
                    var split = section.Substring(1).Split(',');
                    string type = section.Substring(0, 2); // ex: ":b", "-S"
                    var values = split.Length > 0 ? split.Skip(1).ToList() : new List<string> { section.Substring(2) };
                    if (section.StartsWith("\u0006S"))
                        values = new List<string> { section.Substring(2) };
                    result.Add(new GreentubePacketSelection { Type = type, Data = values });
                    //Console.WriteLine($"[Tag: {type}] => {string.Join(", ", values)}");
                }
                else if (section.Length > 1 && section[1] == ',')
                {
                    string type = section.Substring(0, 1); // ex: "C", "T"
                    var values = section.Substring(2).Split(',').ToList();
                    result.Add(new GreentubePacketSelection { Type = type, Data = values });
                    //Console.WriteLine($"[Code: {type}] => {string.Join(", ", values)}");
                }
                else if (section.Length > 2 && section[2] == ',')
                {
                    string type = section.Substring(0, 2); // ex: "rw", "bs"
                    var values = section.Substring(3).Split(',').ToList();
                    result.Add(new GreentubePacketSelection { Type = type, Data = values });
                    //Console.WriteLine($"[Code: {type}] => {string.Join(", ", values)}");
                }
                else
                {
                    result.Add(new GreentubePacketSelection { Type = "raw", Data = new List<string> { section } });
                    //Console.WriteLine($"[Raw/Other] => {section}");
                }
            }
            return result;
        }

        //protected List<GreentubePacketSelection> parseStringMessage(string strMsg)
        //{
        //    string raw = strMsg;

        //    var sections = raw.Split('ÿ');

        //    var result = new List<GreentubePacketSelection>();
        //    foreach (var section in sections)
        //    {
        //        if (string.IsNullOrWhiteSpace(section))
        //            continue;

        //        if (section.StartsWith(":") || section.StartsWith("\u0006S"))
        //        {
        //            var split = section.Substring(1).Split(',');
        //            string type = section.Substring(0, 2); // ex: ":b", "-S"
        //            var values = split.Length > 0 ? split.Skip(1).ToList() : new List<string> { section.Substring(2) };
        //            if (section.StartsWith("\u0006S"))
        //                values = new List<string> { section.Substring(2) };
        //            result.Add(new GreentubePacketSelection { Type = type, Data = values });
        //            //Console.WriteLine($"[Tag: {type}] => {string.Join(", ", values)}");
        //        }
        //        else if (section.Length > 1 && section[1] == ',')
        //        {
        //            string type = section.Substring(0, 1); // ex: "C", "T"
        //            var values = section.Substring(2).Split(',').ToList();
        //            result.Add(new GreentubePacketSelection { Type = type, Data = values });
        //            //Console.WriteLine($"[Code: {type}] => {string.Join(", ", values)}");
        //        }
        //        else if (section.Length > 2 && section[2] == ',')
        //        {
        //            string type = section.Substring(0, 2); // ex: "rw", "bs"
        //            var values = section.Substring(3).Split(',').ToList();
        //            result.Add(new GreentubePacketSelection { Type = type, Data = values });
        //            //Console.WriteLine($"[Code: {type}] => {string.Join(", ", values)}");
        //        }
        //        else
        //        {
        //            result.Add(new GreentubePacketSelection { Type = "raw", Data = new List<string> { section } });
        //            //Console.WriteLine($"[Raw/Other] => {section}");
        //        }
        //    }
        //    return result;
        //}
        protected async Task sendMessage(string str)
        {
            if (!_SocketConnected)
                return;

            string message = str;
            Console.WriteLine("Send message -->{0}", message);
            await Task.Delay(200);
            bool flag = await SendString(_ws1, message, CancellationToken.None);
        }

        #endregion

        #region 셋팅소켓메시지
        protected async Task sendHeartBeat()
        {
            if (!_SocketConnected)
                return;

            await sendMessage("A/u250");
            _heartbeatCancelable = Context.System.Scheduler.ScheduleTellOnceCancelable(3000, Self, "sendheartbeat", ActorRefs.NoSender);
        }

        protected virtual async Task sendInitRequest(string sessionKey = "", string playerID = "", string roomID = "", string kind = "54")
        {
            if (!_SocketConnected)
                return;

            //await sendMessage(_initString1);
            //await sendMessage(_initString2);
            //await sendMessage(_initString3);
            //await sendMessage("!2.5.5ÿ1.10.25ÿ54");
            //await sendMessage("'199603ÿ{\"currencyIso\":\"EUR\",\"chapterduration\":\"daily\",\"sessionStart\":{\"DEFAULTBET\":\"10\"}}");
            //await sendMessage("\a68ÿ199603ÿÿ1ÿ0");

            await sendMessage($"!2.5.5ÿ1.10.25ÿ{kind}");
            await sendMessage(string.Format("'{0}ÿ", playerID));
            //await sendMessage(string.Format("\a{0}ÿ{1}ÿ{2}ÿ1ÿ0", roomID, playerID, sessionKey));   //180790대신에 roomid를 보낸다.         swiss
            await sendMessage(string.Format("\a{0}ÿ{1}ÿ{2}ÿ1ÿ0", roomID, playerID, sessionKey));   //180790대신에 roomid를 보낸다.  slotlauch
        }
        #endregion

        #region 소켓메시지관련 가상함수들
        protected virtual async Task sendSpinRequest()
        {
            Console.WriteLine("30 => SPIN SENT");
            await sendMessage("30");
        }

        protected virtual async Task sendCollectRequest()
        {
            Console.WriteLine("40 => COLLECT SENT");
            await Task.Delay(100);
            await sendMessage("40");
        }

        protected virtual async Task sendFreeSpinCollectRequest()
        {
            Console.WriteLine("40 => FREESPIN COLLECT SENT");
            await Task.Delay(100);
            await sendMessage("40");
        }
        protected virtual async Task sendRespinRequest()
        {
            Console.WriteLine(":0 => Respin start");
            await Task.Delay(100);
            await sendMessage(":0");
        }
        private int freeSpinIndex = 0;
        protected virtual async Task sendSpecial4FreeSpinRequest()
        {
            Console.WriteLine($":{freeSpinIndex} => FREESPIN SENT");
            await sendMessage(":" + freeSpinIndex.ToString());
            freeSpinIndex++;
        }
        protected virtual async Task sendFreeSpinEndRequest()
        {
            Console.WriteLine(":0 => FREESPIN END SENT");
            await sendMessage(":0");
            freeSpinIndex = 0;
        }
        protected virtual async Task sendFreeSpinEmptyRequest()
        {
            Console.WriteLine(":0 => FREESPIN 0 SENT");
            await sendMessage(":0");
        }
        protected virtual async Task sendRespinFreeStartRequest()
        {
            Console.WriteLine("40 => Respin free start");
            await Task.Delay(100);
            await sendMessage("40");
        }
        protected virtual async Task sendRespinFreeEndRequest()
        {
            Console.WriteLine("60 => Respin free End");
            await Task.Delay(100);
            await sendMessage("60");
        }

        protected virtual async Task sendFreeSpecialSpinRequest()
        {
            await Task.Delay(100);
            string message = "60";
            if (Global.IsSpecialFreeSpinGame1(_gameName))
            {
                message = ":0";
            }
            else if (Global.IsSpecialFreeSpinGame3(_gameName))
            {
                message = ":0";
            }
            else if (Global.IsSpecialFreeSpinGame2(_gameName))
            {
                message = $":{Global.iFreeSpinRequestIndex}";
            }
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
        }
        protected virtual async Task sendSpecialFreeSpinRequest()
        {
            await Task.Delay(100);
            string message = $":{Global.iFreeSpinRequestIndex + 2}";
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
            string message1 = $":{Global.iFreeSpinRequestIndex + 3}";
            Console.WriteLine($"{message1} => FREESPIN SENT");
            await sendMessage(message1);
        }

        protected virtual async Task sendFreeReSpinRequest()
        {
            await Task.Delay(100);
            string message = "60";
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
        }

        protected virtual async Task sendFreeSpinRequest()
        {
            await Task.Delay(100);
            string message = "60";
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
        }
        protected virtual async Task sendExtendFreeRequest()
        {
            //await Task.Delay(100);
            //string message = ":0";//이건 표준 경우에따라 달라질수 있음
            //Console.WriteLine($"{message} => FREESPIN SENT");
            //await sendMessage(message);

            await Task.Delay(100);
            string message = $":{Global.iFreeSpinRequestIndex + 2}";
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
            string message1 = $":{Global.iFreeSpinRequestIndex + 3}";
            Console.WriteLine($"{message1} => FREESPIN SENT");
            await sendMessage(message1);
        }

        protected virtual async Task sendSpecial1FreeSpinRequest()
        {
            await Task.Delay(100);
            string message = ":0";//이건 표준 경우에따라 달라질수 있음
            message = $":{Global.iFreeSpinRequestIndex}";
            Console.WriteLine($"{message} => FREESPIN SENT");
            await sendMessage(message);
        }




        #endregion
    }

    public class RestartMessage
    {

    }

    public class DataReadWebsocket
    {
        public bool State { get; set; }
        public DataReadWebsocket(bool state)
        {
            State = state;
        }
    }

    public class DataMessageReceived
    {
        public string MsgData { get; private set; }
        public DataMessageReceived(string msgData)
        {
            this.MsgData = msgData;
        }
    }

    public class GameInitData
    {
        public string gameid;
        public string ogsgameid;
        public string kind;
        public string minbet;
        public List<string> lines;
    }




    public class Ticket
    {
        public string user { get; set; }
        public string casino { get; set; }
        public string rgsId { get; set; }
        public string tokenUid { get; set; }
    }

    public class Data
    {
        public string game { get; set; }
        public string cashier { get; set; }
        public string history { get; set; }
        public string backurl { get; set; }
        public string callbackPage { get; set; }
        public string clientType { get; set; }
        public string clientPlatform { get; set; }
        public string language { get; set; }
        public string real { get; set; }
        public string imsGameCode { get; set; }
        public string popCpLobbyOpen { get; set; }
    }

    public class RequestBody
    {
        public Ticket ticket { get; set; }
        public Data data { get; set; }
    }
}