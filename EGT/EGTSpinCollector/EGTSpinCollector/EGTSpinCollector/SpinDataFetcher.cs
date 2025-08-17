using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Net.WebSockets;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Akka.Actor;
using Akka.Configuration;
using Akka.Util.Internal;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using EGTSpinCollector.Database;

namespace EGTSpinCollector
{
    internal class SpinDataFetcher: ReceiveActor
    {
        protected readonly NLog.Logger _logger;
        protected ClientWebSocket _wsClient = null;
        private string _prefixMessageId = "";
        private int _messageIdCounter = 0;
        private Random _randomer = new Random();
        private ConnectionParams _connectionParams = new ConnectionParams();
        private IActorRef _self;
        private IActorRef _pingActor;

        private Config _config = null;
        private string _gameUrl = "";
        private string _gameType = "";
        private string _gameNumber = "-1";
        private int _betAmount = 0;
        
        private FreespinTracer _freespinTracer = new FreespinTracer();

        public SpinDataFetcher(Config config)
        {
            _self = Self;
            _config = config;
            _gameUrl = _config.GetString("gameUrl");
            _gameType = _config.GetString("gameType");
            _betAmount = _config.GetInt("betAmount");
            _logger = NLog.LogManager.GetCurrentClassLogger();
            ReceiveAsync<string>(processCommand);
            ReceiveAsync<SendPing>(_ => SendPing());
            Receive<StartPing>(_ => 
            {
                _pingActor = Context.ActorOf(ConnectionCheckerActor.Props(), "startPing");
            });
        }

        public static Props Props(Config config)
        {
            return Akka.Actor.Props.Create(() => new SpinDataFetcher(config));
        }

        protected override void PreStart()
        {
        }

        private async Task processCommand(string command)
        {
            switch (command) 
            {
                case "start":
                    await startFetch();
                    break;
                case "restart":
                    try
                    {
                        if (_wsClient != null && _wsClient.State == WebSocketState.Open)
                        { 
                            await _wsClient.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                            _wsClient.Dispose();
                        }
                        _wsClient = null;

                        if (_pingActor != null)
                        {
                            Context.Stop(_pingActor);
                            _pingActor = null;
                        }
                        await ConnectWebsocket();
                    }
                    catch (Exception ex) 
                    {
                        _logger.Error($"[SpinDataFetcher Restart Error: ] {ex.Message}");
                    }
                    break;
                case "terminate":
                    try
                    {
                        _logger.Info("SpinDataFetcher terminating...");
                        if (_wsClient != null && _wsClient.State == WebSocketState.Open)
                        {
                            await _wsClient.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                            _wsClient.Dispose();
                        }
                        _wsClient = null;
                    }
                    catch (Exception ex)
                    {
                        _logger.Error($"[SpinDataFetcher Terminate Error: ] {ex.Message}");
                    }
                    finally
                    {
                        if (_pingActor != null)
                        {
                            Context.Stop(_pingActor);
                            _pingActor = null;
                        }

                        Self.Tell(PoisonPill.Instance);
                    }
                    break;
                default:
                    break;
            }
        }

        private async Task startFetch()
        {
            /* https://casinoguru-en.com/Dice-of-Magic-slot-play-free */
            try
            {
                var httpClientHandler1 = new HttpClientHandler
                {
                    AllowAutoRedirect = false
                };
                HttpClient httpClient1 = new HttpClient(httpClientHandler1);
                var url = $"https://api-prod.infingame.com/eg-launch/leonbets/prod?gameName={_gameUrl}&key=DemoUser_EGS_MS_INFINGAME_EGT&country=RUS&demo=true&shell=request&language=en&segment=desktop";
                HttpResponseMessage message = await httpClient1.GetAsync(url);
                string gameLaunchTokenUrl = "";
                if(message.StatusCode == HttpStatusCode.Redirect || message.StatusCode == HttpStatusCode.MovedPermanently || message.StatusCode == HttpStatusCode.RedirectKeepVerb || message.StatusCode == HttpStatusCode.RedirectMethod)
                {
                    if (message.Headers.Location != null) 
                    { 
                        gameLaunchTokenUrl = message.Headers.Location.ToString();
                        _logger.Info($"Redirect Location: {gameLaunchTokenUrl}");
                    }
                } else
                {
                    _logger.Error($"[startFetch Error]: {message.StatusCode}");
                    return;
                }
                var httpClientHandler2 = new HttpClientHandler
                {
                    AllowAutoRedirect = true
                };
                HttpClient httpClient2 = new HttpClient(httpClientHandler2);
                httpClient2.DefaultRequestHeaders.Pragma.ParseAdd("no-cache");
                httpClient2.DefaultRequestHeaders.CacheControl = new System.Net.Http.Headers.CacheControlHeaderValue
                {
                    NoCache = true
                };
                //httpClient2.DefaultRequestHeaders.UserAgent.ParseAdd("Chrome/138.0.0.0 Safari/537.36");
                httpClient2.DefaultRequestHeaders.Referrer = new Uri("https://modelplat.com/");
                httpClient2.DefaultRequestHeaders.Add("Sec-Fetch-Site", "cross-site");
                httpClient2.DefaultRequestHeaders.Add("Sec-Fetch-Dest", "iframe");
                httpClient2.DefaultRequestHeaders.Add("Sec-Fetch-Storage-Access", "active");

                HttpResponseMessage gameLaunchUrlMessage = await httpClient2.GetAsync(gameLaunchTokenUrl);

                if (gameLaunchUrlMessage.IsSuccessStatusCode)
                {
                    string xmlContent = await gameLaunchUrlMessage.Content.ReadAsStringAsync();
                    JObject infoExtracted = ExtractConnectionParamsFromHtml(xmlContent);
                    _connectionParams.platformType = infoExtracted["client"]?.ToString() ?? "";
                    _connectionParams.nsPlayerId = infoExtracted["nsPlayerId"]?.ToString() ?? "";
                    _connectionParams.gameIdentificationNumber = infoExtracted["gameIdentificationNumber"]?.ToString() ?? "";
                    _connectionParams.tcpHost = infoExtracted["tcpHost"]?.ToString() ?? "";
                    _connectionParams.tcpPort = infoExtracted["tcpPort"]?.ToString() ?? "";
                    _connectionParams.tcpProtocol = infoExtracted["tcpProtocol"]?.ToString() ?? "";
                    _connectionParams.sessionKey = infoExtracted["sessionKey"]?.ToString() ?? "";
                    _connectionParams.baseUrl = infoExtracted["baseUrl"]?.ToString() ?? "";
                    _logger.Info($"SessionKey: {_connectionParams.sessionKey}");
                } 
                else
                {
                    _logger.Error($"[startFetch Error]: {gameLaunchUrlMessage.StatusCode}");
                    return;
                }

                await ConnectWebsocket();
            }
            catch (Exception e)
            {
                _logger.Error("[Error occured in startFetch]" + e.Message);
                Self.Tell("restart");
            }
        }

        protected async Task<long> ConnectWebsocket()
        {
            try
            {
                string strWebsocket = string.Format("{0}://{1}/?sessionKey={2}", _connectionParams.tcpProtocol, _connectionParams.tcpHost, _connectionParams.sessionKey);
                _wsClient = new ClientWebSocket();
                
                //_wsClient.Options.AddSubProtocol("json");
                _wsClient.Options.SetRequestHeader("Cache-Control", "no-cache");
                _wsClient.Options.SetRequestHeader("Pragma", "no-cache");
                _wsClient.Options.SetRequestHeader("Origin", "https://free.games.amusnet.io");
                _wsClient.Options.SetRequestHeader("Sec-WebSocket-Extensions", "permessage-deflate; client_max_window_bits");
                //_wsClient.Options.SetRequestHeader("sec-websocket-key", GenerateSecWebSocketKey());

                var cts = new CancellationTokenSource(TimeSpan.FromSeconds(10));
                await _wsClient.ConnectAsync(new Uri(strWebsocket), cts.Token);
                _logger.Info("WebSocket Connection Succession!");
                await SendLoginRequest();

                _ = Task.Run(() => ReceiveLoop());
            }
            catch (Exception e)
            {
                _logger.Error("[Error occured in ConnectWebsocket]" + e.Message);
                Self.Tell("restart");
            }
            return 0;
        }

        protected async Task ReceiveLoop()
        {
            try
            {
                while (_wsClient.State == WebSocketState.Open)
                {
                    ArraySegment<byte> buffer = new ArraySegment<byte>(new byte[8192]);
                    WebSocketReceiveResult result = null;
                    using (var ms = new MemoryStream())
                    {
                        do
                        {
                            result = await _wsClient.ReceiveAsync(buffer, CancellationToken.None);
                            if (result.MessageType == WebSocketMessageType.Close)
                            {
                                _logger.Info("Closed connection: {0}", result.ToString());
                                _self.Tell("restart");
                                await _wsClient.CloseAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                            }
                            else
                            {
                                ms.Write(buffer.Array, buffer.Offset, result.Count);
                            }
                        } while (!result.EndOfMessage);

                        ms.Seek(0, SeekOrigin.Begin);

                        using (var reader = new StreamReader(ms, Encoding.UTF8))
                        {
                            string strResMessage = reader.ReadToEnd();
                            long sessionClose = await ParseMessage(strResMessage);

                            if (sessionClose > 0)
                            {
                                await _wsClient.CloseOutputAsync(WebSocketCloseStatus.NormalClosure, string.Empty, CancellationToken.None);
                                _logger.Info($"closed connection: {result.ToString()}");
                                if (sessionClose == 1000)
                                {
                                    _logger.Info($"Complete: {strResMessage.ToString()}");
                                }
                                _self.Tell("restart");
                            }
                        }
                    }
                }

                _logger.Info("WS Closed");
            }
            catch (Exception e)
            {
                _logger.Error("[Error occured in ConnectWebsocket]" + e.Message);
                _self.Tell("restart");
            }
        }

        protected async Task<long> ParseMessage(string msg) 
        {
            long sessionClose = 0;
            JObject json = JObject.Parse(msg);
            
            if(_pingActor != null)
                _pingActor.Tell(new LastTickUpdate { timestamp = long.TryParse(json["eventTimestamp"]?.ToString() ?? "0", out var res) ? res : 0 });

            if(json.ContainsKey("reason"))
            {
                sessionClose = 1000;
                return sessionClose;
            }

            if((json["msg"]?.ToString() ?? "") == Message.SUCCESS)
            {
                switch(json["command"]?.ToString() ?? "")
                {
                    case Command.PING:
                    case Command.JACKPOT_WON:
                        return sessionClose;
                    case Command.LOGIN:
                        InitPrefixMessageId(json["playerIdToken"]?.ToString() ?? "");
                        await SendSubscribeRequest();
                        return sessionClose;
                    case Command.SUBSCRIBE:
                        await SendSettingRequest();
                        return sessionClose;
                    case Command.SETTINGS:
                        _self.Tell(new StartPing());
                        _logger.Info($"[SpinDataFetcher: CreatePingActor] {DateTime.Now}");
                        await SendBetRequest();
                        return sessionClose;
                    case Command.BET:
                        await HandleBetResponse(json);
                        return sessionClose;
                    default:
                        _logger.Error($"[Unknown State Captured: {json.ToString(Formatting.None)}]");
                        return sessionClose;
                }
            }
            else
            {
                _logger.Error($"Msg is not success: {json.ToString(Formatting.None)}");
            }

            return sessionClose;
        }

        protected async Task HandleBetResponse(JObject json)
        {
            /** 
             * Handle for Fetching Spin Data
             */
            _gameNumber = json["gameNumber"]?.ToString() ?? "";

            if ((JObject.Parse(json["complex"]?.ToString() ?? "")["gameCommand"]?.ToString() ?? "") != GameCommand.COLLECT)
                await Task.Delay(500);

            switch (json["state"]?.ToString() ?? "")
            {
                case BetResponseState.IDLE:
                    if (_freespinTracer.isActive)
                    {
                        _freespinTracer.info.Add(ExtractDataFromJson(json));

                        SpinData spinData = new SpinData();
                        spinData.spintype = 100;
                        spinData.odd = double.Parse(json["winAmount"]?.ToString() ?? "0") / _betAmount;
                        spinData.data = _freespinTracer.info.Join("ÿ");
                        SpinDataQueue.Instance.InsertSpinDataToQueue(spinData);

                        _logger.Info($"[freespin]: odd -> {spinData.odd}, data -> {spinData.data}");

                        _freespinTracer.isActive = false; 
                        _freespinTracer.info.Clear();
                    }
                    else
                    {
                        if ((JObject.Parse(json["complex"]?.ToString() ?? "")["gameCommand"]?.ToString() ?? "") != GameCommand.COLLECT)
                        {
                            var data = ExtractDataFromJson(json);
                            SpinData spinData = new SpinData();
                            spinData.spintype = 0;
                            spinData.odd = double.Parse(json["winAmount"]?.ToString() ?? "0") / _betAmount;
                            spinData.data = data;

                            SpinDataQueue.Instance.InsertSpinDataToQueue(spinData);

                            _logger.Info($"[idle]: odd -> {spinData.odd}, data -> {spinData.data}");
                        }
                    }

                    await SendBetRequest();
                    break;
                case BetResponseState.GAMBLE:
                    if (_freespinTracer.isActive)
                    {
                        _freespinTracer.info.Add(ExtractDataFromJson(json));

                        SpinData spinData = new SpinData();
                        spinData.spintype = 100;
                        spinData.odd = double.Parse(json["winAmount"]?.ToString() ?? "0") / _betAmount;
                        spinData.data = _freespinTracer.info.Join("ÿ");
                        SpinDataQueue.Instance.InsertSpinDataToQueue(spinData);

                        _logger.Info($"[freespin]: odd -> {spinData.odd}, data -> {spinData.data}");

                        _freespinTracer.isActive = false;
                        _freespinTracer.info.Clear();
                    }
                    else
                    {
                        var data = ExtractDataFromJson(json);

                        SpinData spinData = new SpinData();
                        spinData.spintype = 0;
                        spinData.odd = double.Parse(json["winAmount"]?.ToString() ?? "0") / _betAmount;
                        spinData.data = data;

                        SpinDataQueue.Instance.InsertSpinDataToQueue(spinData);

                        _logger.Info($"[gamble]: odd -> {spinData.odd}, data -> {spinData.data}");
                    }

                    await SendCollectRequest();
                    break;
                case BetResponseState.FREESPIN:
                    if (!_freespinTracer.isActive)
                    {
                        _freespinTracer.isActive = true;
                        _freespinTracer.info.Clear();
                    }

                    _freespinTracer.info.Add(ExtractDataFromJson(json));

                    await SendBetRequest();
                    break;
                default:
                    _logger.Error($"[Unknown BetResponseState Captured: {json.ToString(Formatting.None)}]");
                    break;
            }
        }

        protected async Task<bool> SendBetRequest()
        {
            var packet = new RequestPacket
            {
                command = Command.BET,
                gameIdentificationNumber = _connectionParams.gameIdentificationNumber,
                qName = string.Format("jServer.{0}.{1}.{2}", _gameType, Command.BET, GameCommand.BET),
                bet = new RequestPacket.BetField
                {
                    bet = _betAmount,
                    betMultiplier = 1,
                    bonus = false,
                    gameCommand = GameCommand.BET,
                    featureId = 0,
                },
                gameNumber = _gameNumber,
                sessionKey = _connectionParams.sessionKey,
                messageId = (string.Format("r-r_{0}", CreateMessageId())),
            };
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        protected async Task<bool> SendCollectRequest()
        {
            var packet = new RequestPacket
            {
                command = Command.BET,
                gameIdentificationNumber = _connectionParams.gameIdentificationNumber,
                qName = string.Format("jServer.{0}.{1}.{2}", _gameType, Command.BET, GameCommand.COLLECT),
                bet = new RequestPacket.BetField
                {
                    gameCommand = GameCommand.COLLECT,
                },
                gameNumber = _gameNumber,
                sessionKey = _connectionParams.sessionKey,
                messageId = (string.Format("r-r_{0}", CreateMessageId())),
            };
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        protected async Task<bool> SendLoginRequest()
        {
            var packet = new RequestPacket
            {
                command = Command.LOGIN,
                platformType = _connectionParams.platformType,
                gameIdentificationNumber = _connectionParams.gameIdentificationNumber,
                qName = string.Format("jServer.gameManager.{0}", Command.LOGIN),
                sessionKey = _connectionParams.sessionKey,
                messageId = (string.Format("r-r_{0}", CreateMessageId())),
            };
            _logger.Info($"[LoginRequest]: {JsonConvert.SerializeObject(packet)}");
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        protected async Task<bool> SendSubscribeRequest()
        {
            var packet = new RequestPacket
            {
                command = Command.SUBSCRIBE,
                gameIdentificationNumber = _connectionParams.gameIdentificationNumber,
                qName = string.Format("jServer.{0}.{1}", _gameType, Command.SUBSCRIBE),
                gameNumber = "-1",
                sessionKey = _connectionParams.sessionKey,
                messageId = (string.Format("r-r_{0}", CreateMessageId())),
            };
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        protected async Task<bool> SendSettingRequest()
        {
            var packet = new RequestPacket
            {
                command = Command.SETTINGS,
                gameIdentificationNumber = _connectionParams.gameIdentificationNumber,
                qName = string.Format("jServer.{0}.{1}", _gameType, Command.SETTINGS),
                gameNumber = "-1",
                sessionKey = _connectionParams.sessionKey,
                messageId = (string.Format("r-r_{0}", CreateMessageId())),
            };
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        protected async Task<bool> SendPing()
        {
            var packet = new RequestPacket
            {
                command = Command.PING,
                qName = string.Format("jServer.gameManager.{0}", Command.PING),
                sessionKey = _connectionParams.sessionKey,
                messageId = string.Format("r-r_{0}", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()),
            };
            return await SendPacket(_wsClient, JsonConvert.SerializeObject(packet), CancellationToken.None);
        }

        private readonly SemaphoreSlim _sendLock = new SemaphoreSlim(1, 1);
        public async Task<bool> SendPacket(ClientWebSocket ws, String data, CancellationToken cancellation)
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

        private JObject ExtractConnectionParamsFromHtml(string html)
        {
            string pattern = @"var\s+connectionParams\s*=\s*({.*?});";
            var regex = new Regex(pattern, RegexOptions.Singleline);

            Match match = regex.Match(html);
            if (match.Success)
            {
                try
                {
                    var jsonObject = JObject.Parse(match.Groups[1].Value);

                    return jsonObject;
                }
                catch (Exception e) {
                    _logger.Error("[ExtractTokenFromHtml Error Parsing JSON: ] " + e.Message);
                    return null;
                };
            } else
            {
                _logger.Error("[ExtractTokenFromHtml]: POPClientConfig not found.");
                return null;
            }
        }

        private string Uu(string r)
        {
            var bytes = Convert.FromBase64String(r);
            var raw = Encoding.UTF8.GetString(bytes);

            var percentEncoded = Regex.Replace(raw, ".", m =>
            {
                var ch = m.Value[0];
                var hex = ((int)ch).ToString("X2");
                return "%" + hex;
            });

            return Uri.UnescapeDataString(percentEncoded);
        }

        private string Fu(string r)
        {
            var a = r.Replace('-', '+').Replace('_', '/');

            switch (a.Length % 4)
            {
                case 0: break;
                case 2: a += "=="; break;
                case 3: a += "="; break;
                default: throw new Exception("base64 string is not of the correct length");
            }

            try
            {
                return Uu(a);
            }
            catch
            {
                var bytes = Convert.FromBase64String(a);
                return Encoding.UTF8.GetString(bytes);
            }
        }
        private string ComputeSha1(string input)
        {
            using (SHA1 sha1 = SHA1.Create())
            {
                var bytes = Encoding.UTF8.GetBytes(input);
                var hashBytes = sha1.ComputeHash(bytes);
                var sb = new StringBuilder();
                foreach (var b in hashBytes)
                {
                    sb.Append(b.ToString("x2"));
                }
                return sb.ToString();
            }
        }

        private void InitPrefixMessageId(string playerIdToken)
        {
            try
            {
                string str = playerIdToken.Split('.')[1];
                str = Fu(str);
                JObject json = JObject.Parse(str);
                _prefixMessageId = string.Format("{0}_{1}", json["portalUid"]?.ToString() ?? "", json["playerUid"]?.ToString() ?? "");
            }
            catch (Exception e)
            {
                _logger.Error($"[InitPrefixMessageId Error Occured]: {e.ToString()}");
            }
        }

        private string CreateMessageId()
        {
            this._messageIdCounter += 1;
            string timestamp = string.Format("{0}_{1}", DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(), _messageIdCounter);
            return _prefixMessageId != "" ? string.Format("{0}_{1}", _prefixMessageId, timestamp) : ComputeSha1(string.Format("{0}_{1}", _randomer.NextDouble(), timestamp));
        }

        private string ExtractDataFromJson(JObject json)
        {
            var newJson = new JObject
            {
                ["complex"] = json["complex"],
                ["state"] = json["state"],
                ["winAmount"] = json["winAmount"],
            };
            if (json["pendingWinResult"] != null)
                newJson["pendingWinResult"] = json["pendingWinResult"];
            return newJson.ToString(Formatting.None);
        }
    }

    public class RequestPacket
    {
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string command { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string platformType { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string gameIdentificationNumber { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string qName { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string gameNumber { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string sessionKey { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public string messageId { get; set; }
        [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
        public BetField bet { get; set; }

        public class BetField
        {
            [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
            public int? bet { get; set; }
            [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
            public int? betMultiplier { get; set; }
            [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
            public bool? bonus { get; set; }
            [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
            public string gameCommand { get; set; }
            [JsonProperty(NullValueHandling = NullValueHandling.Ignore)]
            public int? featureId { get; set; }
        }
    }

    public class ConnectionParams 
    { 
        public string platformType { get; set; }
        public string nsPlayerId { get; set; }
        public string gameIdentificationNumber { get; set; }
        public string tcpHost { get; set; }
        public string tcpPort { get; set; }
        public string tcpProtocol { get; set; }
        public string sessionKey { get; set; }
        public string baseUrl { get; set; }
    }

    public static class Command
    {
        public const string LOGIN = "login";
        public const string PING = "ping";
        public const string SETTINGS = "settings";
        public const string SUBSCRIBE = "subscribe";
        public const string UNSUBSCRIBE = "unsubscribe";
        public const string SUBSCRIBE_REMOTE_GAME = "subscribe_game";
        public const string UNSUBSCRIBE_REMOTE_GAME = "unsubscribe_game";
        public const string BET = "bet"; 
        public const string EVENT = "event";
        public const string CONFIG = "config";
        public const string FEED = "feed";
        public const string INIT_REMOTE_GAME = "init_game"; 
        public const string SETTINGS_UPDATE = "settings_update";
        public const string JACKPOT_WON = "jackpot_won";
        public const string JACKPOT = "jackpot";
    }

    public static class Message
    {
        public const string SUCCESS = "success";
        public const string FAILURE = "failure";
        public const string IP_BLOCKED = "ipBlocked";
        public const string SESSION_TIMEOUT = "sessionTimeout";
        public const string SESSION_OVERRIDE = "override";
        public const string RECONNECTING = "reconnecting";
        public const string CONNECTION_CLOSED = "connectionClosed";
        public const string MAINTENANCE = "maintenance";
        public const string MAINTENANCE_CONNECTION_CLOSED = "maintenanceConnectionClosed";
        public const string SHUTDOWN = "shutdown";
        public const string INSUFFICIENT_FUNDS = "insufficientFunds";
        public const string GAME_FILTERED = "gameFiltered";
    }

    public static class GameCommand
    {
        public const string BET = "bet";
        public const string COLLECT = "collect";

    }

    public static class BetResponseState
    {
        public const string IDLE = "idle";
        public const string GAMBLE = "gamble";
        public const string FREESPIN = "freespin";
    }

    public class FreespinTracer
    {
        public bool isActive = false;
        public List<string> info = new List<string>();
    }
}
