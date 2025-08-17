(function (me, Le) {
  typeof exports == "object" && typeof module < "u"
    ? Le(exports, require("bottlejs"), require("@egt/egt-library"))
    : typeof define == "function" && define.amd
    ? define(["exports", "bottlejs", "@egt/egt-library"], Le)
    : ((me = typeof globalThis < "u" ? globalThis : me || self),
      Le((me.GamePlatform = {}), me.Bottle, me.egtLibrary));
})(this, function (me, Le, q) {
  "use strict";
  var zT = Object.defineProperty;
  var YT = (me, Le, q) =>
    Le in me
      ? zT(me, Le, { enumerable: !0, configurable: !0, writable: !0, value: q })
      : (me[Le] = q);
  var u = (me, Le, q) => YT(me, typeof Le != "symbol" ? Le + "" : Le, q);
  var qe, ar;
  const Y = q.EventEmitter.handlerPrefix;
  class p {}
  u(p, "SOCKET_OPENED", `${Y}SocketOpened`),
    u(p, "SOCKET_CLOSED", `${Y}SocketClosed`),
    u(p, "RECONNECTING", `${Y}reconnecting`),
    u(p, "CONNECTION_CRASHED", `${Y}connectionCrashed`),
    u(p, "RESPONSE_RECEIVED", `${Y}ResponseReceived`),
    u(p, "EVENT_RECEIVED", `${Y}EventReceived`),
    u(p, "REQUEST_TIMED_OUT", `${Y}RequestTimedOut`),
    u(p, "TOGGLE_FAV_GAME", `${Y}ToggleFavGame`),
    u(p, "UPDATE_GAME_LIST", `${Y}UpdateGameList`),
    u(p, "GAME_AUTHENTICATION_FAILED", `${Y}GameAuthenticationFailed`),
    u(p, "FAVORITES_TOGGLE_FAILED", `${Y}FavoritesToggleFailed`),
    u(p, "POP_UP_OPENED", `${Y}PopUpOpened`),
    u(p, "POP_UP_CLOSED", `${Y}PopUpClosed`),
    u(p, "RESPONSIBLE_GAMING_STARTED", `${Y}ResponsibleGamingStarted`),
    u(p, "RESPONSIBLE_GAMING_ENDED", `${Y}ResponsibleGamingEnded`),
    u(p, "FULLSCREEN_CHANGED", `${Y}FullscreenChanged`),
    u(p, "REQUEST_FULLSCREEN_WANTED", `${Y}RequestFullscreenWanted`),
    u(p, "CANCEL_FULLSCREEN_WANTED", `${Y}CancelFullscreenWanted`),
    u(p, "GAME_REQUEST_TIMED_OUT", `${Y}GameRequestTimedOut`),
    u(p, "INVALID_GAME_RESPONSE_RECEIVED", `${Y}InvalidGameResponseReceived`),
    u(p, "GAME_INCORRECTLY_CONFIGURED", `${Y}GameIncorrectlyConfigured`),
    u(p, "IFRAME_LOADING_TIMED_OUT", `${Y}IframeLoadingTimedOut`),
    u(p, "ENGINE_EVENT_RECEIVED", `${Y}EngineEventReceived`),
    u(p, "INTEGRATED_PROGRESS", `${Y}IntegratedProgress`),
    u(p, "GAME_READY", `${Y}GameReady`),
    u(p, "SOUND_TOGGLED", `${Y}SoundToggled`),
    u(p, "OPERATOR_NOTIFICATION_RECEIVED", `${Y}OperatorNotificationReceived`),
    u(p, "LOADING_VIDEO_ENDED", `${Y}loadingVideoEnded`),
    u(p, "PAYTABLE_CONFIRMED", `${Y}PaytableConfirmed`),
    u(
      p,
      "INFORM_OPERATOR_FOR_FULLSCREEN_CHANGE",
      `${Y}InformOperatorForFullscreenChange`
    ),
    u(
      p,
      "REQUEST_FULLSCREEN_FROM_OPERATOR",
      `${Y}RequestFullscreenFromOperator`
    ),
    u(
      p,
      "REQUEST_CANCEL_FULLSCREEN_FROM_OPERATOR",
      `${Y}RequestCancelFullscreenFromOperator`
    ),
    u(p, "BALANCE_UPDATED", `${Y}BalanceUpdated`),
    u(p, "COLLECT_WIN", `${Y}CollectWin`);
  class An extends Error {}
  An.prototype.name = "InvalidTokenError";
  function Uc(r) {
    return decodeURIComponent(
      atob(r).replace(/(.)/g, (a, t) => {
        let s = t.charCodeAt(0).toString(16).toUpperCase();
        return s.length < 2 && (s = "0" + s), "%" + s;
      })
    );
  }
  function Fc(r) {
    let a = r.replace(/-/g, "+").replace(/_/g, "/");
    switch (a.length % 4) {
      case 0:
        break;
      case 2:
        a += "==";
        break;
      case 3:
        a += "=";
        break;
      default:
        throw new Error("base64 string is not of the correct length");
    }
    try {
      return Uc(a);
    } catch {
      return atob(a);
    }
  }
  function kc(r, a) {
    if (typeof r != "string")
      throw new An("Invalid token specified: must be a string");
    a || (a = {});
    const t = a.header === !0 ? 0 : 1,
      s = r.split(".")[t];
    if (typeof s != "string")
      throw new An(`Invalid token specified: missing part #${t + 1}`);
    let l;
    try {
      l = Fc(s);
    } catch (d) {
      throw new An(
        `Invalid token specified: invalid base64 for part #${t + 1} (${
          d.message
        })`
      );
    }
    try {
      return JSON.parse(l);
    } catch (d) {
      throw new An(
        `Invalid token specified: invalid json for part #${t + 1} (${
          d.message
        })`
      );
    }
  }
  const { hash: Wc } = window.sha1,
    rn = class rn {
      static initPrefix(a) {
        const { playerUid: t, portalUid: s } = kc(a);
        this._prefix = `${s}_${t}`;
      }
      static create() {
        rn._counter += 1;
        const t = `${new Date().getTime()}_${rn._counter}`;
        return this._prefix
          ? `${this._prefix}_${t}`
          : Wc(`${Math.random()}_${t}`);
      }
    };
  u(rn, "_counter", 0), u(rn, "_prefix", "");
  let tn = rn;
  class I {}
  u(I, "COMMAND_LOGIN", "login"),
    u(I, "COMMAND_SETTINGS", "settings"),
    u(I, "COMMAND_SUBSCRIBE", "subscribe"),
    u(I, "COMMAND_UNSUBSCRIBE", "unsubscribe"),
    u(I, "COMMAND_SUBSCRIBE_REMOTE_GAME", "subscribe_game"),
    u(I, "COMMAND_UNSUBSCRIBE_REMOTE_GAME", "unsubscribe_game"),
    u(I, "COMMAND_BET", "bet"),
    u(I, "COMMAND_EVENT", "event"),
    u(I, "COMMAND_CONFIG", "config"),
    u(I, "COMMAND_FEED", "feed"),
    u(I, "COMMAND_INIT_REMOTE_GAME", "init_game"),
    u(I, "COMMAND_SETTINGS_UPDATE", "settings_update"),
    u(I, "COMMAND_JACKPOT_WON", "jackpot_won"),
    u(I, "GAME_COMMAND_JACKPOT", "jackpot"),
    u(I, "MSG_SUCCESS", "success"),
    u(I, "MSG_FAILURE", "failure"),
    u(I, "MSG_IP_BLOCKED", "ipBlocked"),
    u(I, "MSG_SESSION_TIMEOUT", "sessionTimeout"),
    u(I, "MSG_SESSION_OVERRIDE", "override"),
    u(I, "MSG_CONNECTION_CLOSED", "connectionClosed"),
    u(I, "MSG_RECONNECTING", "reconnecting"),
    u(I, "MSG_MAINTENANCE", "maintenance"),
    u(I, "MSG_MAINTENANCE_CONNECTION_CLOSED", "maintenanceConnectionClosed"),
    u(I, "MSG_SHUTDOWN", "shutdown"),
    u(I, "MSG_INSUFFICIENT_FUNDS", "insufficientFunds"),
    u(I, "MSG_GAME_FILTERED", "gameFiltered"),
    u(I, "NO_JACKPOT", "NoJackpot"),
    u(I, "HISTORY", "history"),
    u(I, "STATISTICS", "statistics"),
    u(I, "STATUS_BONUS_ERROR", "bonusError"),
    u(I, "INCORRECTLY_CONFIGURED_GAME", "incorrectlyConfiguredGame");
  class Je {
    static adaptToLegacyData(a, { hasRemoteJackpots: t, login: s } = {}) {
      const l = a == null ? void 0 : a.command;
      let d = Je.adaptRemoteGameData(a);
      return (
        Je.shouldApplyMaxCap(s, a) &&
          ((d == null ? void 0 : d.command) === "forward" && d.payload
            ? (d.payload = Je.adaptMaxCapData(
                d.payload,
                s == null ? void 0 : s.maxCap,
                l
              ))
            : (d = Je.adaptMaxCapData(d, s == null ? void 0 : s.maxCap, l))),
        (a == null ? void 0 : a.command) === "award_finished" &&
          (d = Je.adaptAwardData(d)),
        t && (d = Je.adaptRemoteJackpotData(d)),
        !/event|ping/.test(a == null ? void 0 : a.command) &&
          /dev|demo|local/.test(location.host) &&
          console.log(JSON.parse(JSON.stringify(a))),
        d
      );
    }
    static adaptRemoteJackpotData(a) {
      var t;
      return (
        (a == null ? void 0 : a.command) === "bet" &&
          "card" in ((a == null ? void 0 : a.complex) ?? {}) &&
          a != null &&
          a.qName.endsWith(".bet.jackpot") &&
          ((a.complex.card *= 13),
          (a.complex.gameCommand = "jackpot"),
          (a.winAmount = a.complex.winAmount)),
        (a == null ? void 0 : a.command) === "play_jackpot" &&
          ((t = a.complex) == null ? void 0 : t.winAmount) === 0 &&
          (a.winAmount = a.complex.winAmount),
        a
      );
    }
    static adaptAwardData(a) {
      return (
        a.amount && (a.amount = +a.amount),
        a.balance && (a.balance = +a.balance),
        typeof a.payload == "string" && (a.payload = JSON.parse(a.payload)),
        a
      );
    }
    static adaptRemoteGameData(a) {
      if ((a == null ? void 0 : a.command) == I.COMMAND_INIT_REMOTE_GAME) {
        a.command = I.COMMAND_LOGIN;
        const { status: t, gameList: s, ...l } = a;
        return { msg: t, complex: s, ...l };
      }
      if ((a == null ? void 0 : a.command) == I.COMMAND_SUBSCRIBE_REMOTE_GAME) {
        const { status: t, ...s } = a;
        return { msg: t, ...s };
      }
      if ((a == null ? void 0 : a.command) == "forward")
        return Je.getForwardMessage(a);
      if ((a == null ? void 0 : a.command) == "event" && "status" in a) {
        const { status: t, ...s } = a;
        return { reason: t, ...s };
      }
      if ((a == null ? void 0 : a.command) == "jackpot_state") {
        a.command = "event";
        const { jackpotState: t, status: s, ...l } = a;
        return { complex: t, msg: s, feedType: "mlmJackpot", ...l };
      }
      if ("gin" in a && a.gin !== -1) {
        const { gin: t, ...s } = a;
        return { gameIdentificationNumber: t, ...s };
      }
      return a;
    }
    static shouldApplyMaxCap(a, t) {
      return [
        a == null ? void 0 : a.maxCap,
        t == null ? void 0 : t.maxCap,
      ].some(
        (s) =>
          (s == null ? void 0 : s.maxWinAmount) ??
          (s == null ? void 0 : s.maxCapBaseGame) ??
          (s == null ? void 0 : s.maxCapTotalOrAdditionalGame)
      );
    }
    static adaptMaxCapData(a, t, s) {
      var f, M, R, y, D, v;
      let {
        overflowAmount: l = 0,
        totalRemainingOverflowAmount: d = (t == null
          ? void 0
          : t.pendingWinAmount) ?? 0,
      } = a.pendingWinResult ?? {};
      if ((a == null ? void 0 : a.command) === "login" && a.maxCap) {
        const k =
          a.maxCap.maxCapBaseGame ?? a.maxCap.maxCapTotalOrAdditionalGame;
        k && (a.maxCap.maxWinAmount = k),
          d && (a.maxCap.pendingWinAmount = d),
          (t = a.maxCap);
      }
      if (
        ((a == null ? void 0 : a.command) === "settings" &&
          t != null &&
          t.maxWinAmount &&
          (a.complex.maxWinAmount = t.maxWinAmount),
        (a == null ? void 0 : a.command) === "subscribe" &&
          t != null &&
          t.pendingWinAmount &&
          (a.complex.currentState.pendingWinAmount = t.pendingWinAmount),
        (a == null ? void 0 : a.command) === "subscribe" &&
          ((M = (f = a.complex) == null ? void 0 : f.currentState) == null
            ? void 0
            : M.winAmount) > t.maxWinAmount)
      ) {
        const { currentState: k } = a.complex,
          { mysteryAmount: $ = 0 } = a.pendingWinResult ?? {};
        k.state === "idle" && d === 0
          ? (k.winAmount = 0)
          : ((l = k.winAmount - t.maxWinAmount),
            (d += l),
            (k.winAmount += $ - l)),
          Je.adaptMaxCapCurrentState(k, l, $, d);
      }
      if (t && /init_game|subscribe_game/.test(s)) {
        const { settings: k, states: $ } = a;
        t.maxWinAmount &&
          k != null &&
          k.gameSettings &&
          (k.gameSettings.maxWinAmount = t.maxWinAmount),
          t.pendingWinAmount &&
            $ != null &&
            $.gameState &&
            ($.gameState.pendingWinAmount = t.pendingWinAmount),
          t.maxWinAmount &&
            (R = $ == null ? void 0 : $.gameState) != null &&
            R.winAmount &&
            ($.gameState.winAmount = Math.min(
              $.gameState.winAmount,
              t.maxWinAmount
            ));
      }
      if (
        t &&
        [
          a == null ? void 0 : a.command,
          (y = a == null ? void 0 : a.complex) == null ? void 0 : y.gameCommand,
        ].some((k) => /bet|collect|jackpot|freespin|gamble/i.test(k))
      ) {
        const { mysteryAmount: k = 0 } = a.pendingWinResult ?? {};
        a.winAmount >= 0 &&
          (!l &&
            a.winAmount > t.maxWinAmount &&
            !/jackpot/i.test(
              (D = a.complex) == null ? void 0 : D.gameCommand
            ) &&
            ((l = a.winAmount - t.maxWinAmount), (d += l)),
          (a.winAmount += k - l)),
          ((v = a.complex) == null ? void 0 : v.winAmount) > 0 &&
            (a.complex.winAmount -= l),
          a.pendingWinResult && (t.pendingWinAmount = d),
          Je.adaptMaxCapCurrentState(a.complex, l, k, d);
      }
      return a;
    }
    static adaptMaxCapCurrentState(a, t, s, l) {
      a &&
        (t && ((a.showLinesWin = !1), (a.showcardWins = !1)),
        (a.mysteryWinAmount = s > 0),
        (a.pendingWinAmount = l));
    }
    static getForwardMessage({ status: a, ...t }) {
      const {
        transferMessage: s,
        errorString: l,
        balance: d,
        totalBet: f,
        totalWin: M,
        playTime: R,
      } = t.payload ?? {};
      return s && s !== "success"
        ? { msg: s, balance: d, totalBet: f, totalWin: M, playTime: R, ...t }
        : l
        ? { msg: l, ...t }
        : { msg: a, ...t };
    }
  }
  const Ke = class Ke {
    constructor(a, t, s) {
      u(this, "onclose");
      u(this, "onerror");
      u(this, "onmessage");
      u(this, "onopen");
      u(this, "onlostconnection");
      u(this, "_worker");
      u(this, "_websocket");
      u(this, "_lastResponseTime");
      u(this, "_intervalId");
      u(this, "_isOpen", !1);
      if (window.Worker && !t) this.initWorker(a, s);
      else {
        try {
          this._websocket = new WebSocket(a, s);
        } catch {
          setTimeout(() => {
            var d;
            (d = this.onerror) == null || d.call(this);
          }, 0);
          return;
        }
        this.addWebsocketListeners();
      }
    }
    get isOpen() {
      return this._isOpen;
    }
    send(a) {
      var t, s;
      (t = this._websocket) == null || t.send(a),
        (s = this._worker) == null ||
          s.postMessage({ command: "send", data: a });
    }
    close() {
      var a, t;
      this.stopPing(),
        (a = this._websocket) == null || a.close(),
        (t = this._worker) == null || t.postMessage({ command: "close" });
    }
    startPing(a) {
      this._websocket
        ? (this._intervalId = setInterval(() => {
            var s;
            const t = Date.now() - this._lastResponseTime;
            t > Ke.LOST_CONNECTION_INTERVAL
              ? ((s = this.onlostconnection) == null || s.call(this),
                this.stopPing())
              : t > Ke.PING_INTERVAL && this.sendPing(a);
          }, Ke.PING_TICK_INTERVAL))
        : this._worker.postMessage({
            command: "startPing",
            data: {
              sessionKey: a,
              pingTickInterval: Ke.PING_TICK_INTERVAL,
              pingInterval: Ke.PING_INTERVAL,
              lostConnectionInterval: Ke.LOST_CONNECTION_INTERVAL,
            },
          });
    }
    updateLastResponseTime() {
      var a;
      (this._lastResponseTime = Date.now()),
        (a = this._worker) == null ||
          a.postMessage({ command: "updateLastResponseTime" });
    }
    initWorker(a, t) {
      const s = this.workerFunction
          .toString()
          .replace(/[^\{]*\{([\s\S]*)\}/, "$1"),
        l = new Blob([s], { type: "text/javascript" });
      (this._worker = new Worker(URL.createObjectURL(l))),
        (this._worker.onmessage = (d) => {
          this.onWorkerMessage(d);
        }),
        this._worker.postMessage({
          command: "initSocket",
          data: { url: a, protocols: t },
        });
    }
    addWebsocketListeners() {
      (this._websocket.onclose = (a) => {
        var t;
        this.stopPing(),
          (t = this.onclose) == null ||
            t.call(this, {
              code: a.code,
              reason: a.reason,
              wasClean: a.wasClean,
            });
      }),
        (this._websocket.onerror = () => {
          var a;
          (a = this.onerror) == null || a.call(this);
        }),
        (this._websocket.onmessage = (a) => {
          var t;
          (a.data === "pong" || JSON.parse(a.data).command === "ping") &&
            this.updateLastResponseTime(),
            (t = this.onmessage) == null || t.call(this, a.data);
        }),
        (this._websocket.onopen = () => {
          var a;
          (this._isOpen = !0), (a = this.onopen) == null || a.call(this);
        });
    }
    stopPing() {
      this._websocket
        ? clearInterval(this._intervalId)
        : this._worker.postMessage({ command: "stopPing" });
    }
    sendPing(a) {
      a
        ? this._websocket.send(
            JSON.stringify({
              command: "ping",
              qName: "jServer.gameManager.ping",
              sessionKey: a,
              messageId: `r-r_${Date.now()}`,
            })
          )
        : this._websocket.send("ping");
    }
    onWorkerMessage(a) {
      var l, d, f, M, R;
      const { command: t, data: s } = a.data;
      t === "onclose"
        ? (l = this.onclose) == null || l.call(this, s)
        : t === "onerror"
        ? (d = this.onerror) == null || d.call(this)
        : t === "onmessage"
        ? (f = this.onmessage) == null || f.call(this, s)
        : t === "onopen"
        ? ((this._isOpen = !0), (M = this.onopen) == null || M.call(this))
        : t === "onlostconnection" &&
          ((R = this.onlostconnection) == null || R.call(this));
    }
    workerFunction() {
      let a, t, s;
      function l() {
        clearInterval(s);
      }
      function d() {
        t = Date.now();
      }
      function f(y, D) {
        try {
          a = new WebSocket(y, D);
        } catch {
          console.log("init onerror"), postMessage({ command: "onerror" });
          return;
        }
        (a.onclose = (v) => {
          l(),
            postMessage({
              command: "onclose",
              data: { code: v.code, reason: v.reason, wasClean: v.wasClean },
            });
        }),
          (a.onerror = () => {
            postMessage({ command: "onerror" });
          }),
          (a.onmessage = (v) => {
            (v.data === "pong" || JSON.parse(v.data).command === "ping") && d(),
              postMessage({ command: "onmessage", data: v.data });
          }),
          (a.onopen = () => {
            postMessage({ command: "onopen" });
          });
      }
      function M(y) {
        y
          ? a.send(
              JSON.stringify({
                command: "ping",
                qName: "jServer.gameManager.ping",
                sessionKey: y,
                messageId: `r-r_${Date.now()}`,
              })
            )
          : a.send("ping");
      }
      function R(y) {
        s = setInterval(() => {
          const D = Date.now() - t;
          D > y.lostConnectionInterval
            ? (postMessage({ command: "onlostconnection" }), l())
            : D > y.pingInterval && M(y.sessionKey);
        }, y.pingTickInterval);
      }
      onmessage = (y) => {
        const { command: D, data: v } = y.data;
        D === "initSocket"
          ? f(v.url, v.protocols)
          : D === "startPing"
          ? R(v)
          : D === "stopPing"
          ? l()
          : D === "close"
          ? a.close()
          : D === "send"
          ? a.send(v)
          : D === "updateLastResponseTime" && d();
      };
    }
  };
  u(Ke, "PING_TICK_INTERVAL", 5 * 1e3),
    u(Ke, "PING_INTERVAL", 4 * 1e3),
    u(Ke, "LOST_CONNECTION_INTERVAL", 20 * 1e3),
    u(Ke, "RECONNECT_INTERVAL", 0.5 * 1e3);
  let nn = Ke;
  const _s = JSON.parse(
      '{"ActionMoneySlot":{"gins":[],"pixiVersion":"v4"},"UpscaleActionMoneySlot":{"gins":[518,839,851,876],"hasSeparateConfig":true},"AlohaPartySlot":{"gins":[]},"UpscaleAlohaPartySlot":{"gins":[884],"hasSeparateConfig":true},"UpscaleArtOfGoldSlot":{"gins":[449,5145],"pixiVersion":"v5","hasSeparateConfig":true},"JackpotLinkArtOfGoldSlot":{"gins":[8006,8020],"hasSeparateConfig":true,"communicationProxy":"RemoteSlotCommunicationProxy"},"UpscaleAztecForestSlot":{"gins":[443,5148,457],"hasSeparateConfig":true},"BaseSlot":{"gins":[],"shouldUseCacheTimestamp":true},"SingleBaseSlot":{"gins":[]},"UpscaleBaseSlot":{"gins":[801,806,804,5140,802,803,529,5127,530,5136,533,548,5134,810,546,5139,532,847,854,544,849,814,882,527,5130,528,408,812,865,846,502,836,813,850,880,898,805,5131,506,829,514,501,811,562,579,509,560,406,563,564,569,861,536,400,537,570,578,845,20224,893,553,522,807,842,20215,856,521,885,513,886,863,505,535,815,831,5132,897,855,809,859,547,895,889,512,879,826,899,848,549,821,808,589,615,616,607,624,410,427,428,5146,441,5147,458,462,433,638,5086,5087,5088,5089,401,444,627,456,619,463,430,451,485,608,620,492,606,609,610,5070,625,5154,480,5152],"hasSeparateConfig":true},"SpicyPricySlot":{"gins":[453]},"ShiningMineSlot":{"gins":[],"pixiVersion":"v5","communicationProxy":"RemoteSlotCommunicationProxy"},"ShiningCrownBuyBonusSlot":{"gins":[5000,5128,5083,5082,5084,5085],"pixiVersion":"v5","hasSeparateConfig":true},"FlamingHotSixReelsSlot":{"gins":[]},"UpscaleFlamingHotSixReelsSlot":{"gins":[432],"hasSeparateConfig":true},"UpscaleMightySpartaSlot":{"gins":[404],"paytable":"coins","hasSeparateConfig":true},"UpscaleBlueOceansSlot":{"gins":[594],"hasSeparateConfig":true},"UpscaleBraveCatSlot":{"gins":[525],"hasSeparateConfig":true},"UpscaleSecretsOfCairoSlot":{"gins":[],"pixiVersion":"v5"},"BulkyFruitsSlot":{"gins":[]},"UpscaleBulkyFruitsSlot":{"gins":[],"paytable":"bulkyFruits","pixiVersion":"v5"},"LegacyBulkyFruitsSlot":{"gins":[],"pixiVersion":"v5","paytable":"bulkyFruits"},"JackpotLinkBulkyFruitsSlot":{"gins":[8004,8005,8011,8016,8018],"hasSeparateConfig":true,"communicationProxy":"RemoteSlotCommunicationProxy"},"UpscaleCavemenAndDinosaursSlot":{"gins":[442,663],"hasSeparateConfig":true},"UpscaleCandyPalaceSlot":{"gins":[405,5143,469,455,621,628],"hasSeparateConfig":true},"CandyPalaceSlot":{"gins":[],"paytable":"candy","betCalculator":"CandyPalace","pixiVersion":"v4","platform":"Mobile","usingSingleCodeBase":true},"GorgonsLuckSlot":{"gins":[482,617],"pixiVersion":"v5"},"UpscaleCascadeSlot":{"gins":[573,5138,558,577,403,828,853,894,612],"hasSeparateConfig":true},"WildGoalsSlot":{"gins":[],"pixiVersion":"v5","shouldUseMobileResolutionOnDesktop":true},"UpscaleWildGoalsSlot":{"gins":[629,641,5069],"hasSeparateConfig":true},"UpscaleCatsRoyalSlot":{"gins":[871],"pixiVersion":"v5","hasSeparateConfig":true},"ChoiceSlot":{"gins":[]},"UpscaleCloverIslandsSlot":{"gins":[459],"hasSeparateConfig":true},"UpscaleChoiceSlot":{"gins":[508,510,576,837,834,872,877,864,832],"hasSeparateConfig":true},"RetroCabaretSlot":{"gins":[]},"UpscaleRetroCabaretSlot":{"gins":[575],"hasSeparateConfig":true},"CoinsSlot":{"gins":[]},"SingleCoinsSlot":{"gins":[]},"LegacyCoinsSlot":{"gins":[],"pixiVersion":"v5"},"UpscaleCoinsSlot":{"gins":[418,465,468,5142,470,5141,483,592,5153,622,636,637],"hasSeparateConfig":true},"UpscaleDancingDeadSlot":{"gins":[437],"hasSeparateConfig":true},"DarkQueenSlot":{"gins":[]},"UpscaleDarkQueenSlot":{"gins":[833,858,590],"hasSeparateConfig":true},"DiamondSlot":{"gins":[]},"UpscaleDiamondSlot":{"gins":[515,516],"hasSeparateConfig":true},"DropsOfWaterSlot":{"gins":[]},"UpscaleDropsOfWaterSlot":{"gins":[425,467],"hasSeparateConfig":true},"ExpandSlot":{"gins":[]},"GoldenFishSlot":{"gins":[488],"pixiVersion":"v5"},"UpscaleExpandSlot":{"gins":[511,817,818,819,820,830,883],"hasSeparateConfig":true},"ExtraSlot":{"gins":[]},"SingleExtraSlot":{"gins":[]},"UpscaleExtraSlot":{"gins":[822,857],"hasSeparateConfig":true},"ExtremeSlot":{"gins":[]},"UpscaleExtremeSlot":{"gins":[568,5129],"hasSeparateConfig":true},"ForestBandSlot":{"gins":[]},"SingleForestBandSlot":{"gins":[]},"UpscaleForestBandSlot":{"gins":[580,835,896],"hasSeparateConfig":true},"UpscaleKamakuraSlot":{"gins":[597],"hasSeparateConfig":true},"GlossyHotSlot":{"gins":[]},"UpscaleGreekFortuneSlot":{"gins":[416],"hasSeparateConfig":true},"GreatSlot":{"gins":[420,555],"paytable":"noScatter","hasSeparateConfig":true},"HotDecoSlot":{"gins":[]},"UpscaleHotDecoSlot":{"gins":[411,5149,439,472],"hasSeparateConfig":true},"JuggleSlot":{"gins":[]},"SingleJuggleSlot":{"gins":[]},"UpscaleJuggleSlot":{"gins":[557],"hasSeparateConfig":true},"BurningKenoEngine":{"gins":[201,208],"platform":"Mobile","gameProxy":"BurningKenoProxy","communicationProxy":"BurningKenoCommunicationProxy","fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"isNonSlotEngine":true},"LegacyBurningKenoEngine":{"gins":[201,208],"platform":"Mobile","gameProxy":"BurningKenoProxy","communicationProxy":"BurningKenoCommunicationProxy","fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"isNonSlotEngine":true},"HotRacingEngine":{"gins":[210],"platform":"Mobile","gameProxy":"HotRacingProxy","communicationProxy":"HotRacingCommunicationProxy","fullHD":true,"pixiVersion":"v5","supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"shouldUseOwnSpineJS":true,"isNonSlotEngine":true},"CrashEngine":{"gins":[211,212,213,214,215,216,218,219],"platform":"Mobile","gameProxy":"HotRacingProxy","communicationProxy":"HotRacingCommunicationProxy","fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"pixiVersion":"v5","isNonSlotEngine":true,"shouldNotUsePixiResolution":true},"KnightsHeartSlot":{"gins":[]},"UpscaleKnightsHeartSlot":{"gins":[574],"hasSeparateConfig":true},"LotteryEngine":{"gins":[200],"platform":"Mobile","gameProxy":"LotteryProxy","communicationProxy":"LotteryCommunicationProxy","fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"isNonSlotEngine":true},"LuckyBuzzSlot":{"gins":[],"pixiVersion":"v4"},"UpscaleLuckyBuzzSlot":{"gins":[504,881],"pixiVersion":"v5","hasSeparateConfig":true},"MagicGuardiansSlot":{"gins":[]},"UpscaleMagicGuardiansSlot":{"gins":[598],"hasSeparateConfig":true},"MagSlot":{"gins":[]},"SingleMagSlot":{"gins":[]},"UpscaleMagSlot":{"gins":[825,588],"pixiVersion":"v5","hasSeparateConfig":true},"UpscaleMovingSymbolsSlot":{"gins":[520,561],"hasSeparateConfig":true},"UpscaleStoichkovSlot":{"gins":[475],"hasSeparateConfig":true},"MovingSymbolsSlot":{"gins":[]},"MultiSlot":{"gins":[]},"UpscaleMultiSlot":{"gins":[888],"paytable":"noScatter","hasSeparateConfig":true},"OrientStorySlot":{"gins":[]},"UpscaleOrientStorySlot":{"gins":[593],"pixiVersion":"v5","hasSeparateConfig":true},"UpscaleOrientStoryDeluxeSlot":{"gins":[464,632,5151],"hasSeparateConfig":true},"UpscaleExtraCrownSlot":{"gins":[446,481,777,5067,5073],"hasSeparateConfig":true},"DragonsBirthSlot":{"gins":[422]},"PenguinStyleSlot":{"gins":[]},"UpscalePenguinStyleSlot":{"gins":[852,867],"hasSeparateConfig":true},"UpscaleRichnessFactorySlot":{"gins":[414,450],"hasSeparateConfig":true},"SavannahsLifeSlot":{"gins":[892],"pixiVersion":"v4"},"Roulette":{"gins":[3,6,8,9,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,47,49,20201,3000],"hasSeparateConfig":true},"VirtualRoulette":{"gins":[603,604,605,44,45,46],"hasSeparateConfig":true},"SlotRoulette":{"gins":[20,500,550,591],"hasSeparateConfig":true},"SpecialSlot":{"gins":[]},"SingleSpecialSlot":{"gins":[]},"UpscaleSpecialSlot":{"gins":[545,565,566,5126,571,5133,572,823,824,5137,860,866,868,869,875,5135,613,614],"hasSeparateConfig":true},"StackedWildSlot":{"gins":[20221,20218]},"UpscaleStackedWildSlot":{"gins":[534,554,559,843,844],"pixiVersion":"v5","hasSeparateConfig":true},"TheSecretsOfLondonSlot":{"gins":[]},"SingleTheSecretsOfLondonSlot":{"gins":[]},"UpscaleTheSecretsOfLondonSlot":{"gins":[413,873],"hasSeparateConfig":true},"ThirtySummerBlissSlot":{"gins":[],"pixiVersion":"v4"},"UpscaleThirtySummerBlissSlot":{"gins":[581],"hasSeparateConfig":true},"UltraRespinSlot":{"gins":[]},"UpscaleUltraRespinSlot":{"gins":[531],"hasSeparateConfig":true},"UpscaleVampireBitesSlot":{"gins":[461,661,662],"hasSeparateConfig":true},"VideoPoker":{"gins":[],"pixiVersion":"v4","config":"none","betCalculator":"VideoPoker"},"SingleVideoPoker":{"gins":[901,902,903,20208,20210,20202],"pixiVersion":"v5","config":"none","betCalculator":"VideoPoker"},"UpscaleVikingRisingSlot":{"gins":[596,484],"hasSeparateConfig":true},"WarEngine":{"gins":[601]},"WinsSlot":{"gins":[]},"UpscaleWinsSlot":{"gins":[556,409],"paytable":"mystery","hasSeparateConfig":true},"UpscaleEternalHotSlot":{"gins":[421,5155],"paytable":"mystery","hasSeparateConfig":true},"WonderheartSlot":{"gins":[523,567,841,874],"hasSeparateConfig":true},"UpscaleTirolFestSlot":{"gins":[595],"hasSeparateConfig":true},"PlusExtraSlot":{"gins":[438,402,705,496,497,498,495,489],"hasSeparateConfig":true},"UpscaleEmpressCharmSlot":{"gins":[599],"hasSeparateConfig":true},"MegawinsSlot":{"gins":[431,454,407],"paytable":"totalBet","hasSeparateConfig":true},"UpscaleFruityTimeSlot":{"gins":[],"paytable":"totalBet","hasSeparateConfig":true},"UpscalePowerHotMegawinsSlot":{"gins":[],"paytable":"totalBet","hasSeparateConfig":true},"JackpotLinkPowerHotSlot":{"gins":[8000,8003,8015,8017,8426],"hasSeparateConfig":true,"communicationProxy":"RemoteSlotCommunicationProxy"},"PowerHotSlot":{"gins":[426,434,5150,435,474,476,477,478,490,491,631,633],"hasSeparateConfig":true},"SuperbKenoEngine":{"gins":[703],"fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":false,"paytable":"none","isNonSlotEngine":true,"betCalculator":"Keno","pixiVersion":"v5"},"LegacySuperbKenoEngine":{"gins":[],"fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"paytable":"none","isNonSlotEngine":true,"betCalculator":"Keno"},"HotKenoEngine":{"gins":[704],"fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":false,"paytable":"none","isNonSlotEngine":true,"betCalculator":"Keno","pixiVersion":"v5"},"LegacyHotKenoEngine":{"gins":[704],"fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"paytable":"none","isNonSlotEngine":true,"betCalculator":"Keno"},"BaseBingoEngine":{"gins":[702],"platform":"Mobile","fullHD":true,"supportTallDevice":true,"usingSingleCodeBase":true,"shouldNotUsePixiResolution":true,"pixiVersion":"v5","gameProxy":"BingoProxy","communicationProxy":"BingoCommunicationProxy","shouldUseOwnSpineJS":true,"isNonSlotEngine":true},"CocktailRushSlot":{"gins":[],"pixiVersion":"v4"},"UpscaleCocktailRushSlot":{"gins":[412,487,486],"hasSeparateConfig":true},"FruitsAndGoldSlot":{"gins":[]},"UpscaleFruitsAndGoldSlot":{"gins":[417,471,473,424,5068],"hasSeparateConfig":true},"EqBaseSlot":{"gins":[540,539,538,542,582,584,586],"pixiVersion":"v4"},"EqMagSlot":{"gins":[543,583],"pixiVersion":"v4"},"EqDarkQueenSlot":{"gins":[541,585],"pixiVersion":"v4"},"EqStackedWildSlot":{"gins":[587],"pixiVersion":"v4"},"FrogStorySlot":{"gins":[]},"NewGamesCascadeSlot":{"gins":[]},"UpscalePhoenixStarSlot":{"gins":[440],"hasSeparateConfig":true},"FrogStoryEasterEditionSlot":{"gins":[]},"UpscaleFrogStoryEasterEditionSlot":{"gins":[447,5005],"hasSeparateConfig":true},"UpscaleKemetsTreasuresSlot":{"gins":[452,640],"hasSeparateConfig":true},"UpscaleBierOMeterSlot":{"gins":[460],"hasSeparateConfig":true},"UpscaleWildTracesSlot":{"gins":[479],"hasSeparateConfig":true},"JackpotLinkShiningCrystalsSlot":{"gins":[8001,8002,8007,8019],"hasSeparateConfig":true,"communicationProxy":"RemoteSlotCommunicationProxy"},"ShiningCrystalsSlot":{"gins":[],"pixiVersion":"v5"},"UpscaleShiningCrystalsSlot":{"gins":[623,630,639,445,5144],"hasSeparateConfig":true},"ShiningCrystalsRemoteSlot":{"gins":[],"pixiVersion":"v5","shouldUseMobileResolutionOnDesktop":true,"communicationProxy":"RemoteSlotCommunicationProxy"},"SpartaLegendSlot":{"gins":[645],"hasSeparateConfig":true},"CoinGobblerSlot":{"gins":[],"pixiVersion":"v5"},"UpscaleCoinGobblerSlot":{"gins":[910,911,912],"hasSeparateConfig":true},"BuffaloSlot":{"gins":[499],"pixiVersion":"v5"},"UpscaleCrazyRedSlot":{"gins":[611],"pixiVersion":"v5"},"TenLuckyWildsSlot":{"gins":[493],"pixiVersion":"v5"},"TikiTikiBooBooSlot":{"gins":[375],"pixiVersion":"v5","hasExternalUI":true},"WildGobblerSlot":{"gins":[626],"pixiVersion":"v5","shouldUseMobileResolutionOnDesktop":true},"WenshiLionSlot":{"gins":[635],"hasSeparateConfig":true},"HippoAdventureSlot":{"gins":[],"pixiVersion":"v5","shouldUseMobileResolutionOnDesktop":true},"CarameloSortudoSlot":{"gins":[5056],"hasSeparateConfig":true},"RomanCoinsSlot":{"gins":[5042],"hasSeparateConfig":true}}'
    ),
    gs = {
      200: { gameType: "LottoExpress" },
      201: {
        gameType: "Keno",
        promoMode: {
          Legacy: {
            modeType: "Keno",
            engine: "LegacyBurningKenoEngine",
            resolutionType: "S",
            gameIconName: "201",
          },
        },
      },
      208: {
        gameType: "Keno",
        promoMode: {
          Legacy: {
            modeType: "Keno",
            engine: "LegacyBurningKenoEngine",
            resolutionType: "S",
            gameIconName: "208",
          },
        },
      },
      210: { gameType: "HotRacing" },
      211: { gameType: "HotRacing", resolutionType: "Ms" },
      212: { gameType: "HotRacing", resolutionType: "Ms" },
      213: { gameType: "HotRacing", resolutionType: "Ms" },
      214: { gameType: "HotRacing", resolutionType: "Ms" },
      215: { gameType: "HotRacing", resolutionType: "Ms" },
      216: { gameType: "HotRacing", resolutionType: "Ms" },
      218: { gameType: "HotRacing", resolutionType: "Ms" },
      219: { gameType: "HotRacing", resolutionType: "Ms" },
      375: {
        gameType: "TTBBJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      422: { gameType: "DBJSlot", usingSingleCodeBase: !0 },
      437: {
        gameType: "DDJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      452: {
        gameType: "KMTJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      453: { gameType: "SPRJSlot", usingSingleCodeBase: !0 },
      463: {
        gameType: "SOCJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
        shouldUseMobileResolutionOnDesktop: !0,
      },
      482: {
        gameType: "GLJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        shouldUseMobileResolutionOnDesktop: !0,
      },
      484: {
        gameType: "DVJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      488: {
        gameType: "TGCRFJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        shouldUseMobileResolutionOnDesktop: !0,
      },
      493: {
        gameType: "TLWJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        shouldUseMobileResolutionOnDesktop: !0,
      },
      499: {
        gameType: "BFLJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
      },
      508: {
        gameType: "DGRJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      510: {
        gameType: "LRJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      518: {
        gameType: "CRBJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      538: { gameType: "ROREQSlot" },
      539: { gameType: "BHEQSlot" },
      540: { gameType: "TSHEQSlot" },
      541: { gameType: "HWEQSlot" },
      542: { gameType: "CBEQSlot" },
      543: { gameType: "ESEQSlot" },
      576: {
        gameType: "PQJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      582: { gameType: "BDEQSlot" },
      583: { gameType: "EDEQSlot" },
      584: { gameType: "BRDEQSlot" },
      585: { gameType: "HWDEQSlot" },
      586: { gameType: "DOREQSlot" },
      587: { gameType: "TSDEQSlot" },
      596: {
        gameType: "VRJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      602: { gameType: "Blackjack" },
      611: {
        gameType: "CRRJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      617: {
        gameType: "BOSJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        shouldUseMobileResolutionOnDesktop: !0,
      },
      626: {
        gameType: "WGJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
      },
      702: { gameType: "WJBingo", usingSingleCodeBase: !0 },
      703: {
        gameType: "SuperbKeno",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        promoMode: {
          Legacy: {
            modeType: "SuperbKeno",
            engine: "LegacySuperbKenoEngine",
            resolutionType: "S",
            gameIconName: "703",
          },
        },
      },
      704: {
        gameType: "HotKeno",
        usingSingleCodeBase: !0,
        resolutionType: "Ms",
        promoMode: {
          Legacy: {
            modeType: "HotKeno",
            engine: "LegacyHotKenoEngine",
            resolutionType: "S",
            gameIconName: "704",
          },
        },
      },
      832: {
        gameType: "VDJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      834: {
        gameType: "TEJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      837: {
        gameType: "GAJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      839: {
        gameType: "ORJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      851: {
        gameType: "AMJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      864: {
        gameType: "GEJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      872: {
        gameType: "GEOLJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      876: {
        gameType: "FTJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      877: {
        gameType: "DSJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      887: { gameType: "MBHSlot" },
      890: { gameType: "MSHSlot" },
      891: { gameType: "MUHSlot" },
      892: { gameType: "SLJSlot" },
      901: {
        gameType: "JOBJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      902: {
        gameType: "JPJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      903: {
        gameType: "FOKBJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      1e3: { gameType: "HotRacing" },
      1234: {
        gameType: "thirdParty",
        url: "Desktop/exampleThirdPartyGame.html?gin=1234",
      },
      5e3: {
        gameType: "SCBBJSlot",
        usingSingleCodeBase: !0,
        resolutionType: "M",
        communicationProxy: "RemoteSlotCommunicationProxy",
      },
      20202: {
        gameType: "JOBJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      20208: {
        gameType: "JPJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      20210: {
        gameType: "FOKBJPoker",
        usingSingleCodeBase: !0,
        resolutionType: "M",
      },
      20218: { gameType: "TSDJSlot" },
      20221: { gameType: "FSDJSlot" },
    },
    ho = {
      EGT: { displayType: "hideCents", isFunCurrency: !0 },
      FUN: { isFunCurrency: !0 },
      KRW: { displayType: "displayOnlyCredits" },
      RUB: { displayType: "hideCentsOnlyInJackpotBoxes" },
      NOK: { displayType: "hideCentsOnlyInJackpotBoxes" },
      DKK: { displayType: "hideCentsOnlyInJackpotBoxes" },
      SEK: { displayType: "hideCentsOnlyInJackpotBoxes" },
      MKD: { displayType: "hideCentsOnlyInJackpotBoxes" },
      HUF: { displayType: "hideCentsOnlyInJackpotBoxes" },
      TZS: { displayType: "hideCents" },
      UGX: { displayType: "hideCents" },
      BYR: { displayType: "hideCents" },
      MNT: { displayType: "displayOnlyCredits" },
      UZS: { displayType: "displayOnlyCredits" },
      COP: { displayType: "doNotDisplayCredits" },
      XAF: { displayType: "displayOnlyCredits" },
      IRR: { displayType: "displayOnlyCredits" },
      CLP: { displayType: "displayOnlyCredits" },
      KES: { displayType: "hideCentsOnlyInJackpotBoxes" },
      KZT: { displayType: "displayOnlyCredits" },
      AMD: {
        displayType: "hideCents",
        lotteryDisplayType: "hideCentsOnlyInJackpotBoxes",
        kenoDisplayType: "hideCentsOnlyInJackpotBoxes",
      },
      RSD: { displayType: "hideCentsOnlyInJackpotBoxes" },
    },
    ps = { RemoteSlotCommunicationProxy: { isRemote: !0 } },
    Es = { SlotProxy: !0, BurningKenoProxy: !1 },
    fo = {
      engineNameStartWith: ["Single", "Upscale"],
      engineNameEndsWith: ["Slot"],
      engineIs: ["SlotRoulette", "BurningKenoEngine"],
      engineIsNot: [
        "JackpotLinkPowerHotSlot",
        "JackpotLinkShiningCrystalsSlot",
        "JackpotLinkBulkyFruitsSlot",
        "JackpotLinkArtOfGoldSlot",
      ],
      ginIsNot: [],
    },
    Hc = Object.freeze(
      Object.defineProperty(
        {
          __proto__: null,
          communicationProxyOptions: ps,
          currencyInfo: ho,
          default: {
            gameEngines: _s,
            gameConfig: gs,
            currencyInfo: ho,
            communicationProxyOptions: ps,
            supportingReconnectProxies: Es,
            supportingReconnectEngines: fo,
          },
          gameConfig: gs,
          gameEngines: _s,
          supportingReconnectEngines: fo,
          supportingReconnectProxies: Es,
        },
        Symbol.toStringTag,
        { value: "Module" }
      )
    );
  function _o(r) {
    return (
      r !== null &&
      typeof r == "object" &&
      typeof r.tall == "string" &&
      typeof r.small == "string" &&
      typeof r.placeholder == "string"
    );
  }
  function Vc(r) {
    return (
      r !== null &&
      typeof r == "object" &&
      typeof r.gameUrl == "string" &&
      _o(r.imageURL)
    );
  }
  function Jc(r) {
    if (
      r !== null &&
      typeof r == "object" &&
      typeof r.gameUrl == "string" &&
      _o(r.imageURL) &&
      r.promoMode !== null &&
      typeof r.promoMode == "object"
    ) {
      for (const a in r.promoMode) if (!Vc(r.promoMode[a])) return !1;
      return !0;
    }
    return !1;
  }
  var Ms = ((r) => (
    (r[(r.NO_MOBILE = 0)] = "NO_MOBILE"),
    (r[(r.OLD = 1)] = "OLD"),
    (r[(r.REDESIGNED = 2)] = "REDESIGNED"),
    (r[(r.ROULETTE_MOBILE = 3)] = "ROULETTE_MOBILE"),
    (r[(r.SLOT_ROULETTE_MOBILE = 4)] = "SLOT_ROULETTE_MOBILE"),
    r
  ))(Ms || {});
  const On = _s,
    pe = gs,
    $c = ps,
    Kc = Es,
    { currencyInfo: qc, supportingReconnectEngines: jc } = Hc,
    Qc = location.search.includes("rootGames=true")
      ? `${location.origin.replace(/.*localhost.*/, "/dev")}/`
      : "",
    Z = class Z {
      static isGinPresentInEngine(a) {
        return Object.values(On).some((t) => t.gins.includes(a));
      }
      static isGinConfigured(a) {
        return pe[a] ? !0 : Z.isGinPresentInEngine(a);
      }
      static async loadThirdPartyGameConfig(a, t) {
        const s = `${Qc}third-party-configured-games/${a}/config.json?${+new Date()}`;
        try {
          const l = await fetch(s).then((d) => d.json());
          return (
            (pe[a] = { ...l, isThirdPartyConfigured: !0 }),
            (t[a] = { ...t[a], isThirdPartyConfigured: !0, ...l }),
            !0
          );
        } catch {
          return !1;
        }
      }
      static async preloadMissingGameConfigs(a, t) {
        const s = a.filter((M) => !this.isGinConfigured(M)),
          l = s.map((M) => this.loadThirdPartyGameConfig(M, t)),
          d = await Promise.all(l),
          f = s.filter((M, R) => !d[R]);
        f.length &&
          console.error(
            `Failed to load thirdParty configurations for the following gins: ${f}`
          );
      }
      static updateConfigs() {
        Object.assign(pe, window.reactBridge.config.gameConfig),
          Object.assign(On, window.reactBridge.config.gameEngines);
      }
      static getThirdPartyGameConfig(a) {
        var t;
        if (!((t = pe[a]) != null && t.isThirdPartyConfigured))
          throw new Error(
            `thirdParty configuration for gin ${a} not available`
          );
        if (!Jc(pe[a]))
          throw new Error(`Invalid thirdParty configuration for gin ${a}`);
        return pe[a];
      }
      static getEngineName(a, t) {
        var d;
        const l =
          ((d = Z.getPromoConfig(a, t)) == null ? void 0 : d.engine) ||
          Object.keys(On).find((f) => On[f].gins.includes(a));
        return !l || this.isThirdPartyConfiguredGame(a) ? null : l;
      }
      static getEngineConfig(a, t) {
        const s = Z.getEngineName(a, t);
        return On[s];
      }
      static isFullHD(a, t, s) {
        const l = Z.getEngineConfig(a, s);
        return !!(l != null && l.fullHD) && !t;
      }
      static isGameUsingCommonResourcesForPromoModes(a, t) {
        const s = Z.getPromoConfig(a, t);
        return (s == null ? void 0 : s.shouldUseCommonResources) ?? !1;
      }
      static shouldNotUsePixiResolution(a, t) {
        const s = Z.getEngineConfig(a, t);
        return !!(s != null && s.shouldNotUsePixiResolution);
      }
      static shouldUseOwnSpineJS(a, t) {
        const s = Z.getEngineConfig(a, t);
        return !!(s != null && s.shouldUseOwnSpineJS);
      }
      static shouldRoundPixels(a, t) {
        const s = Z.getEngineConfig(a, t);
        return (s == null ? void 0 : s.shouldRoundPixels) ?? !1;
      }
      static shouldUseCacheTimestamp(a, t) {
        const s = Z.getEngineConfig(a, t);
        return (s == null ? void 0 : s.shouldUseCacheTimestamp) ?? !1;
      }
      static shouldUseMobileResolutionOnDesktop(a, t) {
        var d;
        const s = Z.getEngineConfig(a, t),
          l = Z.getPromoConfig(a, t);
        return (
          (l == null ? void 0 : l.shouldUseMobileResolutionOnDesktop) ??
          ((d = pe[a]) == null
            ? void 0
            : d.shouldUseMobileResolutionOnDesktop) ??
          (s == null ? void 0 : s.shouldUseMobileResolutionOnDesktop) ??
          !1
        );
      }
      static isRemoteGame(a, t) {
        var f, M;
        const s = Z.getEngineConfig(a, t),
          l =
            ((f = pe[a]) == null ? void 0 : f.communicationProxy) ||
            (s == null ? void 0 : s.communicationProxy) ||
            "SlotCommunicationProxy";
        return (
          ((M = $c[l]) == null ? void 0 : M.isRemote) ||
          this.isThirdPartyConfiguredGame(a)
        );
      }
      static isThirdPartyConfiguredGame(a) {
        const t = pe[a],
          s = Z.isGinPresentInEngine(a);
        return !t && a !== -1 && !s
          ? !0
          : (t == null ? void 0 : t.isThirdPartyConfigured) ?? !1;
      }
      static getResolutionType(a, t) {
        var d, f;
        const s = Z.getEngineConfig(a, t);
        return (
          ((d = Z.getPromoConfig(a, t)) == null ? void 0 : d.resolutionType) ||
          ((f = pe[a]) == null ? void 0 : f.resolutionType) ||
          (s == null ? void 0 : s.resolutionType) ||
          "S"
        );
      }
      static getPixiVersion(a, t, s) {
        const l = Z.getEngineConfig(a, s),
          d =
            Z.getPlatform(a, t, s) == "Desktop"
              ? Z.DEFAULT_DESKTOP_PIXI_VERSION
              : Z.DEFAULT_PIXI_VERSION;
        return (l == null ? void 0 : l.pixiVersion) || d;
      }
      static isEngineUnavailableInPortrait(a) {
        var t;
        return (t = pe[a]) == null ? void 0 : t.isUnavailableInPortrait;
      }
      static getAssetsPath(a) {
        var t;
        return (t = pe[a]) == null ? void 0 : t.assetsPath;
      }
      static isSupportingTallDevice(a, t) {
        const s = Z.getEngineConfig(a, t);
        return !!(s != null && s.supportTallDevice);
      }
      static getGameType(a) {
        var t;
        return (t = pe[a]) == null ? void 0 : t.gameType;
      }
      static getPromoGameType(a, t) {
        var l;
        return (
          ((l = this.getPromoConfig(a, t)) == null ? void 0 : l.modeType) ||
          this.getGameType(a)
        );
      }
      static getPaytableVariant(a) {
        var t;
        return (
          ((t = this.getEngineConfig(a, [])) == null ? void 0 : t.paytable) ??
          "base"
        );
      }
      static getMobileVariant(a) {
        var s;
        const t = (s = pe[a]) == null ? void 0 : s.mobileVariant;
        return Ms[t] ?? 2;
      }
      static isUsingSingleCodeBase(a, t) {
        if (pe[a] == null) return !1;
        const s = Z.getEngineConfig(a, t);
        return (
          pe[a].usingSingleCodeBase ??
          (s == null ? void 0 : s.usingSingleCodeBase)
        );
      }
      static isNonSlotEngine(a, t) {
        const s = Z.getEngineConfig(a, t);
        return s == null ? !1 : !!(s != null && s.isNonSlotEngine);
      }
      static getHasExternalUI(a, t) {
        var l;
        const s = Z.getEngineConfig(a, t);
        return (
          ((l = pe[a]) == null ? void 0 : l.hasExternalUI) ??
          !!(s != null && s.hasExternalUI)
        );
      }
      static getPlatform(a, t, s) {
        if (this.isUsingSingleCodeBase(a, s)) return "Mobile";
        if (t)
          switch (this.getMobileVariant(a)) {
            case 3:
              return "MobileRoulette";
            case 4:
              return "MobileSlotRoulette";
            default:
              return "Mobile";
          }
        const l = this.getEngineConfig(a, s);
        return (l == null ? void 0 : l.platform) || "Desktop";
      }
      static getGameProxyName(a, t) {
        var l;
        const s = Z.getEngineConfig(a, t);
        return s == null
          ? "ThirdPartyGameProxy"
          : ((l = pe[a]) == null ? void 0 : l.gameProxy) ??
              (s == null ? void 0 : s.gameProxy) ??
              "SlotProxy";
      }
      static isEngineSupportReconnect(a, t) {
        const s = Z.getEngineName(a, t),
          {
            ginIsNot: l,
            engineIsNot: d,
            engineIs: f,
            engineNameStartWith: M,
            engineNameEndsWith: R,
          } = jc;
        return l.includes(a) || d.includes(s)
          ? !1
          : f.includes(s) ||
              M.some((y) => s.startsWith(y)) ||
              R.some((y) => s.endsWith(y));
      }
      static isProxyAuthorizedForReconnect(a) {
        return !!Kc[a];
      }
      static getCommunicationProxy(a, t) {
        var d;
        const s = Z.getEngineConfig(a, t);
        if (s == null)
          return window.bottle.container.ThirdPartyGameCommunicationProxy.instance();
        const l =
          ((d = pe[a]) == null ? void 0 : d.communicationProxy) ||
          (s == null ? void 0 : s.communicationProxy) ||
          "SlotCommunicationProxy";
        return window.bottle.container[l].instance();
      }
      static getBetCalculator(a) {
        var s;
        const t =
          ((s = this.getEngineConfig(a, [])) == null
            ? void 0
            : s.betCalculator) ?? "Base";
        return window.bottle.container[`${t}BetCalculator`];
      }
      static getCurrencyInfo(a) {
        return this.priorityCurrencyInfo || qc[a] || {};
      }
      static getPromoConfig(a, t) {
        var s, l;
        for (const d of t) {
          const [f, M] = d.split("."),
            R =
              (l = (s = pe[a]) == null ? void 0 : s.promoMode) == null
                ? void 0
                : l[f];
          if (+M == a && R) return R;
        }
        return null;
      }
      static getGameIconName(a, t) {
        var s;
        return (
          ((s = this.getPromoConfig(a, t)) == null ? void 0 : s.gameIconName) ??
          a.toString()
        );
      }
      static getHistoryUrl(a, t, s, l) {
        const d = `Mobile/game-history/?gin=${a}&token=${t}&api=${s}&lang=${l}`;
        return new URL(d, document.baseURI).href;
      }
    };
  u(Z, "DEFAULT_PIXI_VERSION", "v4"),
    u(Z, "DEFAULT_DESKTOP_PIXI_VERSION", "v3"),
    u(Z, "priorityCurrencyInfo", null);
  let G = Z,
    zc =
      ((qe = class extends q.EventHandler {
        constructor(t, s) {
          super();
          u(this, "_socket");
          u(this, "_eventQueue", []);
          u(this, "_eventTimer");
          u(this, "_mainModel");
          u(this, "_requestTimeoutHandler");
          u(this, "_reconnectTimeout");
          u(this, "_isReconnecting", !1);
          u(this, "_currentConnectionRetry", 0);
          u(this, "_maxConnectionRetries", 7);
          u(this, "stopTryingToReconnect", !1);
          (this._mainModel = t), (this._requestTimeoutHandler = s), this.init();
        }
        forceReconnect() {
          this.tryToReconnect();
        }
        send(t) {
          return (
            (t.sessionKey = this._mainModel.options.sessionKey),
            (t.messageId = qe.REQUEST_RESPONSE_IDENTIFICATOR + tn.create()),
            this._requestTimeoutHandler.registerRequest(t),
            this._socket.send(JSON.stringify(t)),
            t.messageId
          );
        }
        close() {
          try {
            console.log(`Socket closed by the portal ${new Date()}`),
              this._socket.close();
          } catch {}
        }
        [p.REQUEST_TIMED_OUT](t) {
          this._isReconnecting || this.onSocketLostConnection();
        }
        get shouldReconnectForGame() {
          const { isGameAuthorizedForReconnect: t } = this._mainModel,
            { shouldDisableReconnect: s } = this._mainModel.options,
            l = this._mainModel.options.gameIdentificationNumber === -1;
          return !s && (t || l);
        }
        init() {
          var d;
          const { apiRoot: t, options: s } = this._mainModel,
          // l = `${s.tcpProtocol}://${t}:${s.tcpPort}?sessionKey=${s.sessionKey}`;
          l = `${s.tcpProtocol}://${t}`;
          // l = `${s.tcpProtocol}://${t}:${s.tcpPort}`;
          this._socket &&
            ((this._socket.onopen = null),
            (this._socket.onclose = null),
            (this._socket.onerror = null),
            (this._socket.onlostconnection = null),
            (this._socket.onmessage = null),
            (this._socket = null)),
            (this._socket = new nn(
              l,
              this._mainModel.options.shouldNotUseSocketWebWorker
            )),
            (this._socket.onopen = () => {
              const { promoModes: f, gameIdentificationNumber: M } =
                  this._mainModel.options,
                R = G.isRemoteGame(M, f);
              this.send(this.getInitialRequestData(R, M)),
                this._isReconnecting &&
                  (this._mainModel.actions.connectionRestored(M),
                  this.resetReconnection());
            }),
            this._mainModel.hasValidARecord == null &&
              (d = this._mainModel.options.aRecord) != null &&
              d.replace("https://", "") &&
              setTimeout(() => {
                var f, M;
                this._mainModel.hasValidARecord == null &&
                  ((M = (f = this._socket).onerror) == null || M.call(f));
              }, 20 * 1e3),
            (this._socket.onclose = (f) => {
              this.handleEvent("close", f);
            }),
            (this._socket.onerror = () => {
              var f;
              this._mainModel.hasValidARecord == null
                ? ((f = this._mainModel).hasValidARecord ??
                    (f.hasValidARecord = !1),
                  console.warn(
                    `Unable to create socket to ${s.aRecord}, connecting to ${s.tcpHost}`
                  ),
                  this.init())
                : this.handleEvent("error", null);
            }),
            (this._socket.onlostconnection = () => {
              console.log(`Connection timeout ${new Date()}`),
                this.onSocketLostConnection();
            }),
            (this._socket.onmessage = (f) => {
              var R;
              (R = this._mainModel).hasValidARecord ?? (R.hasValidARecord = !0);
              const M = Je.adaptToLegacyData(JSON.parse(f), this._mainModel);
              this._mainModel.setWinAmount(M),
                this._mainModel.options.gameIdentificationNumber === -1 &&
                  this._mainModel.isGameReconnect &&
                  (this._mainModel.isGameReconnect = !1),
                M.balance >= 0 &&
                  this._mainModel.actions.updateBalance(M.balance),
                M.playerIdToken && tn.initPrefix(M.playerIdToken),
                ([
                  I.MSG_SESSION_TIMEOUT,
                  I.MSG_SESSION_OVERRIDE,
                  I.MSG_CONNECTION_CLOSED,
                  I.MSG_MAINTENANCE,
                  I.MSG_MAINTENANCE_CONNECTION_CLOSED,
                ].includes(M.reason) ||
                  M.state === "invalid") &&
                  (this.resetReconnection(), (this.stopTryingToReconnect = !0)),
                this._requestTimeoutHandler.isResponseValid(M)
                  ? (this._requestTimeoutHandler.registerResponse(M),
                    this._socket.updateLastResponseTime(),
                    M.command == "login" &&
                      M.msg == "success" &&
                      this._socket.startPing(
                        this._mainModel.options.sessionKey
                      ),
                    this.fire(p.RESPONSE_RECEIVED, M),
                    this._mainModel.actions.processResponse(M))
                  : qe.isEvent(M) &&
                    (this.fire(p.EVENT_RECEIVED, M),
                    this._mainModel.actions.processResponse(M));
            });
        }
        resetReconnection() {
          clearTimeout(this._reconnectTimeout),
            (this._reconnectTimeout = null),
            (this._isReconnecting = !1),
            (this._currentConnectionRetry = 0);
        }
        sendNoConnectionToPortal(t = !0, s = 0) {
          !this.stopTryingToReconnect &&
          this.shouldReconnectForGame &&
          !t &&
          qe.CLOSE_EVENT_CODE_FOR_RECONNECTING === s
            ? this.tryToReconnect()
            : this._isReconnecting ||
              this._mainModel.actions.setTerminalMessageType(
                I.MSG_CONNECTION_CLOSED
              );
        }
        tryToReconnect() {
          this._requestTimeoutHandler.clear(),
            this.fire(p.CONNECTION_CRASHED),
            this._mainModel.actions.connectionCrashed(),
            !this._reconnectTimeout &&
              !this._isReconnecting &&
              (this._socket.stopPing(),
              (this._isReconnecting = !0),
              (this._mainModel.isGameReconnect = !0),
              (this._currentConnectionRetry = 0),
              this.createReconnectTimeout());
        }
        onSocketLostConnection() {
          !this._isReconnecting && this.shouldReconnectForGame
            ? this.tryToReconnect()
            : this.close();
        }
        handleEvent(t, s) {
          this._eventQueue.includes(t) || this._eventQueue.push(t),
            this._eventTimer && clearTimeout(this._eventTimer),
            (this._eventTimer = setTimeout(
              () => this.processEventQueue(s),
              50
            ));
        }
        processEventQueue(t) {
          const s = [...this._eventQueue];
          (this._eventQueue = []),
            (this._eventTimer = null),
            s.includes("close") && this.handleSocketClose(t),
            s.includes("error") && this.handleSocketError();
        }
        handleSocketClose(t) {
          const s = `code: ${t.code} reason: ${t.reason} wasClean: ${t.wasClean}`;
          console.log(`Socket closed ${new Date()} ${s}`),
            this._isReconnecting ||
              this.sendNoConnectionToPortal(t.wasClean, t.code),
            !(
              this._isReconnecting &&
              this.shouldReconnectForGame &&
              I.MSG_CONNECTION_CLOSED !== t.reason &&
              !t.wasClean &&
              qe.CLOSE_EVENT_CODE_FOR_RECONNECTING === t.code
            ) &&
              (this.resetReconnection(),
              (this.stopTryingToReconnect = !0),
              (this._mainModel.isGameReconnect = !1),
              this.fire(p.SOCKET_CLOSED));
        }
        handleSocketError() {
          if (
            (console.log(`Socket error ${new Date()}`),
            this._currentConnectionRetry >= this._maxConnectionRetries &&
              this.resetReconnection(),
            this._isReconnecting && this.shouldReconnectForGame)
          ) {
            this.createReconnectTimeout();
            return;
          }
          this._mainModel.actions.clearReconnectMessageType(),
            this.resetReconnection(),
            this.sendNoConnectionToPortal(),
            this.fire(p.SOCKET_CLOSED);
        }
        createReconnectTimeout() {
          this._currentConnectionRetry += 1;
          const t = this._currentConnectionRetry * nn.RECONNECT_INTERVAL;
          clearTimeout(this._reconnectTimeout),
            (this._reconnectTimeout = setTimeout(() => {
              this.init();
            }, t));
        }
        getInitialRequestData(t, s) {
          const { options: l, platformType: d } = this._mainModel;
          return l.testServer
            ? {
                command: I.COMMAND_CONFIG,
                qName: `jServer.gameManager.${I.COMMAND_CONFIG}`,
                platformType: "desktop",
                login: l.testLogin,
                scenario: l.scenario,
              }
            : t
            ? { command: I.COMMAND_INIT_REMOTE_GAME, platformType: d, gin: s }
            : {
                command: I.COMMAND_LOGIN,
                platformType: d,
                gameIdentificationNumber: s,
                qName: "jServer.gameManager.login",
              };
        }
        static isEvent({ messageId: t }) {
          return !(
            t != null && t.startsWith(qe.REQUEST_RESPONSE_IDENTIFICATOR)
          );
        }
      }),
      u(qe, "REQUEST_RESPONSE_IDENTIFICATOR", "r-r_"),
      u(qe, "CLOSE_EVENT_CODE_FOR_RECONNECTING", 1006),
      qe);
  class Yc extends q.EventEmitter {
    constructor() {
      super();
      u(this, "options");
      u(this, "isGameAuthorizedForReconnect", !1);
      u(this, "isGameReconnect", !1);
      u(this, "defaultSessionKey");
      u(this, "gamesList");
      u(this, "gamesWithBonusesList", {});
      u(this, "proxyType", "");
      u(this, "isSingleGameMode", !1);
      u(this, "isHybrid", !1);
      u(this, "hasRemoteJackpots", !1);
      u(this, "hasLoadingVideoEnded", !1);
      u(this, "jackpot");
      u(this, "actions");
      u(this, "playerName", "");
      u(this, "language", "en");
      u(this, "login");
      u(this, "promoModes", []);
      u(this, "sharedDenominationIndex");
      u(this, "sharedBetIndex");
      u(this, "sharedDynamicPaytableIndex");
      u(this, "mgsAuthTokenKeyName");
      u(this, "initialRemoteGameData");
      u(this, "betConfigurations");
      u(this, "thirdPartyConfigs", {});
      u(this, "winAmount", 0);
      u(this, "roundEnded", !1);
      u(this, "skipRoundEndForJackpot", !1);
      u(this, "shouldAddWinToBalanceInRoundEnd", !0);
      u(this, "shouldAddWinToBalanceInRoundEndByCollecting", !0);
      u(this, "hasValidARecord");
      u(this, "_balance", 0);
      u(this, "_isLocalStorageUnavailable", !1);
      this.init();
    }
    set balance(t) {
      (this._balance = t), this.fire(p.BALANCE_UPDATED);
    }
    get balance() {
      return this._balance;
    }
    get isLocalStorageUnavailable() {
      return this._isLocalStorageUnavailable;
    }
    get mgsAuthToken() {
      return this.options.login[this.mgsAuthTokenKeyName];
    }
    set mgsAuthToken(t) {
      this.options.login[this.mgsAuthTokenKeyName] = t;
    }
    get platformType() {
      return this.options.isMobile &&
        this.options.hasDetailedMobilePlatformType &&
        q.Device.isInApp
        ? q.Device.isiOS
          ? "ios"
          : "android"
        : this.options.isMobile
        ? "mobile"
        : "desktop";
    }
    get apiRoot() {
      var t;
      return this.hasValidARecord !== !1 &&
        (t = this.options.aRecord) != null &&
        t.replace("https://", "")
        ? this.options.aRecord
        : this.options.tcpHost;
    }
    get gameHistoryApi() {
      return `https://${this.apiRoot}/game-history/transfers`;
    }
    setWinAmount({ winAmount: t, complex: s }) {
      var l;
      ((l = s == null ? void 0 : s.currentState) == null
        ? void 0
        : l.winAmount) !== void 0 &&
        (this.winAmount = s.currentState.winAmount),
        t !== void 0 &&
          ((s == null ? void 0 : s.gameCommand) === "jackpot"
            ? (this.winAmount += t)
            : (this.winAmount = t));
    }
    isHiddenPortal() {
      var t;
      return (
        this.options.dontVisualizePortal ||
        ((t = this.login) == null ? void 0 : t.multigame) === !1 ||
        this.isSingleGameMode
      );
    }
    isMobileGameUnavailable(t) {
      var s;
      return (
        this.options.isMobile &&
        (G.getMobileVariant(t) == Ms.NO_MOBILE ||
          ((s = this.options.disabledMobileGames) == null
            ? void 0
            : s.includes(t)))
      );
    }
    saveInitialRemoteGameData(t) {
      this.initialRemoteGameData = t;
    }
    cleanInitialRemoteGameData() {
      this.initialRemoteGameData = null;
    }
    init() {
      try {
        localStorage.setItem("test", "test"), localStorage.getItem("test");
      } catch {
        this._isLocalStorageUnavailable = !0;
      }
    }
  }
  class g {}
  u(g, "HIDE_GAME", "HideGame"),
    u(g, "HIDE_LOADER", "hideLoader"),
    u(g, "IFRAME_LOADED", "IframeLoaded"),
    u(g, "COMPLETE_INTEGRATION", "CompleteIntegration"),
    u(g, "INTEGRATED_PROGRESS", "IntegratedProgress"),
    u(g, "FAIL_INTEGRATION", "FailIntegration"),
    u(g, "GAME_READY", "GameReady"),
    u(g, "LOOSE_CONNECTION", "looseConnection"),
    u(g, "EVENT_FOR_GAME", "EventForGame"),
    u(g, "SHOW_POPUP", "ShowPopUp"),
    u(g, "COMMAND_SHOW", "show"),
    u(g, "COMMAND_START", "start"),
    u(g, "GAME_AUTHENTICATION_FAILED", "gameAuthenticationFailed"),
    u(g, "FAVORITES_TOGGLE_FAILED", "favoritesToggleFailed"),
    u(g, "REQUEST_FULLSCREEN_WANTED", "RequestFullscreenWanted"),
    u(g, "CANCEL_FULLSCREEN_WANTED", "CancelFullscreenWanted"),
    u(g, "FULLSCREEN_CHANGED", "fullscreenChanged"),
    u(g, "MOBILE_GAME_UNAVAILABLE", "mobileGameUnavailable"),
    u(g, "NO_RECOVERY", "norecovery"),
    u(g, "POPUP_BUTTON_CLICKED", "popUpButtonClicked"),
    u(g, "GAME_FAILED_MESSAGE_LABEL", "gameFailed"),
    u(g, "AUDIO_TOGGLE", "audioToggle"),
    u(g, "BACKGROUND_MUSIC_TOGGLE", "backgroundMusicToggle"),
    u(g, "AUTOPLAY_SETTINGS_CHANGED", "autoplaySettingsChanged"),
    u(g, "MENU_TOGGLED", "menuToggled"),
    u(g, "SPEED_CHANGED", "speedChanged"),
    u(g, "PAYTABLE_TOGGLED", "paytableToggled"),
    u(g, "HELP_TOGGLED", "helpToggled"),
    u(g, "GAME_MODE_CHANGED", "gameModeChanged"),
    u(g, "ROUND_START", "roundStart"),
    u(g, "ROUND_END", "roundEnd"),
    u(g, "STAKE_UPDATE", "stakeUpdate"),
    u(g, "BET_INDEX_CHANGED", "betIndexChanged"),
    u(g, "WIN_UPDATE", "winUpdate"),
    u(g, "INSUFFICIENT_BALANCE", "insufficientBalance"),
    u(g, "NO_CONNECTION_ERROR", "noConnectionError"),
    u(g, "REQUEST_JACKPOT_CARD", "requestJackpotCard"),
    u(g, "SUBSCRIBE_JACKPOT", "subscribeJackpot"),
    u(g, "GET_JACKPOT_SETTINGS", "getJackpotSettings"),
    u(g, "MLM_JACKPOT_TYPE", "jackpotCards"),
    u(g, "BONUS_AWARDED", "bonus_awarded"),
    u(g, "SEND_COMMAND_FORWARD", "forward"),
    u(g, "SEND_COMMAND_PLAY_JACKPOT", "play_jackpot"),
    u(g, "GAME_COMMAND_IDLE", "idle"),
    u(g, "GAME_COMMAND_JACKPOT", "JACKPOT"),
    u(g, "GAME_COMMAND_FINISHED", "FINISHED"),
    u(g, "GAME_COMMAND_FREESPIN", "FREESPIN");
  var ci =
      typeof globalThis < "u"
        ? globalThis
        : typeof window < "u"
        ? window
        : typeof global < "u"
        ? global
        : typeof self < "u"
        ? self
        : {},
    bn = { exports: {} };
  /**
   * @license
   * Lodash <https://lodash.com/>
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   */ var Xc = bn.exports,
    go;
  function Zc() {
    return (
      go ||
        ((go = 1),
        (function (r, a) {
          (function () {
            var t,
              s = "4.17.21",
              l = 200,
              d =
                "Unsupported core-js use. Try https://npms.io/search?q=ponyfill.",
              f = "Expected a function",
              M = "Invalid `variable` option passed into `_.template`",
              R = "__lodash_hash_undefined__",
              y = 500,
              D = "__lodash_placeholder__",
              v = 1,
              k = 2,
              $ = 4,
              se = 1,
              le = 2,
              ie = 1,
              Te = 2,
              Be = 4,
              Ae = 8,
              lt = 16,
              ve = 32,
              Fn = 64,
              St = 128,
              kn = 256,
              Js = 512,
              ef = 30,
              tf = "...",
              nf = 800,
              sf = 16,
              or = 1,
              af = 2,
              of = 3,
              Ti = 1 / 0,
              un = 9007199254740991,
              rf = 17976931348623157e292,
              Ii = NaN,
              ct = 4294967295,
              lf = ct - 1,
              cf = ct >>> 1,
              uf = [
                ["ary", St],
                ["bind", ie],
                ["bindKey", Te],
                ["curry", Ae],
                ["curryRight", lt],
                ["flip", Js],
                ["partial", ve],
                ["partialRight", Fn],
                ["rearg", kn],
              ],
              dn = "[object Arguments]",
              yi = "[object Array]",
              df = "[object AsyncFunction]",
              Wn = "[object Boolean]",
              Hn = "[object Date]",
              mf = "[object DOMException]",
              Ci = "[object Error]",
              Ri = "[object Function]",
              rr = "[object GeneratorFunction]",
              nt = "[object Map]",
              Vn = "[object Number]",
              hf = "[object Null]",
              Tt = "[object Object]",
              lr = "[object Promise]",
              ff = "[object Proxy]",
              Jn = "[object RegExp]",
              it = "[object Set]",
              $n = "[object String]",
              Ni = "[object Symbol]",
              _f = "[object Undefined]",
              Kn = "[object WeakMap]",
              gf = "[object WeakSet]",
              qn = "[object ArrayBuffer]",
              mn = "[object DataView]",
              $s = "[object Float32Array]",
              Ks = "[object Float64Array]",
              qs = "[object Int8Array]",
              js = "[object Int16Array]",
              Qs = "[object Int32Array]",
              zs = "[object Uint8Array]",
              Ys = "[object Uint8ClampedArray]",
              Xs = "[object Uint16Array]",
              Zs = "[object Uint32Array]",
              pf = /\b__p \+= '';/g,
              Ef = /\b(__p \+=) '' \+/g,
              Mf = /(__e\(.*?\)|\b__t\)) \+\n'';/g,
              cr = /&(?:amp|lt|gt|quot|#39);/g,
              ur = /[&<>"']/g,
              Sf = RegExp(cr.source),
              Tf = RegExp(ur.source),
              If = /<%-([\s\S]+?)%>/g,
              yf = /<%([\s\S]+?)%>/g,
              dr = /<%=([\s\S]+?)%>/g,
              Cf = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
              Rf = /^\w*$/,
              Nf =
                /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
              ea = /[\\^$.*+?()[\]{}|]/g,
              Af = RegExp(ea.source),
              ta = /^\s+/,
              Of = /\s/,
              bf = /\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,
              Df = /\{\n\/\* \[wrapped with (.+)\] \*/,
              Lf = /,? & /,
              vf = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
              Gf = /[()=,{}\[\]\/\s]/,
              Pf = /\\(\\)?/g,
              wf = /\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,
              mr = /\w*$/,
              xf = /^[-+]0x[0-9a-f]+$/i,
              Bf = /^0b[01]+$/i,
              Uf = /^\[object .+?Constructor\]$/,
              Ff = /^0o[0-7]+$/i,
              kf = /^(?:0|[1-9]\d*)$/,
              Wf = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
              Ai = /($^)/,
              Hf = /['\n\r\u2028\u2029\\]/g,
              Oi = "\\ud800-\\udfff",
              Vf = "\\u0300-\\u036f",
              Jf = "\\ufe20-\\ufe2f",
              $f = "\\u20d0-\\u20ff",
              hr = Vf + Jf + $f,
              fr = "\\u2700-\\u27bf",
              _r = "a-z\\xdf-\\xf6\\xf8-\\xff",
              Kf = "\\xac\\xb1\\xd7\\xf7",
              qf = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",
              jf = "\\u2000-\\u206f",
              Qf =
                " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
              gr = "A-Z\\xc0-\\xd6\\xd8-\\xde",
              pr = "\\ufe0e\\ufe0f",
              Er = Kf + qf + jf + Qf,
              na = "['’]",
              zf = "[" + Oi + "]",
              Mr = "[" + Er + "]",
              bi = "[" + hr + "]",
              Sr = "\\d+",
              Yf = "[" + fr + "]",
              Tr = "[" + _r + "]",
              Ir = "[^" + Oi + Er + Sr + fr + _r + gr + "]",
              ia = "\\ud83c[\\udffb-\\udfff]",
              Xf = "(?:" + bi + "|" + ia + ")",
              yr = "[^" + Oi + "]",
              sa = "(?:\\ud83c[\\udde6-\\uddff]){2}",
              aa = "[\\ud800-\\udbff][\\udc00-\\udfff]",
              hn = "[" + gr + "]",
              Cr = "\\u200d",
              Rr = "(?:" + Tr + "|" + Ir + ")",
              Zf = "(?:" + hn + "|" + Ir + ")",
              Nr = "(?:" + na + "(?:d|ll|m|re|s|t|ve))?",
              Ar = "(?:" + na + "(?:D|LL|M|RE|S|T|VE))?",
              Or = Xf + "?",
              br = "[" + pr + "]?",
              e_ =
                "(?:" +
                Cr +
                "(?:" +
                [yr, sa, aa].join("|") +
                ")" +
                br +
                Or +
                ")*",
              t_ = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",
              n_ = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",
              Dr = br + Or + e_,
              i_ = "(?:" + [Yf, sa, aa].join("|") + ")" + Dr,
              s_ = "(?:" + [yr + bi + "?", bi, sa, aa, zf].join("|") + ")",
              a_ = RegExp(na, "g"),
              o_ = RegExp(bi, "g"),
              oa = RegExp(ia + "(?=" + ia + ")|" + s_ + Dr, "g"),
              r_ = RegExp(
                [
                  hn +
                    "?" +
                    Tr +
                    "+" +
                    Nr +
                    "(?=" +
                    [Mr, hn, "$"].join("|") +
                    ")",
                  Zf + "+" + Ar + "(?=" + [Mr, hn + Rr, "$"].join("|") + ")",
                  hn + "?" + Rr + "+" + Nr,
                  hn + "+" + Ar,
                  n_,
                  t_,
                  Sr,
                  i_,
                ].join("|"),
                "g"
              ),
              l_ = RegExp("[" + Cr + Oi + hr + pr + "]"),
              c_ =
                /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
              u_ = [
                "Array",
                "Buffer",
                "DataView",
                "Date",
                "Error",
                "Float32Array",
                "Float64Array",
                "Function",
                "Int8Array",
                "Int16Array",
                "Int32Array",
                "Map",
                "Math",
                "Object",
                "Promise",
                "RegExp",
                "Set",
                "String",
                "Symbol",
                "TypeError",
                "Uint8Array",
                "Uint8ClampedArray",
                "Uint16Array",
                "Uint32Array",
                "WeakMap",
                "_",
                "clearTimeout",
                "isFinite",
                "parseInt",
                "setTimeout",
              ],
              d_ = -1,
              ce = {};
            (ce[$s] =
              ce[Ks] =
              ce[qs] =
              ce[js] =
              ce[Qs] =
              ce[zs] =
              ce[Ys] =
              ce[Xs] =
              ce[Zs] =
                !0),
              (ce[dn] =
                ce[yi] =
                ce[qn] =
                ce[Wn] =
                ce[mn] =
                ce[Hn] =
                ce[Ci] =
                ce[Ri] =
                ce[nt] =
                ce[Vn] =
                ce[Tt] =
                ce[Jn] =
                ce[it] =
                ce[$n] =
                ce[Kn] =
                  !1);
            var oe = {};
            (oe[dn] =
              oe[yi] =
              oe[qn] =
              oe[mn] =
              oe[Wn] =
              oe[Hn] =
              oe[$s] =
              oe[Ks] =
              oe[qs] =
              oe[js] =
              oe[Qs] =
              oe[nt] =
              oe[Vn] =
              oe[Tt] =
              oe[Jn] =
              oe[it] =
              oe[$n] =
              oe[Ni] =
              oe[zs] =
              oe[Ys] =
              oe[Xs] =
              oe[Zs] =
                !0),
              (oe[Ci] = oe[Ri] = oe[Kn] = !1);
            var m_ = {
                À: "A",
                Á: "A",
                Â: "A",
                Ã: "A",
                Ä: "A",
                Å: "A",
                à: "a",
                á: "a",
                â: "a",
                ã: "a",
                ä: "a",
                å: "a",
                Ç: "C",
                ç: "c",
                Ð: "D",
                ð: "d",
                È: "E",
                É: "E",
                Ê: "E",
                Ë: "E",
                è: "e",
                é: "e",
                ê: "e",
                ë: "e",
                Ì: "I",
                Í: "I",
                Î: "I",
                Ï: "I",
                ì: "i",
                í: "i",
                î: "i",
                ï: "i",
                Ñ: "N",
                ñ: "n",
                Ò: "O",
                Ó: "O",
                Ô: "O",
                Õ: "O",
                Ö: "O",
                Ø: "O",
                ò: "o",
                ó: "o",
                ô: "o",
                õ: "o",
                ö: "o",
                ø: "o",
                Ù: "U",
                Ú: "U",
                Û: "U",
                Ü: "U",
                ù: "u",
                ú: "u",
                û: "u",
                ü: "u",
                Ý: "Y",
                ý: "y",
                ÿ: "y",
                Æ: "Ae",
                æ: "ae",
                Þ: "Th",
                þ: "th",
                ß: "ss",
                Ā: "A",
                Ă: "A",
                Ą: "A",
                ā: "a",
                ă: "a",
                ą: "a",
                Ć: "C",
                Ĉ: "C",
                Ċ: "C",
                Č: "C",
                ć: "c",
                ĉ: "c",
                ċ: "c",
                č: "c",
                Ď: "D",
                Đ: "D",
                ď: "d",
                đ: "d",
                Ē: "E",
                Ĕ: "E",
                Ė: "E",
                Ę: "E",
                Ě: "E",
                ē: "e",
                ĕ: "e",
                ė: "e",
                ę: "e",
                ě: "e",
                Ĝ: "G",
                Ğ: "G",
                Ġ: "G",
                Ģ: "G",
                ĝ: "g",
                ğ: "g",
                ġ: "g",
                ģ: "g",
                Ĥ: "H",
                Ħ: "H",
                ĥ: "h",
                ħ: "h",
                Ĩ: "I",
                Ī: "I",
                Ĭ: "I",
                Į: "I",
                İ: "I",
                ĩ: "i",
                ī: "i",
                ĭ: "i",
                į: "i",
                ı: "i",
                Ĵ: "J",
                ĵ: "j",
                Ķ: "K",
                ķ: "k",
                ĸ: "k",
                Ĺ: "L",
                Ļ: "L",
                Ľ: "L",
                Ŀ: "L",
                Ł: "L",
                ĺ: "l",
                ļ: "l",
                ľ: "l",
                ŀ: "l",
                ł: "l",
                Ń: "N",
                Ņ: "N",
                Ň: "N",
                Ŋ: "N",
                ń: "n",
                ņ: "n",
                ň: "n",
                ŋ: "n",
                Ō: "O",
                Ŏ: "O",
                Ő: "O",
                ō: "o",
                ŏ: "o",
                ő: "o",
                Ŕ: "R",
                Ŗ: "R",
                Ř: "R",
                ŕ: "r",
                ŗ: "r",
                ř: "r",
                Ś: "S",
                Ŝ: "S",
                Ş: "S",
                Š: "S",
                ś: "s",
                ŝ: "s",
                ş: "s",
                š: "s",
                Ţ: "T",
                Ť: "T",
                Ŧ: "T",
                ţ: "t",
                ť: "t",
                ŧ: "t",
                Ũ: "U",
                Ū: "U",
                Ŭ: "U",
                Ů: "U",
                Ű: "U",
                Ų: "U",
                ũ: "u",
                ū: "u",
                ŭ: "u",
                ů: "u",
                ű: "u",
                ų: "u",
                Ŵ: "W",
                ŵ: "w",
                Ŷ: "Y",
                ŷ: "y",
                Ÿ: "Y",
                Ź: "Z",
                Ż: "Z",
                Ž: "Z",
                ź: "z",
                ż: "z",
                ž: "z",
                Ĳ: "IJ",
                ĳ: "ij",
                Œ: "Oe",
                œ: "oe",
                ŉ: "'n",
                ſ: "s",
              },
              h_ = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
              },
              f_ = {
                "&amp;": "&",
                "&lt;": "<",
                "&gt;": ">",
                "&quot;": '"',
                "&#39;": "'",
              },
              __ = {
                "\\": "\\",
                "'": "'",
                "\n": "n",
                "\r": "r",
                "\u2028": "u2028",
                "\u2029": "u2029",
              },
              g_ = parseFloat,
              p_ = parseInt,
              Lr = typeof ci == "object" && ci && ci.Object === Object && ci,
              E_ =
                typeof self == "object" &&
                self &&
                self.Object === Object &&
                self,
              Ie = Lr || E_ || Function("return this")(),
              ra = a && !a.nodeType && a,
              Kt = ra && !0 && r && !r.nodeType && r,
              vr = Kt && Kt.exports === ra,
              la = vr && Lr.process,
              je = (function () {
                try {
                  var S = Kt && Kt.require && Kt.require("util").types;
                  return S || (la && la.binding && la.binding("util"));
                } catch {}
              })(),
              Gr = je && je.isArrayBuffer,
              Pr = je && je.isDate,
              wr = je && je.isMap,
              xr = je && je.isRegExp,
              Br = je && je.isSet,
              Ur = je && je.isTypedArray;
            function Ue(S, N, C) {
              switch (C.length) {
                case 0:
                  return S.call(N);
                case 1:
                  return S.call(N, C[0]);
                case 2:
                  return S.call(N, C[0], C[1]);
                case 3:
                  return S.call(N, C[0], C[1], C[2]);
              }
              return S.apply(N, C);
            }
            function M_(S, N, C, P) {
              for (var W = -1, ee = S == null ? 0 : S.length; ++W < ee; ) {
                var Ee = S[W];
                N(P, Ee, C(Ee), S);
              }
              return P;
            }
            function Qe(S, N) {
              for (
                var C = -1, P = S == null ? 0 : S.length;
                ++C < P && N(S[C], C, S) !== !1;

              );
              return S;
            }
            function S_(S, N) {
              for (
                var C = S == null ? 0 : S.length;
                C-- && N(S[C], C, S) !== !1;

              );
              return S;
            }
            function Fr(S, N) {
              for (var C = -1, P = S == null ? 0 : S.length; ++C < P; )
                if (!N(S[C], C, S)) return !1;
              return !0;
            }
            function Gt(S, N) {
              for (
                var C = -1, P = S == null ? 0 : S.length, W = 0, ee = [];
                ++C < P;

              ) {
                var Ee = S[C];
                N(Ee, C, S) && (ee[W++] = Ee);
              }
              return ee;
            }
            function Di(S, N) {
              var C = S == null ? 0 : S.length;
              return !!C && fn(S, N, 0) > -1;
            }
            function ca(S, N, C) {
              for (var P = -1, W = S == null ? 0 : S.length; ++P < W; )
                if (C(N, S[P])) return !0;
              return !1;
            }
            function ue(S, N) {
              for (
                var C = -1, P = S == null ? 0 : S.length, W = Array(P);
                ++C < P;

              )
                W[C] = N(S[C], C, S);
              return W;
            }
            function Pt(S, N) {
              for (var C = -1, P = N.length, W = S.length; ++C < P; )
                S[W + C] = N[C];
              return S;
            }
            function ua(S, N, C, P) {
              var W = -1,
                ee = S == null ? 0 : S.length;
              for (P && ee && (C = S[++W]); ++W < ee; ) C = N(C, S[W], W, S);
              return C;
            }
            function T_(S, N, C, P) {
              var W = S == null ? 0 : S.length;
              for (P && W && (C = S[--W]); W--; ) C = N(C, S[W], W, S);
              return C;
            }
            function da(S, N) {
              for (var C = -1, P = S == null ? 0 : S.length; ++C < P; )
                if (N(S[C], C, S)) return !0;
              return !1;
            }
            var I_ = ma("length");
            function y_(S) {
              return S.split("");
            }
            function C_(S) {
              return S.match(vf) || [];
            }
            function kr(S, N, C) {
              var P;
              return (
                C(S, function (W, ee, Ee) {
                  if (N(W, ee, Ee)) return (P = ee), !1;
                }),
                P
              );
            }
            function Li(S, N, C, P) {
              for (
                var W = S.length, ee = C + (P ? 1 : -1);
                P ? ee-- : ++ee < W;

              )
                if (N(S[ee], ee, S)) return ee;
              return -1;
            }
            function fn(S, N, C) {
              return N === N ? x_(S, N, C) : Li(S, Wr, C);
            }
            function R_(S, N, C, P) {
              for (var W = C - 1, ee = S.length; ++W < ee; )
                if (P(S[W], N)) return W;
              return -1;
            }
            function Wr(S) {
              return S !== S;
            }
            function Hr(S, N) {
              var C = S == null ? 0 : S.length;
              return C ? fa(S, N) / C : Ii;
            }
            function ma(S) {
              return function (N) {
                return N == null ? t : N[S];
              };
            }
            function ha(S) {
              return function (N) {
                return S == null ? t : S[N];
              };
            }
            function Vr(S, N, C, P, W) {
              return (
                W(S, function (ee, Ee, ae) {
                  C = P ? ((P = !1), ee) : N(C, ee, Ee, ae);
                }),
                C
              );
            }
            function N_(S, N) {
              var C = S.length;
              for (S.sort(N); C--; ) S[C] = S[C].value;
              return S;
            }
            function fa(S, N) {
              for (var C, P = -1, W = S.length; ++P < W; ) {
                var ee = N(S[P]);
                ee !== t && (C = C === t ? ee : C + ee);
              }
              return C;
            }
            function _a(S, N) {
              for (var C = -1, P = Array(S); ++C < S; ) P[C] = N(C);
              return P;
            }
            function A_(S, N) {
              return ue(N, function (C) {
                return [C, S[C]];
              });
            }
            function Jr(S) {
              return S && S.slice(0, jr(S) + 1).replace(ta, "");
            }
            function Fe(S) {
              return function (N) {
                return S(N);
              };
            }
            function ga(S, N) {
              return ue(N, function (C) {
                return S[C];
              });
            }
            function jn(S, N) {
              return S.has(N);
            }
            function $r(S, N) {
              for (var C = -1, P = S.length; ++C < P && fn(N, S[C], 0) > -1; );
              return C;
            }
            function Kr(S, N) {
              for (var C = S.length; C-- && fn(N, S[C], 0) > -1; );
              return C;
            }
            function O_(S, N) {
              for (var C = S.length, P = 0; C--; ) S[C] === N && ++P;
              return P;
            }
            var b_ = ha(m_),
              D_ = ha(h_);
            function L_(S) {
              return "\\" + __[S];
            }
            function v_(S, N) {
              return S == null ? t : S[N];
            }
            function _n(S) {
              return l_.test(S);
            }
            function G_(S) {
              return c_.test(S);
            }
            function P_(S) {
              for (var N, C = []; !(N = S.next()).done; ) C.push(N.value);
              return C;
            }
            function pa(S) {
              var N = -1,
                C = Array(S.size);
              return (
                S.forEach(function (P, W) {
                  C[++N] = [W, P];
                }),
                C
              );
            }
            function qr(S, N) {
              return function (C) {
                return S(N(C));
              };
            }
            function wt(S, N) {
              for (var C = -1, P = S.length, W = 0, ee = []; ++C < P; ) {
                var Ee = S[C];
                (Ee === N || Ee === D) && ((S[C] = D), (ee[W++] = C));
              }
              return ee;
            }
            function vi(S) {
              var N = -1,
                C = Array(S.size);
              return (
                S.forEach(function (P) {
                  C[++N] = P;
                }),
                C
              );
            }
            function w_(S) {
              var N = -1,
                C = Array(S.size);
              return (
                S.forEach(function (P) {
                  C[++N] = [P, P];
                }),
                C
              );
            }
            function x_(S, N, C) {
              for (var P = C - 1, W = S.length; ++P < W; )
                if (S[P] === N) return P;
              return -1;
            }
            function B_(S, N, C) {
              for (var P = C + 1; P--; ) if (S[P] === N) return P;
              return P;
            }
            function gn(S) {
              return _n(S) ? F_(S) : I_(S);
            }
            function st(S) {
              return _n(S) ? k_(S) : y_(S);
            }
            function jr(S) {
              for (var N = S.length; N-- && Of.test(S.charAt(N)); );
              return N;
            }
            var U_ = ha(f_);
            function F_(S) {
              for (var N = (oa.lastIndex = 0); oa.test(S); ) ++N;
              return N;
            }
            function k_(S) {
              return S.match(oa) || [];
            }
            function W_(S) {
              return S.match(r_) || [];
            }
            var H_ = function S(N) {
                N =
                  N == null ? Ie : pn.defaults(Ie.Object(), N, pn.pick(Ie, u_));
                var C = N.Array,
                  P = N.Date,
                  W = N.Error,
                  ee = N.Function,
                  Ee = N.Math,
                  ae = N.Object,
                  Ea = N.RegExp,
                  V_ = N.String,
                  ze = N.TypeError,
                  Gi = C.prototype,
                  J_ = ee.prototype,
                  En = ae.prototype,
                  Pi = N["__core-js_shared__"],
                  wi = J_.toString,
                  ne = En.hasOwnProperty,
                  $_ = 0,
                  Qr = (function () {
                    var e = /[^.]+$/.exec(
                      (Pi && Pi.keys && Pi.keys.IE_PROTO) || ""
                    );
                    return e ? "Symbol(src)_1." + e : "";
                  })(),
                  xi = En.toString,
                  K_ = wi.call(ae),
                  q_ = Ie._,
                  j_ = Ea(
                    "^" +
                      wi
                        .call(ne)
                        .replace(ea, "\\$&")
                        .replace(
                          /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
                          "$1.*?"
                        ) +
                      "$"
                  ),
                  Bi = vr ? N.Buffer : t,
                  xt = N.Symbol,
                  Ui = N.Uint8Array,
                  zr = Bi ? Bi.allocUnsafe : t,
                  Fi = qr(ae.getPrototypeOf, ae),
                  Yr = ae.create,
                  Xr = En.propertyIsEnumerable,
                  ki = Gi.splice,
                  Zr = xt ? xt.isConcatSpreadable : t,
                  Qn = xt ? xt.iterator : t,
                  qt = xt ? xt.toStringTag : t,
                  Wi = (function () {
                    try {
                      var e = Xt(ae, "defineProperty");
                      return e({}, "", {}), e;
                    } catch {}
                  })(),
                  Q_ = N.clearTimeout !== Ie.clearTimeout && N.clearTimeout,
                  z_ = P && P.now !== Ie.Date.now && P.now,
                  Y_ = N.setTimeout !== Ie.setTimeout && N.setTimeout,
                  Hi = Ee.ceil,
                  Vi = Ee.floor,
                  Ma = ae.getOwnPropertySymbols,
                  X_ = Bi ? Bi.isBuffer : t,
                  el = N.isFinite,
                  Z_ = Gi.join,
                  eg = qr(ae.keys, ae),
                  Me = Ee.max,
                  Re = Ee.min,
                  tg = P.now,
                  ng = N.parseInt,
                  tl = Ee.random,
                  ig = Gi.reverse,
                  Sa = Xt(N, "DataView"),
                  zn = Xt(N, "Map"),
                  Ta = Xt(N, "Promise"),
                  Mn = Xt(N, "Set"),
                  Yn = Xt(N, "WeakMap"),
                  Xn = Xt(ae, "create"),
                  Ji = Yn && new Yn(),
                  Sn = {},
                  sg = Zt(Sa),
                  ag = Zt(zn),
                  og = Zt(Ta),
                  rg = Zt(Mn),
                  lg = Zt(Yn),
                  $i = xt ? xt.prototype : t,
                  Zn = $i ? $i.valueOf : t,
                  nl = $i ? $i.toString : t;
                function m(e) {
                  if (he(e) && !H(e) && !(e instanceof Q)) {
                    if (e instanceof Ye) return e;
                    if (ne.call(e, "__wrapped__")) return ic(e);
                  }
                  return new Ye(e);
                }
                var Tn = (function () {
                  function e() {}
                  return function (n) {
                    if (!de(n)) return {};
                    if (Yr) return Yr(n);
                    e.prototype = n;
                    var i = new e();
                    return (e.prototype = t), i;
                  };
                })();
                function Ki() {}
                function Ye(e, n) {
                  (this.__wrapped__ = e),
                    (this.__actions__ = []),
                    (this.__chain__ = !!n),
                    (this.__index__ = 0),
                    (this.__values__ = t);
                }
                (m.templateSettings = {
                  escape: If,
                  evaluate: yf,
                  interpolate: dr,
                  variable: "",
                  imports: { _: m },
                }),
                  (m.prototype = Ki.prototype),
                  (m.prototype.constructor = m),
                  (Ye.prototype = Tn(Ki.prototype)),
                  (Ye.prototype.constructor = Ye);
                function Q(e) {
                  (this.__wrapped__ = e),
                    (this.__actions__ = []),
                    (this.__dir__ = 1),
                    (this.__filtered__ = !1),
                    (this.__iteratees__ = []),
                    (this.__takeCount__ = ct),
                    (this.__views__ = []);
                }
                function cg() {
                  var e = new Q(this.__wrapped__);
                  return (
                    (e.__actions__ = Ge(this.__actions__)),
                    (e.__dir__ = this.__dir__),
                    (e.__filtered__ = this.__filtered__),
                    (e.__iteratees__ = Ge(this.__iteratees__)),
                    (e.__takeCount__ = this.__takeCount__),
                    (e.__views__ = Ge(this.__views__)),
                    e
                  );
                }
                function ug() {
                  if (this.__filtered__) {
                    var e = new Q(this);
                    (e.__dir__ = -1), (e.__filtered__ = !0);
                  } else (e = this.clone()), (e.__dir__ *= -1);
                  return e;
                }
                function dg() {
                  var e = this.__wrapped__.value(),
                    n = this.__dir__,
                    i = H(e),
                    o = n < 0,
                    c = i ? e.length : 0,
                    h = yp(0, c, this.__views__),
                    _ = h.start,
                    E = h.end,
                    T = E - _,
                    A = o ? E : _ - 1,
                    O = this.__iteratees__,
                    b = O.length,
                    L = 0,
                    w = Re(T, this.__takeCount__);
                  if (!i || (!o && c == T && w == T))
                    return Nl(e, this.__actions__);
                  var U = [];
                  e: for (; T-- && L < w; ) {
                    A += n;
                    for (var J = -1, F = e[A]; ++J < b; ) {
                      var j = O[J],
                        z = j.iteratee,
                        He = j.type,
                        De = z(F);
                      if (He == af) F = De;
                      else if (!De) {
                        if (He == or) continue e;
                        break e;
                      }
                    }
                    U[L++] = F;
                  }
                  return U;
                }
                (Q.prototype = Tn(Ki.prototype)), (Q.prototype.constructor = Q);
                function jt(e) {
                  var n = -1,
                    i = e == null ? 0 : e.length;
                  for (this.clear(); ++n < i; ) {
                    var o = e[n];
                    this.set(o[0], o[1]);
                  }
                }
                function mg() {
                  (this.__data__ = Xn ? Xn(null) : {}), (this.size = 0);
                }
                function hg(e) {
                  var n = this.has(e) && delete this.__data__[e];
                  return (this.size -= n ? 1 : 0), n;
                }
                function fg(e) {
                  var n = this.__data__;
                  if (Xn) {
                    var i = n[e];
                    return i === R ? t : i;
                  }
                  return ne.call(n, e) ? n[e] : t;
                }
                function _g(e) {
                  var n = this.__data__;
                  return Xn ? n[e] !== t : ne.call(n, e);
                }
                function gg(e, n) {
                  var i = this.__data__;
                  return (
                    (this.size += this.has(e) ? 0 : 1),
                    (i[e] = Xn && n === t ? R : n),
                    this
                  );
                }
                (jt.prototype.clear = mg),
                  (jt.prototype.delete = hg),
                  (jt.prototype.get = fg),
                  (jt.prototype.has = _g),
                  (jt.prototype.set = gg);
                function It(e) {
                  var n = -1,
                    i = e == null ? 0 : e.length;
                  for (this.clear(); ++n < i; ) {
                    var o = e[n];
                    this.set(o[0], o[1]);
                  }
                }
                function pg() {
                  (this.__data__ = []), (this.size = 0);
                }
                function Eg(e) {
                  var n = this.__data__,
                    i = qi(n, e);
                  if (i < 0) return !1;
                  var o = n.length - 1;
                  return i == o ? n.pop() : ki.call(n, i, 1), --this.size, !0;
                }
                function Mg(e) {
                  var n = this.__data__,
                    i = qi(n, e);
                  return i < 0 ? t : n[i][1];
                }
                function Sg(e) {
                  return qi(this.__data__, e) > -1;
                }
                function Tg(e, n) {
                  var i = this.__data__,
                    o = qi(i, e);
                  return (
                    o < 0 ? (++this.size, i.push([e, n])) : (i[o][1] = n), this
                  );
                }
                (It.prototype.clear = pg),
                  (It.prototype.delete = Eg),
                  (It.prototype.get = Mg),
                  (It.prototype.has = Sg),
                  (It.prototype.set = Tg);
                function yt(e) {
                  var n = -1,
                    i = e == null ? 0 : e.length;
                  for (this.clear(); ++n < i; ) {
                    var o = e[n];
                    this.set(o[0], o[1]);
                  }
                }
                function Ig() {
                  (this.size = 0),
                    (this.__data__ = {
                      hash: new jt(),
                      map: new (zn || It)(),
                      string: new jt(),
                    });
                }
                function yg(e) {
                  var n = as(this, e).delete(e);
                  return (this.size -= n ? 1 : 0), n;
                }
                function Cg(e) {
                  return as(this, e).get(e);
                }
                function Rg(e) {
                  return as(this, e).has(e);
                }
                function Ng(e, n) {
                  var i = as(this, e),
                    o = i.size;
                  return i.set(e, n), (this.size += i.size == o ? 0 : 1), this;
                }
                (yt.prototype.clear = Ig),
                  (yt.prototype.delete = yg),
                  (yt.prototype.get = Cg),
                  (yt.prototype.has = Rg),
                  (yt.prototype.set = Ng);
                function Qt(e) {
                  var n = -1,
                    i = e == null ? 0 : e.length;
                  for (this.__data__ = new yt(); ++n < i; ) this.add(e[n]);
                }
                function Ag(e) {
                  return this.__data__.set(e, R), this;
                }
                function Og(e) {
                  return this.__data__.has(e);
                }
                (Qt.prototype.add = Qt.prototype.push = Ag),
                  (Qt.prototype.has = Og);
                function at(e) {
                  var n = (this.__data__ = new It(e));
                  this.size = n.size;
                }
                function bg() {
                  (this.__data__ = new It()), (this.size = 0);
                }
                function Dg(e) {
                  var n = this.__data__,
                    i = n.delete(e);
                  return (this.size = n.size), i;
                }
                function Lg(e) {
                  return this.__data__.get(e);
                }
                function vg(e) {
                  return this.__data__.has(e);
                }
                function Gg(e, n) {
                  var i = this.__data__;
                  if (i instanceof It) {
                    var o = i.__data__;
                    if (!zn || o.length < l - 1)
                      return o.push([e, n]), (this.size = ++i.size), this;
                    i = this.__data__ = new yt(o);
                  }
                  return i.set(e, n), (this.size = i.size), this;
                }
                (at.prototype.clear = bg),
                  (at.prototype.delete = Dg),
                  (at.prototype.get = Lg),
                  (at.prototype.has = vg),
                  (at.prototype.set = Gg);
                function il(e, n) {
                  var i = H(e),
                    o = !i && en(e),
                    c = !i && !o && Wt(e),
                    h = !i && !o && !c && Rn(e),
                    _ = i || o || c || h,
                    E = _ ? _a(e.length, V_) : [],
                    T = E.length;
                  for (var A in e)
                    (n || ne.call(e, A)) &&
                      !(
                        _ &&
                        (A == "length" ||
                          (c && (A == "offset" || A == "parent")) ||
                          (h &&
                            (A == "buffer" ||
                              A == "byteLength" ||
                              A == "byteOffset")) ||
                          At(A, T))
                      ) &&
                      E.push(A);
                  return E;
                }
                function sl(e) {
                  var n = e.length;
                  return n ? e[va(0, n - 1)] : t;
                }
                function Pg(e, n) {
                  return os(Ge(e), zt(n, 0, e.length));
                }
                function wg(e) {
                  return os(Ge(e));
                }
                function Ia(e, n, i) {
                  ((i !== t && !ot(e[n], i)) || (i === t && !(n in e))) &&
                    Ct(e, n, i);
                }
                function ei(e, n, i) {
                  var o = e[n];
                  (!(ne.call(e, n) && ot(o, i)) || (i === t && !(n in e))) &&
                    Ct(e, n, i);
                }
                function qi(e, n) {
                  for (var i = e.length; i--; ) if (ot(e[i][0], n)) return i;
                  return -1;
                }
                function xg(e, n, i, o) {
                  return (
                    Bt(e, function (c, h, _) {
                      n(o, c, i(c), _);
                    }),
                    o
                  );
                }
                function al(e, n) {
                  return e && dt(n, Se(n), e);
                }
                function Bg(e, n) {
                  return e && dt(n, we(n), e);
                }
                function Ct(e, n, i) {
                  n == "__proto__" && Wi
                    ? Wi(e, n, {
                        configurable: !0,
                        enumerable: !0,
                        value: i,
                        writable: !0,
                      })
                    : (e[n] = i);
                }
                function ya(e, n) {
                  for (
                    var i = -1, o = n.length, c = C(o), h = e == null;
                    ++i < o;

                  )
                    c[i] = h ? t : io(e, n[i]);
                  return c;
                }
                function zt(e, n, i) {
                  return (
                    e === e &&
                      (i !== t && (e = e <= i ? e : i),
                      n !== t && (e = e >= n ? e : n)),
                    e
                  );
                }
                function Xe(e, n, i, o, c, h) {
                  var _,
                    E = n & v,
                    T = n & k,
                    A = n & $;
                  if ((i && (_ = c ? i(e, o, c, h) : i(e)), _ !== t)) return _;
                  if (!de(e)) return e;
                  var O = H(e);
                  if (O) {
                    if (((_ = Rp(e)), !E)) return Ge(e, _);
                  } else {
                    var b = Ne(e),
                      L = b == Ri || b == rr;
                    if (Wt(e)) return bl(e, E);
                    if (b == Tt || b == dn || (L && !c)) {
                      if (((_ = T || L ? {} : jl(e)), !E))
                        return T ? fp(e, Bg(_, e)) : hp(e, al(_, e));
                    } else {
                      if (!oe[b]) return c ? e : {};
                      _ = Np(e, b, E);
                    }
                  }
                  h || (h = new at());
                  var w = h.get(e);
                  if (w) return w;
                  h.set(e, _),
                    yc(e)
                      ? e.forEach(function (F) {
                          _.add(Xe(F, n, i, F, e, h));
                        })
                      : Tc(e) &&
                        e.forEach(function (F, j) {
                          _.set(j, Xe(F, n, i, j, e, h));
                        });
                  var U = A ? (T ? Va : Ha) : T ? we : Se,
                    J = O ? t : U(e);
                  return (
                    Qe(J || e, function (F, j) {
                      J && ((j = F), (F = e[j])),
                        ei(_, j, Xe(F, n, i, j, e, h));
                    }),
                    _
                  );
                }
                function Ug(e) {
                  var n = Se(e);
                  return function (i) {
                    return ol(i, e, n);
                  };
                }
                function ol(e, n, i) {
                  var o = i.length;
                  if (e == null) return !o;
                  for (e = ae(e); o--; ) {
                    var c = i[o],
                      h = n[c],
                      _ = e[c];
                    if ((_ === t && !(c in e)) || !h(_)) return !1;
                  }
                  return !0;
                }
                function rl(e, n, i) {
                  if (typeof e != "function") throw new ze(f);
                  return ri(function () {
                    e.apply(t, i);
                  }, n);
                }
                function ti(e, n, i, o) {
                  var c = -1,
                    h = Di,
                    _ = !0,
                    E = e.length,
                    T = [],
                    A = n.length;
                  if (!E) return T;
                  i && (n = ue(n, Fe(i))),
                    o
                      ? ((h = ca), (_ = !1))
                      : n.length >= l && ((h = jn), (_ = !1), (n = new Qt(n)));
                  e: for (; ++c < E; ) {
                    var O = e[c],
                      b = i == null ? O : i(O);
                    if (((O = o || O !== 0 ? O : 0), _ && b === b)) {
                      for (var L = A; L--; ) if (n[L] === b) continue e;
                      T.push(O);
                    } else h(n, b, o) || T.push(O);
                  }
                  return T;
                }
                var Bt = Pl(ut),
                  ll = Pl(Ra, !0);
                function Fg(e, n) {
                  var i = !0;
                  return (
                    Bt(e, function (o, c, h) {
                      return (i = !!n(o, c, h)), i;
                    }),
                    i
                  );
                }
                function ji(e, n, i) {
                  for (var o = -1, c = e.length; ++o < c; ) {
                    var h = e[o],
                      _ = n(h);
                    if (_ != null && (E === t ? _ === _ && !We(_) : i(_, E)))
                      var E = _,
                        T = h;
                  }
                  return T;
                }
                function kg(e, n, i, o) {
                  var c = e.length;
                  for (
                    i = V(i),
                      i < 0 && (i = -i > c ? 0 : c + i),
                      o = o === t || o > c ? c : V(o),
                      o < 0 && (o += c),
                      o = i > o ? 0 : Rc(o);
                    i < o;

                  )
                    e[i++] = n;
                  return e;
                }
                function cl(e, n) {
                  var i = [];
                  return (
                    Bt(e, function (o, c, h) {
                      n(o, c, h) && i.push(o);
                    }),
                    i
                  );
                }
                function ye(e, n, i, o, c) {
                  var h = -1,
                    _ = e.length;
                  for (i || (i = Op), c || (c = []); ++h < _; ) {
                    var E = e[h];
                    n > 0 && i(E)
                      ? n > 1
                        ? ye(E, n - 1, i, o, c)
                        : Pt(c, E)
                      : o || (c[c.length] = E);
                  }
                  return c;
                }
                var Ca = wl(),
                  ul = wl(!0);
                function ut(e, n) {
                  return e && Ca(e, n, Se);
                }
                function Ra(e, n) {
                  return e && ul(e, n, Se);
                }
                function Qi(e, n) {
                  return Gt(n, function (i) {
                    return Ot(e[i]);
                  });
                }
                function Yt(e, n) {
                  n = Ft(n, e);
                  for (var i = 0, o = n.length; e != null && i < o; )
                    e = e[mt(n[i++])];
                  return i && i == o ? e : t;
                }
                function dl(e, n, i) {
                  var o = n(e);
                  return H(e) ? o : Pt(o, i(e));
                }
                function Oe(e) {
                  return e == null
                    ? e === t
                      ? _f
                      : hf
                    : qt && qt in ae(e)
                    ? Ip(e)
                    : wp(e);
                }
                function Na(e, n) {
                  return e > n;
                }
                function Wg(e, n) {
                  return e != null && ne.call(e, n);
                }
                function Hg(e, n) {
                  return e != null && n in ae(e);
                }
                function Vg(e, n, i) {
                  return e >= Re(n, i) && e < Me(n, i);
                }
                function Aa(e, n, i) {
                  for (
                    var o = i ? ca : Di,
                      c = e[0].length,
                      h = e.length,
                      _ = h,
                      E = C(h),
                      T = 1 / 0,
                      A = [];
                    _--;

                  ) {
                    var O = e[_];
                    _ && n && (O = ue(O, Fe(n))),
                      (T = Re(O.length, T)),
                      (E[_] =
                        !i && (n || (c >= 120 && O.length >= 120))
                          ? new Qt(_ && O)
                          : t);
                  }
                  O = e[0];
                  var b = -1,
                    L = E[0];
                  e: for (; ++b < c && A.length < T; ) {
                    var w = O[b],
                      U = n ? n(w) : w;
                    if (
                      ((w = i || w !== 0 ? w : 0), !(L ? jn(L, U) : o(A, U, i)))
                    ) {
                      for (_ = h; --_; ) {
                        var J = E[_];
                        if (!(J ? jn(J, U) : o(e[_], U, i))) continue e;
                      }
                      L && L.push(U), A.push(w);
                    }
                  }
                  return A;
                }
                function Jg(e, n, i, o) {
                  return (
                    ut(e, function (c, h, _) {
                      n(o, i(c), h, _);
                    }),
                    o
                  );
                }
                function ni(e, n, i) {
                  (n = Ft(n, e)), (e = Xl(e, n));
                  var o = e == null ? e : e[mt(et(n))];
                  return o == null ? t : Ue(o, e, i);
                }
                function ml(e) {
                  return he(e) && Oe(e) == dn;
                }
                function $g(e) {
                  return he(e) && Oe(e) == qn;
                }
                function Kg(e) {
                  return he(e) && Oe(e) == Hn;
                }
                function ii(e, n, i, o, c) {
                  return e === n
                    ? !0
                    : e == null || n == null || (!he(e) && !he(n))
                    ? e !== e && n !== n
                    : qg(e, n, i, o, ii, c);
                }
                function qg(e, n, i, o, c, h) {
                  var _ = H(e),
                    E = H(n),
                    T = _ ? yi : Ne(e),
                    A = E ? yi : Ne(n);
                  (T = T == dn ? Tt : T), (A = A == dn ? Tt : A);
                  var O = T == Tt,
                    b = A == Tt,
                    L = T == A;
                  if (L && Wt(e)) {
                    if (!Wt(n)) return !1;
                    (_ = !0), (O = !1);
                  }
                  if (L && !O)
                    return (
                      h || (h = new at()),
                      _ || Rn(e)
                        ? $l(e, n, i, o, c, h)
                        : Sp(e, n, T, i, o, c, h)
                    );
                  if (!(i & se)) {
                    var w = O && ne.call(e, "__wrapped__"),
                      U = b && ne.call(n, "__wrapped__");
                    if (w || U) {
                      var J = w ? e.value() : e,
                        F = U ? n.value() : n;
                      return h || (h = new at()), c(J, F, i, o, h);
                    }
                  }
                  return L ? (h || (h = new at()), Tp(e, n, i, o, c, h)) : !1;
                }
                function jg(e) {
                  return he(e) && Ne(e) == nt;
                }
                function Oa(e, n, i, o) {
                  var c = i.length,
                    h = c,
                    _ = !o;
                  if (e == null) return !h;
                  for (e = ae(e); c--; ) {
                    var E = i[c];
                    if (_ && E[2] ? E[1] !== e[E[0]] : !(E[0] in e)) return !1;
                  }
                  for (; ++c < h; ) {
                    E = i[c];
                    var T = E[0],
                      A = e[T],
                      O = E[1];
                    if (_ && E[2]) {
                      if (A === t && !(T in e)) return !1;
                    } else {
                      var b = new at();
                      if (o) var L = o(A, O, T, e, n, b);
                      if (!(L === t ? ii(O, A, se | le, o, b) : L)) return !1;
                    }
                  }
                  return !0;
                }
                function hl(e) {
                  if (!de(e) || Dp(e)) return !1;
                  var n = Ot(e) ? j_ : Uf;
                  return n.test(Zt(e));
                }
                function Qg(e) {
                  return he(e) && Oe(e) == Jn;
                }
                function zg(e) {
                  return he(e) && Ne(e) == it;
                }
                function Yg(e) {
                  return he(e) && ms(e.length) && !!ce[Oe(e)];
                }
                function fl(e) {
                  return typeof e == "function"
                    ? e
                    : e == null
                    ? xe
                    : typeof e == "object"
                    ? H(e)
                      ? pl(e[0], e[1])
                      : gl(e)
                    : xc(e);
                }
                function ba(e) {
                  if (!oi(e)) return eg(e);
                  var n = [];
                  for (var i in ae(e))
                    ne.call(e, i) && i != "constructor" && n.push(i);
                  return n;
                }
                function Xg(e) {
                  if (!de(e)) return Pp(e);
                  var n = oi(e),
                    i = [];
                  for (var o in e)
                    (o == "constructor" && (n || !ne.call(e, o))) || i.push(o);
                  return i;
                }
                function Da(e, n) {
                  return e < n;
                }
                function _l(e, n) {
                  var i = -1,
                    o = Pe(e) ? C(e.length) : [];
                  return (
                    Bt(e, function (c, h, _) {
                      o[++i] = n(c, h, _);
                    }),
                    o
                  );
                }
                function gl(e) {
                  var n = $a(e);
                  return n.length == 1 && n[0][2]
                    ? zl(n[0][0], n[0][1])
                    : function (i) {
                        return i === e || Oa(i, e, n);
                      };
                }
                function pl(e, n) {
                  return qa(e) && Ql(n)
                    ? zl(mt(e), n)
                    : function (i) {
                        var o = io(i, e);
                        return o === t && o === n
                          ? so(i, e)
                          : ii(n, o, se | le);
                      };
                }
                function zi(e, n, i, o, c) {
                  e !== n &&
                    Ca(
                      n,
                      function (h, _) {
                        if ((c || (c = new at()), de(h)))
                          Zg(e, n, _, i, zi, o, c);
                        else {
                          var E = o ? o(Qa(e, _), h, _ + "", e, n, c) : t;
                          E === t && (E = h), Ia(e, _, E);
                        }
                      },
                      we
                    );
                }
                function Zg(e, n, i, o, c, h, _) {
                  var E = Qa(e, i),
                    T = Qa(n, i),
                    A = _.get(T);
                  if (A) {
                    Ia(e, i, A);
                    return;
                  }
                  var O = h ? h(E, T, i + "", e, n, _) : t,
                    b = O === t;
                  if (b) {
                    var L = H(T),
                      w = !L && Wt(T),
                      U = !L && !w && Rn(T);
                    (O = T),
                      L || w || U
                        ? H(E)
                          ? (O = E)
                          : _e(E)
                          ? (O = Ge(E))
                          : w
                          ? ((b = !1), (O = bl(T, !0)))
                          : U
                          ? ((b = !1), (O = Dl(T, !0)))
                          : (O = [])
                        : li(T) || en(T)
                        ? ((O = E),
                          en(E)
                            ? (O = Nc(E))
                            : (!de(E) || Ot(E)) && (O = jl(T)))
                        : (b = !1);
                  }
                  b && (_.set(T, O), c(O, T, o, h, _), _.delete(T)),
                    Ia(e, i, O);
                }
                function El(e, n) {
                  var i = e.length;
                  if (i) return (n += n < 0 ? i : 0), At(n, i) ? e[n] : t;
                }
                function Ml(e, n, i) {
                  n.length
                    ? (n = ue(n, function (h) {
                        return H(h)
                          ? function (_) {
                              return Yt(_, h.length === 1 ? h[0] : h);
                            }
                          : h;
                      }))
                    : (n = [xe]);
                  var o = -1;
                  n = ue(n, Fe(x()));
                  var c = _l(e, function (h, _, E) {
                    var T = ue(n, function (A) {
                      return A(h);
                    });
                    return { criteria: T, index: ++o, value: h };
                  });
                  return N_(c, function (h, _) {
                    return mp(h, _, i);
                  });
                }
                function ep(e, n) {
                  return Sl(e, n, function (i, o) {
                    return so(e, o);
                  });
                }
                function Sl(e, n, i) {
                  for (var o = -1, c = n.length, h = {}; ++o < c; ) {
                    var _ = n[o],
                      E = Yt(e, _);
                    i(E, _) && si(h, Ft(_, e), E);
                  }
                  return h;
                }
                function tp(e) {
                  return function (n) {
                    return Yt(n, e);
                  };
                }
                function La(e, n, i, o) {
                  var c = o ? R_ : fn,
                    h = -1,
                    _ = n.length,
                    E = e;
                  for (
                    e === n && (n = Ge(n)), i && (E = ue(e, Fe(i)));
                    ++h < _;

                  )
                    for (
                      var T = 0, A = n[h], O = i ? i(A) : A;
                      (T = c(E, O, T, o)) > -1;

                    )
                      E !== e && ki.call(E, T, 1), ki.call(e, T, 1);
                  return e;
                }
                function Tl(e, n) {
                  for (var i = e ? n.length : 0, o = i - 1; i--; ) {
                    var c = n[i];
                    if (i == o || c !== h) {
                      var h = c;
                      At(c) ? ki.call(e, c, 1) : wa(e, c);
                    }
                  }
                  return e;
                }
                function va(e, n) {
                  return e + Vi(tl() * (n - e + 1));
                }
                function np(e, n, i, o) {
                  for (
                    var c = -1, h = Me(Hi((n - e) / (i || 1)), 0), _ = C(h);
                    h--;

                  )
                    (_[o ? h : ++c] = e), (e += i);
                  return _;
                }
                function Ga(e, n) {
                  var i = "";
                  if (!e || n < 1 || n > un) return i;
                  do n % 2 && (i += e), (n = Vi(n / 2)), n && (e += e);
                  while (n);
                  return i;
                }
                function K(e, n) {
                  return za(Yl(e, n, xe), e + "");
                }
                function ip(e) {
                  return sl(Nn(e));
                }
                function sp(e, n) {
                  var i = Nn(e);
                  return os(i, zt(n, 0, i.length));
                }
                function si(e, n, i, o) {
                  if (!de(e)) return e;
                  n = Ft(n, e);
                  for (
                    var c = -1, h = n.length, _ = h - 1, E = e;
                    E != null && ++c < h;

                  ) {
                    var T = mt(n[c]),
                      A = i;
                    if (
                      T === "__proto__" ||
                      T === "constructor" ||
                      T === "prototype"
                    )
                      return e;
                    if (c != _) {
                      var O = E[T];
                      (A = o ? o(O, T, E) : t),
                        A === t && (A = de(O) ? O : At(n[c + 1]) ? [] : {});
                    }
                    ei(E, T, A), (E = E[T]);
                  }
                  return e;
                }
                var Il = Ji
                    ? function (e, n) {
                        return Ji.set(e, n), e;
                      }
                    : xe,
                  ap = Wi
                    ? function (e, n) {
                        return Wi(e, "toString", {
                          configurable: !0,
                          enumerable: !1,
                          value: oo(n),
                          writable: !0,
                        });
                      }
                    : xe;
                function op(e) {
                  return os(Nn(e));
                }
                function Ze(e, n, i) {
                  var o = -1,
                    c = e.length;
                  n < 0 && (n = -n > c ? 0 : c + n),
                    (i = i > c ? c : i),
                    i < 0 && (i += c),
                    (c = n > i ? 0 : (i - n) >>> 0),
                    (n >>>= 0);
                  for (var h = C(c); ++o < c; ) h[o] = e[o + n];
                  return h;
                }
                function rp(e, n) {
                  var i;
                  return (
                    Bt(e, function (o, c, h) {
                      return (i = n(o, c, h)), !i;
                    }),
                    !!i
                  );
                }
                function Yi(e, n, i) {
                  var o = 0,
                    c = e == null ? o : e.length;
                  if (typeof n == "number" && n === n && c <= cf) {
                    for (; o < c; ) {
                      var h = (o + c) >>> 1,
                        _ = e[h];
                      _ !== null && !We(_) && (i ? _ <= n : _ < n)
                        ? (o = h + 1)
                        : (c = h);
                    }
                    return c;
                  }
                  return Pa(e, n, xe, i);
                }
                function Pa(e, n, i, o) {
                  var c = 0,
                    h = e == null ? 0 : e.length;
                  if (h === 0) return 0;
                  n = i(n);
                  for (
                    var _ = n !== n, E = n === null, T = We(n), A = n === t;
                    c < h;

                  ) {
                    var O = Vi((c + h) / 2),
                      b = i(e[O]),
                      L = b !== t,
                      w = b === null,
                      U = b === b,
                      J = We(b);
                    if (_) var F = o || U;
                    else
                      A
                        ? (F = U && (o || L))
                        : E
                        ? (F = U && L && (o || !w))
                        : T
                        ? (F = U && L && !w && (o || !J))
                        : w || J
                        ? (F = !1)
                        : (F = o ? b <= n : b < n);
                    F ? (c = O + 1) : (h = O);
                  }
                  return Re(h, lf);
                }
                function yl(e, n) {
                  for (var i = -1, o = e.length, c = 0, h = []; ++i < o; ) {
                    var _ = e[i],
                      E = n ? n(_) : _;
                    if (!i || !ot(E, T)) {
                      var T = E;
                      h[c++] = _ === 0 ? 0 : _;
                    }
                  }
                  return h;
                }
                function Cl(e) {
                  return typeof e == "number" ? e : We(e) ? Ii : +e;
                }
                function ke(e) {
                  if (typeof e == "string") return e;
                  if (H(e)) return ue(e, ke) + "";
                  if (We(e)) return nl ? nl.call(e) : "";
                  var n = e + "";
                  return n == "0" && 1 / e == -1 / 0 ? "-0" : n;
                }
                function Ut(e, n, i) {
                  var o = -1,
                    c = Di,
                    h = e.length,
                    _ = !0,
                    E = [],
                    T = E;
                  if (i) (_ = !1), (c = ca);
                  else if (h >= l) {
                    var A = n ? null : Ep(e);
                    if (A) return vi(A);
                    (_ = !1), (c = jn), (T = new Qt());
                  } else T = n ? [] : E;
                  e: for (; ++o < h; ) {
                    var O = e[o],
                      b = n ? n(O) : O;
                    if (((O = i || O !== 0 ? O : 0), _ && b === b)) {
                      for (var L = T.length; L--; ) if (T[L] === b) continue e;
                      n && T.push(b), E.push(O);
                    } else c(T, b, i) || (T !== E && T.push(b), E.push(O));
                  }
                  return E;
                }
                function wa(e, n) {
                  return (
                    (n = Ft(n, e)),
                    (e = Xl(e, n)),
                    e == null || delete e[mt(et(n))]
                  );
                }
                function Rl(e, n, i, o) {
                  return si(e, n, i(Yt(e, n)), o);
                }
                function Xi(e, n, i, o) {
                  for (
                    var c = e.length, h = o ? c : -1;
                    (o ? h-- : ++h < c) && n(e[h], h, e);

                  );
                  return i
                    ? Ze(e, o ? 0 : h, o ? h + 1 : c)
                    : Ze(e, o ? h + 1 : 0, o ? c : h);
                }
                function Nl(e, n) {
                  var i = e;
                  return (
                    i instanceof Q && (i = i.value()),
                    ua(
                      n,
                      function (o, c) {
                        return c.func.apply(c.thisArg, Pt([o], c.args));
                      },
                      i
                    )
                  );
                }
                function xa(e, n, i) {
                  var o = e.length;
                  if (o < 2) return o ? Ut(e[0]) : [];
                  for (var c = -1, h = C(o); ++c < o; )
                    for (var _ = e[c], E = -1; ++E < o; )
                      E != c && (h[c] = ti(h[c] || _, e[E], n, i));
                  return Ut(ye(h, 1), n, i);
                }
                function Al(e, n, i) {
                  for (
                    var o = -1, c = e.length, h = n.length, _ = {};
                    ++o < c;

                  ) {
                    var E = o < h ? n[o] : t;
                    i(_, e[o], E);
                  }
                  return _;
                }
                function Ba(e) {
                  return _e(e) ? e : [];
                }
                function Ua(e) {
                  return typeof e == "function" ? e : xe;
                }
                function Ft(e, n) {
                  return H(e) ? e : qa(e, n) ? [e] : nc(te(e));
                }
                var lp = K;
                function kt(e, n, i) {
                  var o = e.length;
                  return (i = i === t ? o : i), !n && i >= o ? e : Ze(e, n, i);
                }
                var Ol =
                  Q_ ||
                  function (e) {
                    return Ie.clearTimeout(e);
                  };
                function bl(e, n) {
                  if (n) return e.slice();
                  var i = e.length,
                    o = zr ? zr(i) : new e.constructor(i);
                  return e.copy(o), o;
                }
                function Fa(e) {
                  var n = new e.constructor(e.byteLength);
                  return new Ui(n).set(new Ui(e)), n;
                }
                function cp(e, n) {
                  var i = n ? Fa(e.buffer) : e.buffer;
                  return new e.constructor(i, e.byteOffset, e.byteLength);
                }
                function up(e) {
                  var n = new e.constructor(e.source, mr.exec(e));
                  return (n.lastIndex = e.lastIndex), n;
                }
                function dp(e) {
                  return Zn ? ae(Zn.call(e)) : {};
                }
                function Dl(e, n) {
                  var i = n ? Fa(e.buffer) : e.buffer;
                  return new e.constructor(i, e.byteOffset, e.length);
                }
                function Ll(e, n) {
                  if (e !== n) {
                    var i = e !== t,
                      o = e === null,
                      c = e === e,
                      h = We(e),
                      _ = n !== t,
                      E = n === null,
                      T = n === n,
                      A = We(n);
                    if (
                      (!E && !A && !h && e > n) ||
                      (h && _ && T && !E && !A) ||
                      (o && _ && T) ||
                      (!i && T) ||
                      !c
                    )
                      return 1;
                    if (
                      (!o && !h && !A && e < n) ||
                      (A && i && c && !o && !h) ||
                      (E && i && c) ||
                      (!_ && c) ||
                      !T
                    )
                      return -1;
                  }
                  return 0;
                }
                function mp(e, n, i) {
                  for (
                    var o = -1,
                      c = e.criteria,
                      h = n.criteria,
                      _ = c.length,
                      E = i.length;
                    ++o < _;

                  ) {
                    var T = Ll(c[o], h[o]);
                    if (T) {
                      if (o >= E) return T;
                      var A = i[o];
                      return T * (A == "desc" ? -1 : 1);
                    }
                  }
                  return e.index - n.index;
                }
                function vl(e, n, i, o) {
                  for (
                    var c = -1,
                      h = e.length,
                      _ = i.length,
                      E = -1,
                      T = n.length,
                      A = Me(h - _, 0),
                      O = C(T + A),
                      b = !o;
                    ++E < T;

                  )
                    O[E] = n[E];
                  for (; ++c < _; ) (b || c < h) && (O[i[c]] = e[c]);
                  for (; A--; ) O[E++] = e[c++];
                  return O;
                }
                function Gl(e, n, i, o) {
                  for (
                    var c = -1,
                      h = e.length,
                      _ = -1,
                      E = i.length,
                      T = -1,
                      A = n.length,
                      O = Me(h - E, 0),
                      b = C(O + A),
                      L = !o;
                    ++c < O;

                  )
                    b[c] = e[c];
                  for (var w = c; ++T < A; ) b[w + T] = n[T];
                  for (; ++_ < E; ) (L || c < h) && (b[w + i[_]] = e[c++]);
                  return b;
                }
                function Ge(e, n) {
                  var i = -1,
                    o = e.length;
                  for (n || (n = C(o)); ++i < o; ) n[i] = e[i];
                  return n;
                }
                function dt(e, n, i, o) {
                  var c = !i;
                  i || (i = {});
                  for (var h = -1, _ = n.length; ++h < _; ) {
                    var E = n[h],
                      T = o ? o(i[E], e[E], E, i, e) : t;
                    T === t && (T = e[E]), c ? Ct(i, E, T) : ei(i, E, T);
                  }
                  return i;
                }
                function hp(e, n) {
                  return dt(e, Ka(e), n);
                }
                function fp(e, n) {
                  return dt(e, Kl(e), n);
                }
                function Zi(e, n) {
                  return function (i, o) {
                    var c = H(i) ? M_ : xg,
                      h = n ? n() : {};
                    return c(i, e, x(o, 2), h);
                  };
                }
                function In(e) {
                  return K(function (n, i) {
                    var o = -1,
                      c = i.length,
                      h = c > 1 ? i[c - 1] : t,
                      _ = c > 2 ? i[2] : t;
                    for (
                      h = e.length > 3 && typeof h == "function" ? (c--, h) : t,
                        _ &&
                          be(i[0], i[1], _) &&
                          ((h = c < 3 ? t : h), (c = 1)),
                        n = ae(n);
                      ++o < c;

                    ) {
                      var E = i[o];
                      E && e(n, E, o, h);
                    }
                    return n;
                  });
                }
                function Pl(e, n) {
                  return function (i, o) {
                    if (i == null) return i;
                    if (!Pe(i)) return e(i, o);
                    for (
                      var c = i.length, h = n ? c : -1, _ = ae(i);
                      (n ? h-- : ++h < c) && o(_[h], h, _) !== !1;

                    );
                    return i;
                  };
                }
                function wl(e) {
                  return function (n, i, o) {
                    for (var c = -1, h = ae(n), _ = o(n), E = _.length; E--; ) {
                      var T = _[e ? E : ++c];
                      if (i(h[T], T, h) === !1) break;
                    }
                    return n;
                  };
                }
                function _p(e, n, i) {
                  var o = n & ie,
                    c = ai(e);
                  function h() {
                    var _ = this && this !== Ie && this instanceof h ? c : e;
                    return _.apply(o ? i : this, arguments);
                  }
                  return h;
                }
                function xl(e) {
                  return function (n) {
                    n = te(n);
                    var i = _n(n) ? st(n) : t,
                      o = i ? i[0] : n.charAt(0),
                      c = i ? kt(i, 1).join("") : n.slice(1);
                    return o[e]() + c;
                  };
                }
                function yn(e) {
                  return function (n) {
                    return ua(Pc(Gc(n).replace(a_, "")), e, "");
                  };
                }
                function ai(e) {
                  return function () {
                    var n = arguments;
                    switch (n.length) {
                      case 0:
                        return new e();
                      case 1:
                        return new e(n[0]);
                      case 2:
                        return new e(n[0], n[1]);
                      case 3:
                        return new e(n[0], n[1], n[2]);
                      case 4:
                        return new e(n[0], n[1], n[2], n[3]);
                      case 5:
                        return new e(n[0], n[1], n[2], n[3], n[4]);
                      case 6:
                        return new e(n[0], n[1], n[2], n[3], n[4], n[5]);
                      case 7:
                        return new e(n[0], n[1], n[2], n[3], n[4], n[5], n[6]);
                    }
                    var i = Tn(e.prototype),
                      o = e.apply(i, n);
                    return de(o) ? o : i;
                  };
                }
                function gp(e, n, i) {
                  var o = ai(e);
                  function c() {
                    for (
                      var h = arguments.length, _ = C(h), E = h, T = Cn(c);
                      E--;

                    )
                      _[E] = arguments[E];
                    var A =
                      h < 3 && _[0] !== T && _[h - 1] !== T ? [] : wt(_, T);
                    if (((h -= A.length), h < i))
                      return Wl(e, n, es, c.placeholder, t, _, A, t, t, i - h);
                    var O = this && this !== Ie && this instanceof c ? o : e;
                    return Ue(O, this, _);
                  }
                  return c;
                }
                function Bl(e) {
                  return function (n, i, o) {
                    var c = ae(n);
                    if (!Pe(n)) {
                      var h = x(i, 3);
                      (n = Se(n)),
                        (i = function (E) {
                          return h(c[E], E, c);
                        });
                    }
                    var _ = e(n, i, o);
                    return _ > -1 ? c[h ? n[_] : _] : t;
                  };
                }
                function Ul(e) {
                  return Nt(function (n) {
                    var i = n.length,
                      o = i,
                      c = Ye.prototype.thru;
                    for (e && n.reverse(); o--; ) {
                      var h = n[o];
                      if (typeof h != "function") throw new ze(f);
                      if (c && !_ && ss(h) == "wrapper") var _ = new Ye([], !0);
                    }
                    for (o = _ ? o : i; ++o < i; ) {
                      h = n[o];
                      var E = ss(h),
                        T = E == "wrapper" ? Ja(h) : t;
                      T &&
                      ja(T[0]) &&
                      T[1] == (St | Ae | ve | kn) &&
                      !T[4].length &&
                      T[9] == 1
                        ? (_ = _[ss(T[0])].apply(_, T[3]))
                        : (_ = h.length == 1 && ja(h) ? _[E]() : _.thru(h));
                    }
                    return function () {
                      var A = arguments,
                        O = A[0];
                      if (_ && A.length == 1 && H(O)) return _.plant(O).value();
                      for (
                        var b = 0, L = i ? n[b].apply(this, A) : O;
                        ++b < i;

                      )
                        L = n[b].call(this, L);
                      return L;
                    };
                  });
                }
                function es(e, n, i, o, c, h, _, E, T, A) {
                  var O = n & St,
                    b = n & ie,
                    L = n & Te,
                    w = n & (Ae | lt),
                    U = n & Js,
                    J = L ? t : ai(e);
                  function F() {
                    for (var j = arguments.length, z = C(j), He = j; He--; )
                      z[He] = arguments[He];
                    if (w)
                      var De = Cn(F),
                        Ve = O_(z, De);
                    if (
                      (o && (z = vl(z, o, c, w)),
                      h && (z = Gl(z, h, _, w)),
                      (j -= Ve),
                      w && j < A)
                    ) {
                      var ge = wt(z, De);
                      return Wl(e, n, es, F.placeholder, i, z, ge, E, T, A - j);
                    }
                    var rt = b ? i : this,
                      Dt = L ? rt[e] : e;
                    return (
                      (j = z.length),
                      E ? (z = xp(z, E)) : U && j > 1 && z.reverse(),
                      O && T < j && (z.length = T),
                      this &&
                        this !== Ie &&
                        this instanceof F &&
                        (Dt = J || ai(Dt)),
                      Dt.apply(rt, z)
                    );
                  }
                  return F;
                }
                function Fl(e, n) {
                  return function (i, o) {
                    return Jg(i, e, n(o), {});
                  };
                }
                function ts(e, n) {
                  return function (i, o) {
                    var c;
                    if (i === t && o === t) return n;
                    if ((i !== t && (c = i), o !== t)) {
                      if (c === t) return o;
                      typeof i == "string" || typeof o == "string"
                        ? ((i = ke(i)), (o = ke(o)))
                        : ((i = Cl(i)), (o = Cl(o))),
                        (c = e(i, o));
                    }
                    return c;
                  };
                }
                function ka(e) {
                  return Nt(function (n) {
                    return (
                      (n = ue(n, Fe(x()))),
                      K(function (i) {
                        var o = this;
                        return e(n, function (c) {
                          return Ue(c, o, i);
                        });
                      })
                    );
                  });
                }
                function ns(e, n) {
                  n = n === t ? " " : ke(n);
                  var i = n.length;
                  if (i < 2) return i ? Ga(n, e) : n;
                  var o = Ga(n, Hi(e / gn(n)));
                  return _n(n) ? kt(st(o), 0, e).join("") : o.slice(0, e);
                }
                function pp(e, n, i, o) {
                  var c = n & ie,
                    h = ai(e);
                  function _() {
                    for (
                      var E = -1,
                        T = arguments.length,
                        A = -1,
                        O = o.length,
                        b = C(O + T),
                        L = this && this !== Ie && this instanceof _ ? h : e;
                      ++A < O;

                    )
                      b[A] = o[A];
                    for (; T--; ) b[A++] = arguments[++E];
                    return Ue(L, c ? i : this, b);
                  }
                  return _;
                }
                function kl(e) {
                  return function (n, i, o) {
                    return (
                      o && typeof o != "number" && be(n, i, o) && (i = o = t),
                      (n = bt(n)),
                      i === t ? ((i = n), (n = 0)) : (i = bt(i)),
                      (o = o === t ? (n < i ? 1 : -1) : bt(o)),
                      np(n, i, o, e)
                    );
                  };
                }
                function is(e) {
                  return function (n, i) {
                    return (
                      (typeof n == "string" && typeof i == "string") ||
                        ((n = tt(n)), (i = tt(i))),
                      e(n, i)
                    );
                  };
                }
                function Wl(e, n, i, o, c, h, _, E, T, A) {
                  var O = n & Ae,
                    b = O ? _ : t,
                    L = O ? t : _,
                    w = O ? h : t,
                    U = O ? t : h;
                  (n |= O ? ve : Fn),
                    (n &= ~(O ? Fn : ve)),
                    n & Be || (n &= -4);
                  var J = [e, n, c, w, b, U, L, E, T, A],
                    F = i.apply(t, J);
                  return ja(e) && Zl(F, J), (F.placeholder = o), ec(F, e, n);
                }
                function Wa(e) {
                  var n = Ee[e];
                  return function (i, o) {
                    if (
                      ((i = tt(i)),
                      (o = o == null ? 0 : Re(V(o), 292)),
                      o && el(i))
                    ) {
                      var c = (te(i) + "e").split("e"),
                        h = n(c[0] + "e" + (+c[1] + o));
                      return (
                        (c = (te(h) + "e").split("e")),
                        +(c[0] + "e" + (+c[1] - o))
                      );
                    }
                    return n(i);
                  };
                }
                var Ep =
                  Mn && 1 / vi(new Mn([, -0]))[1] == Ti
                    ? function (e) {
                        return new Mn(e);
                      }
                    : co;
                function Hl(e) {
                  return function (n) {
                    var i = Ne(n);
                    return i == nt ? pa(n) : i == it ? w_(n) : A_(n, e(n));
                  };
                }
                function Rt(e, n, i, o, c, h, _, E) {
                  var T = n & Te;
                  if (!T && typeof e != "function") throw new ze(f);
                  var A = o ? o.length : 0;
                  if (
                    (A || ((n &= -97), (o = c = t)),
                    (_ = _ === t ? _ : Me(V(_), 0)),
                    (E = E === t ? E : V(E)),
                    (A -= c ? c.length : 0),
                    n & Fn)
                  ) {
                    var O = o,
                      b = c;
                    o = c = t;
                  }
                  var L = T ? t : Ja(e),
                    w = [e, n, i, o, c, O, b, h, _, E];
                  if (
                    (L && Gp(w, L),
                    (e = w[0]),
                    (n = w[1]),
                    (i = w[2]),
                    (o = w[3]),
                    (c = w[4]),
                    (E = w[9] =
                      w[9] === t ? (T ? 0 : e.length) : Me(w[9] - A, 0)),
                    !E && n & (Ae | lt) && (n &= -25),
                    !n || n == ie)
                  )
                    var U = _p(e, n, i);
                  else
                    n == Ae || n == lt
                      ? (U = gp(e, n, E))
                      : (n == ve || n == (ie | ve)) && !c.length
                      ? (U = pp(e, n, i, o))
                      : (U = es.apply(t, w));
                  var J = L ? Il : Zl;
                  return ec(J(U, w), e, n);
                }
                function Vl(e, n, i, o) {
                  return e === t || (ot(e, En[i]) && !ne.call(o, i)) ? n : e;
                }
                function Jl(e, n, i, o, c, h) {
                  return (
                    de(e) &&
                      de(n) &&
                      (h.set(n, e), zi(e, n, t, Jl, h), h.delete(n)),
                    e
                  );
                }
                function Mp(e) {
                  return li(e) ? t : e;
                }
                function $l(e, n, i, o, c, h) {
                  var _ = i & se,
                    E = e.length,
                    T = n.length;
                  if (E != T && !(_ && T > E)) return !1;
                  var A = h.get(e),
                    O = h.get(n);
                  if (A && O) return A == n && O == e;
                  var b = -1,
                    L = !0,
                    w = i & le ? new Qt() : t;
                  for (h.set(e, n), h.set(n, e); ++b < E; ) {
                    var U = e[b],
                      J = n[b];
                    if (o)
                      var F = _ ? o(J, U, b, n, e, h) : o(U, J, b, e, n, h);
                    if (F !== t) {
                      if (F) continue;
                      L = !1;
                      break;
                    }
                    if (w) {
                      if (
                        !da(n, function (j, z) {
                          if (!jn(w, z) && (U === j || c(U, j, i, o, h)))
                            return w.push(z);
                        })
                      ) {
                        L = !1;
                        break;
                      }
                    } else if (!(U === J || c(U, J, i, o, h))) {
                      L = !1;
                      break;
                    }
                  }
                  return h.delete(e), h.delete(n), L;
                }
                function Sp(e, n, i, o, c, h, _) {
                  switch (i) {
                    case mn:
                      if (
                        e.byteLength != n.byteLength ||
                        e.byteOffset != n.byteOffset
                      )
                        return !1;
                      (e = e.buffer), (n = n.buffer);
                    case qn:
                      return !(
                        e.byteLength != n.byteLength || !h(new Ui(e), new Ui(n))
                      );
                    case Wn:
                    case Hn:
                    case Vn:
                      return ot(+e, +n);
                    case Ci:
                      return e.name == n.name && e.message == n.message;
                    case Jn:
                    case $n:
                      return e == n + "";
                    case nt:
                      var E = pa;
                    case it:
                      var T = o & se;
                      if ((E || (E = vi), e.size != n.size && !T)) return !1;
                      var A = _.get(e);
                      if (A) return A == n;
                      (o |= le), _.set(e, n);
                      var O = $l(E(e), E(n), o, c, h, _);
                      return _.delete(e), O;
                    case Ni:
                      if (Zn) return Zn.call(e) == Zn.call(n);
                  }
                  return !1;
                }
                function Tp(e, n, i, o, c, h) {
                  var _ = i & se,
                    E = Ha(e),
                    T = E.length,
                    A = Ha(n),
                    O = A.length;
                  if (T != O && !_) return !1;
                  for (var b = T; b--; ) {
                    var L = E[b];
                    if (!(_ ? L in n : ne.call(n, L))) return !1;
                  }
                  var w = h.get(e),
                    U = h.get(n);
                  if (w && U) return w == n && U == e;
                  var J = !0;
                  h.set(e, n), h.set(n, e);
                  for (var F = _; ++b < T; ) {
                    L = E[b];
                    var j = e[L],
                      z = n[L];
                    if (o)
                      var He = _ ? o(z, j, L, n, e, h) : o(j, z, L, e, n, h);
                    if (!(He === t ? j === z || c(j, z, i, o, h) : He)) {
                      J = !1;
                      break;
                    }
                    F || (F = L == "constructor");
                  }
                  if (J && !F) {
                    var De = e.constructor,
                      Ve = n.constructor;
                    De != Ve &&
                      "constructor" in e &&
                      "constructor" in n &&
                      !(
                        typeof De == "function" &&
                        De instanceof De &&
                        typeof Ve == "function" &&
                        Ve instanceof Ve
                      ) &&
                      (J = !1);
                  }
                  return h.delete(e), h.delete(n), J;
                }
                function Nt(e) {
                  return za(Yl(e, t, oc), e + "");
                }
                function Ha(e) {
                  return dl(e, Se, Ka);
                }
                function Va(e) {
                  return dl(e, we, Kl);
                }
                var Ja = Ji
                  ? function (e) {
                      return Ji.get(e);
                    }
                  : co;
                function ss(e) {
                  for (
                    var n = e.name + "",
                      i = Sn[n],
                      o = ne.call(Sn, n) ? i.length : 0;
                    o--;

                  ) {
                    var c = i[o],
                      h = c.func;
                    if (h == null || h == e) return c.name;
                  }
                  return n;
                }
                function Cn(e) {
                  var n = ne.call(m, "placeholder") ? m : e;
                  return n.placeholder;
                }
                function x() {
                  var e = m.iteratee || ro;
                  return (
                    (e = e === ro ? fl : e),
                    arguments.length ? e(arguments[0], arguments[1]) : e
                  );
                }
                function as(e, n) {
                  var i = e.__data__;
                  return bp(n)
                    ? i[typeof n == "string" ? "string" : "hash"]
                    : i.map;
                }
                function $a(e) {
                  for (var n = Se(e), i = n.length; i--; ) {
                    var o = n[i],
                      c = e[o];
                    n[i] = [o, c, Ql(c)];
                  }
                  return n;
                }
                function Xt(e, n) {
                  var i = v_(e, n);
                  return hl(i) ? i : t;
                }
                function Ip(e) {
                  var n = ne.call(e, qt),
                    i = e[qt];
                  try {
                    e[qt] = t;
                    var o = !0;
                  } catch {}
                  var c = xi.call(e);
                  return o && (n ? (e[qt] = i) : delete e[qt]), c;
                }
                var Ka = Ma
                    ? function (e) {
                        return e == null
                          ? []
                          : ((e = ae(e)),
                            Gt(Ma(e), function (n) {
                              return Xr.call(e, n);
                            }));
                      }
                    : uo,
                  Kl = Ma
                    ? function (e) {
                        for (var n = []; e; ) Pt(n, Ka(e)), (e = Fi(e));
                        return n;
                      }
                    : uo,
                  Ne = Oe;
                ((Sa && Ne(new Sa(new ArrayBuffer(1))) != mn) ||
                  (zn && Ne(new zn()) != nt) ||
                  (Ta && Ne(Ta.resolve()) != lr) ||
                  (Mn && Ne(new Mn()) != it) ||
                  (Yn && Ne(new Yn()) != Kn)) &&
                  (Ne = function (e) {
                    var n = Oe(e),
                      i = n == Tt ? e.constructor : t,
                      o = i ? Zt(i) : "";
                    if (o)
                      switch (o) {
                        case sg:
                          return mn;
                        case ag:
                          return nt;
                        case og:
                          return lr;
                        case rg:
                          return it;
                        case lg:
                          return Kn;
                      }
                    return n;
                  });
                function yp(e, n, i) {
                  for (var o = -1, c = i.length; ++o < c; ) {
                    var h = i[o],
                      _ = h.size;
                    switch (h.type) {
                      case "drop":
                        e += _;
                        break;
                      case "dropRight":
                        n -= _;
                        break;
                      case "take":
                        n = Re(n, e + _);
                        break;
                      case "takeRight":
                        e = Me(e, n - _);
                        break;
                    }
                  }
                  return { start: e, end: n };
                }
                function Cp(e) {
                  var n = e.match(Df);
                  return n ? n[1].split(Lf) : [];
                }
                function ql(e, n, i) {
                  n = Ft(n, e);
                  for (var o = -1, c = n.length, h = !1; ++o < c; ) {
                    var _ = mt(n[o]);
                    if (!(h = e != null && i(e, _))) break;
                    e = e[_];
                  }
                  return h || ++o != c
                    ? h
                    : ((c = e == null ? 0 : e.length),
                      !!c && ms(c) && At(_, c) && (H(e) || en(e)));
                }
                function Rp(e) {
                  var n = e.length,
                    i = new e.constructor(n);
                  return (
                    n &&
                      typeof e[0] == "string" &&
                      ne.call(e, "index") &&
                      ((i.index = e.index), (i.input = e.input)),
                    i
                  );
                }
                function jl(e) {
                  return typeof e.constructor == "function" && !oi(e)
                    ? Tn(Fi(e))
                    : {};
                }
                function Np(e, n, i) {
                  var o = e.constructor;
                  switch (n) {
                    case qn:
                      return Fa(e);
                    case Wn:
                    case Hn:
                      return new o(+e);
                    case mn:
                      return cp(e, i);
                    case $s:
                    case Ks:
                    case qs:
                    case js:
                    case Qs:
                    case zs:
                    case Ys:
                    case Xs:
                    case Zs:
                      return Dl(e, i);
                    case nt:
                      return new o();
                    case Vn:
                    case $n:
                      return new o(e);
                    case Jn:
                      return up(e);
                    case it:
                      return new o();
                    case Ni:
                      return dp(e);
                  }
                }
                function Ap(e, n) {
                  var i = n.length;
                  if (!i) return e;
                  var o = i - 1;
                  return (
                    (n[o] = (i > 1 ? "& " : "") + n[o]),
                    (n = n.join(i > 2 ? ", " : " ")),
                    e.replace(
                      bf,
                      `{
/* [wrapped with ` +
                        n +
                        `] */
`
                    )
                  );
                }
                function Op(e) {
                  return H(e) || en(e) || !!(Zr && e && e[Zr]);
                }
                function At(e, n) {
                  var i = typeof e;
                  return (
                    (n = n ?? un),
                    !!n &&
                      (i == "number" || (i != "symbol" && kf.test(e))) &&
                      e > -1 &&
                      e % 1 == 0 &&
                      e < n
                  );
                }
                function be(e, n, i) {
                  if (!de(i)) return !1;
                  var o = typeof n;
                  return (
                    o == "number"
                      ? Pe(i) && At(n, i.length)
                      : o == "string" && n in i
                  )
                    ? ot(i[n], e)
                    : !1;
                }
                function qa(e, n) {
                  if (H(e)) return !1;
                  var i = typeof e;
                  return i == "number" ||
                    i == "symbol" ||
                    i == "boolean" ||
                    e == null ||
                    We(e)
                    ? !0
                    : Rf.test(e) || !Cf.test(e) || (n != null && e in ae(n));
                }
                function bp(e) {
                  var n = typeof e;
                  return n == "string" ||
                    n == "number" ||
                    n == "symbol" ||
                    n == "boolean"
                    ? e !== "__proto__"
                    : e === null;
                }
                function ja(e) {
                  var n = ss(e),
                    i = m[n];
                  if (typeof i != "function" || !(n in Q.prototype)) return !1;
                  if (e === i) return !0;
                  var o = Ja(i);
                  return !!o && e === o[0];
                }
                function Dp(e) {
                  return !!Qr && Qr in e;
                }
                var Lp = Pi ? Ot : mo;
                function oi(e) {
                  var n = e && e.constructor,
                    i = (typeof n == "function" && n.prototype) || En;
                  return e === i;
                }
                function Ql(e) {
                  return e === e && !de(e);
                }
                function zl(e, n) {
                  return function (i) {
                    return i == null
                      ? !1
                      : i[e] === n && (n !== t || e in ae(i));
                  };
                }
                function vp(e) {
                  var n = us(e, function (o) {
                      return i.size === y && i.clear(), o;
                    }),
                    i = n.cache;
                  return n;
                }
                function Gp(e, n) {
                  var i = e[1],
                    o = n[1],
                    c = i | o,
                    h = c < (ie | Te | St),
                    _ =
                      (o == St && i == Ae) ||
                      (o == St && i == kn && e[7].length <= n[8]) ||
                      (o == (St | kn) && n[7].length <= n[8] && i == Ae);
                  if (!(h || _)) return e;
                  o & ie && ((e[2] = n[2]), (c |= i & ie ? 0 : Be));
                  var E = n[3];
                  if (E) {
                    var T = e[3];
                    (e[3] = T ? vl(T, E, n[4]) : E),
                      (e[4] = T ? wt(e[3], D) : n[4]);
                  }
                  return (
                    (E = n[5]),
                    E &&
                      ((T = e[5]),
                      (e[5] = T ? Gl(T, E, n[6]) : E),
                      (e[6] = T ? wt(e[5], D) : n[6])),
                    (E = n[7]),
                    E && (e[7] = E),
                    o & St && (e[8] = e[8] == null ? n[8] : Re(e[8], n[8])),
                    e[9] == null && (e[9] = n[9]),
                    (e[0] = n[0]),
                    (e[1] = c),
                    e
                  );
                }
                function Pp(e) {
                  var n = [];
                  if (e != null) for (var i in ae(e)) n.push(i);
                  return n;
                }
                function wp(e) {
                  return xi.call(e);
                }
                function Yl(e, n, i) {
                  return (
                    (n = Me(n === t ? e.length - 1 : n, 0)),
                    function () {
                      for (
                        var o = arguments,
                          c = -1,
                          h = Me(o.length - n, 0),
                          _ = C(h);
                        ++c < h;

                      )
                        _[c] = o[n + c];
                      c = -1;
                      for (var E = C(n + 1); ++c < n; ) E[c] = o[c];
                      return (E[n] = i(_)), Ue(e, this, E);
                    }
                  );
                }
                function Xl(e, n) {
                  return n.length < 2 ? e : Yt(e, Ze(n, 0, -1));
                }
                function xp(e, n) {
                  for (
                    var i = e.length, o = Re(n.length, i), c = Ge(e);
                    o--;

                  ) {
                    var h = n[o];
                    e[o] = At(h, i) ? c[h] : t;
                  }
                  return e;
                }
                function Qa(e, n) {
                  if (
                    !(n === "constructor" && typeof e[n] == "function") &&
                    n != "__proto__"
                  )
                    return e[n];
                }
                var Zl = tc(Il),
                  ri =
                    Y_ ||
                    function (e, n) {
                      return Ie.setTimeout(e, n);
                    },
                  za = tc(ap);
                function ec(e, n, i) {
                  var o = n + "";
                  return za(e, Ap(o, Bp(Cp(o), i)));
                }
                function tc(e) {
                  var n = 0,
                    i = 0;
                  return function () {
                    var o = tg(),
                      c = sf - (o - i);
                    if (((i = o), c > 0)) {
                      if (++n >= nf) return arguments[0];
                    } else n = 0;
                    return e.apply(t, arguments);
                  };
                }
                function os(e, n) {
                  var i = -1,
                    o = e.length,
                    c = o - 1;
                  for (n = n === t ? o : n; ++i < n; ) {
                    var h = va(i, c),
                      _ = e[h];
                    (e[h] = e[i]), (e[i] = _);
                  }
                  return (e.length = n), e;
                }
                var nc = vp(function (e) {
                  var n = [];
                  return (
                    e.charCodeAt(0) === 46 && n.push(""),
                    e.replace(Nf, function (i, o, c, h) {
                      n.push(c ? h.replace(Pf, "$1") : o || i);
                    }),
                    n
                  );
                });
                function mt(e) {
                  if (typeof e == "string" || We(e)) return e;
                  var n = e + "";
                  return n == "0" && 1 / e == -1 / 0 ? "-0" : n;
                }
                function Zt(e) {
                  if (e != null) {
                    try {
                      return wi.call(e);
                    } catch {}
                    try {
                      return e + "";
                    } catch {}
                  }
                  return "";
                }
                function Bp(e, n) {
                  return (
                    Qe(uf, function (i) {
                      var o = "_." + i[0];
                      n & i[1] && !Di(e, o) && e.push(o);
                    }),
                    e.sort()
                  );
                }
                function ic(e) {
                  if (e instanceof Q) return e.clone();
                  var n = new Ye(e.__wrapped__, e.__chain__);
                  return (
                    (n.__actions__ = Ge(e.__actions__)),
                    (n.__index__ = e.__index__),
                    (n.__values__ = e.__values__),
                    n
                  );
                }
                function Up(e, n, i) {
                  (i ? be(e, n, i) : n === t) ? (n = 1) : (n = Me(V(n), 0));
                  var o = e == null ? 0 : e.length;
                  if (!o || n < 1) return [];
                  for (var c = 0, h = 0, _ = C(Hi(o / n)); c < o; )
                    _[h++] = Ze(e, c, (c += n));
                  return _;
                }
                function Fp(e) {
                  for (
                    var n = -1, i = e == null ? 0 : e.length, o = 0, c = [];
                    ++n < i;

                  ) {
                    var h = e[n];
                    h && (c[o++] = h);
                  }
                  return c;
                }
                function kp() {
                  var e = arguments.length;
                  if (!e) return [];
                  for (var n = C(e - 1), i = arguments[0], o = e; o--; )
                    n[o - 1] = arguments[o];
                  return Pt(H(i) ? Ge(i) : [i], ye(n, 1));
                }
                var Wp = K(function (e, n) {
                    return _e(e) ? ti(e, ye(n, 1, _e, !0)) : [];
                  }),
                  Hp = K(function (e, n) {
                    var i = et(n);
                    return (
                      _e(i) && (i = t),
                      _e(e) ? ti(e, ye(n, 1, _e, !0), x(i, 2)) : []
                    );
                  }),
                  Vp = K(function (e, n) {
                    var i = et(n);
                    return (
                      _e(i) && (i = t),
                      _e(e) ? ti(e, ye(n, 1, _e, !0), t, i) : []
                    );
                  });
                function Jp(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  return o
                    ? ((n = i || n === t ? 1 : V(n)), Ze(e, n < 0 ? 0 : n, o))
                    : [];
                }
                function $p(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  return o
                    ? ((n = i || n === t ? 1 : V(n)),
                      (n = o - n),
                      Ze(e, 0, n < 0 ? 0 : n))
                    : [];
                }
                function Kp(e, n) {
                  return e && e.length ? Xi(e, x(n, 3), !0, !0) : [];
                }
                function qp(e, n) {
                  return e && e.length ? Xi(e, x(n, 3), !0) : [];
                }
                function jp(e, n, i, o) {
                  var c = e == null ? 0 : e.length;
                  return c
                    ? (i &&
                        typeof i != "number" &&
                        be(e, n, i) &&
                        ((i = 0), (o = c)),
                      kg(e, n, i, o))
                    : [];
                }
                function sc(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  if (!o) return -1;
                  var c = i == null ? 0 : V(i);
                  return c < 0 && (c = Me(o + c, 0)), Li(e, x(n, 3), c);
                }
                function ac(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  if (!o) return -1;
                  var c = o - 1;
                  return (
                    i !== t &&
                      ((c = V(i)), (c = i < 0 ? Me(o + c, 0) : Re(c, o - 1))),
                    Li(e, x(n, 3), c, !0)
                  );
                }
                function oc(e) {
                  var n = e == null ? 0 : e.length;
                  return n ? ye(e, 1) : [];
                }
                function Qp(e) {
                  var n = e == null ? 0 : e.length;
                  return n ? ye(e, Ti) : [];
                }
                function zp(e, n) {
                  var i = e == null ? 0 : e.length;
                  return i ? ((n = n === t ? 1 : V(n)), ye(e, n)) : [];
                }
                function Yp(e) {
                  for (
                    var n = -1, i = e == null ? 0 : e.length, o = {};
                    ++n < i;

                  ) {
                    var c = e[n];
                    o[c[0]] = c[1];
                  }
                  return o;
                }
                function rc(e) {
                  return e && e.length ? e[0] : t;
                }
                function Xp(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  if (!o) return -1;
                  var c = i == null ? 0 : V(i);
                  return c < 0 && (c = Me(o + c, 0)), fn(e, n, c);
                }
                function Zp(e) {
                  var n = e == null ? 0 : e.length;
                  return n ? Ze(e, 0, -1) : [];
                }
                var eE = K(function (e) {
                    var n = ue(e, Ba);
                    return n.length && n[0] === e[0] ? Aa(n) : [];
                  }),
                  tE = K(function (e) {
                    var n = et(e),
                      i = ue(e, Ba);
                    return (
                      n === et(i) ? (n = t) : i.pop(),
                      i.length && i[0] === e[0] ? Aa(i, x(n, 2)) : []
                    );
                  }),
                  nE = K(function (e) {
                    var n = et(e),
                      i = ue(e, Ba);
                    return (
                      (n = typeof n == "function" ? n : t),
                      n && i.pop(),
                      i.length && i[0] === e[0] ? Aa(i, t, n) : []
                    );
                  });
                function iE(e, n) {
                  return e == null ? "" : Z_.call(e, n);
                }
                function et(e) {
                  var n = e == null ? 0 : e.length;
                  return n ? e[n - 1] : t;
                }
                function sE(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  if (!o) return -1;
                  var c = o;
                  return (
                    i !== t &&
                      ((c = V(i)), (c = c < 0 ? Me(o + c, 0) : Re(c, o - 1))),
                    n === n ? B_(e, n, c) : Li(e, Wr, c, !0)
                  );
                }
                function aE(e, n) {
                  return e && e.length ? El(e, V(n)) : t;
                }
                var oE = K(lc);
                function lc(e, n) {
                  return e && e.length && n && n.length ? La(e, n) : e;
                }
                function rE(e, n, i) {
                  return e && e.length && n && n.length ? La(e, n, x(i, 2)) : e;
                }
                function lE(e, n, i) {
                  return e && e.length && n && n.length ? La(e, n, t, i) : e;
                }
                var cE = Nt(function (e, n) {
                  var i = e == null ? 0 : e.length,
                    o = ya(e, n);
                  return (
                    Tl(
                      e,
                      ue(n, function (c) {
                        return At(c, i) ? +c : c;
                      }).sort(Ll)
                    ),
                    o
                  );
                });
                function uE(e, n) {
                  var i = [];
                  if (!(e && e.length)) return i;
                  var o = -1,
                    c = [],
                    h = e.length;
                  for (n = x(n, 3); ++o < h; ) {
                    var _ = e[o];
                    n(_, o, e) && (i.push(_), c.push(o));
                  }
                  return Tl(e, c), i;
                }
                function Ya(e) {
                  return e == null ? e : ig.call(e);
                }
                function dE(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  return o
                    ? (i && typeof i != "number" && be(e, n, i)
                        ? ((n = 0), (i = o))
                        : ((n = n == null ? 0 : V(n)),
                          (i = i === t ? o : V(i))),
                      Ze(e, n, i))
                    : [];
                }
                function mE(e, n) {
                  return Yi(e, n);
                }
                function hE(e, n, i) {
                  return Pa(e, n, x(i, 2));
                }
                function fE(e, n) {
                  var i = e == null ? 0 : e.length;
                  if (i) {
                    var o = Yi(e, n);
                    if (o < i && ot(e[o], n)) return o;
                  }
                  return -1;
                }
                function _E(e, n) {
                  return Yi(e, n, !0);
                }
                function gE(e, n, i) {
                  return Pa(e, n, x(i, 2), !0);
                }
                function pE(e, n) {
                  var i = e == null ? 0 : e.length;
                  if (i) {
                    var o = Yi(e, n, !0) - 1;
                    if (ot(e[o], n)) return o;
                  }
                  return -1;
                }
                function EE(e) {
                  return e && e.length ? yl(e) : [];
                }
                function ME(e, n) {
                  return e && e.length ? yl(e, x(n, 2)) : [];
                }
                function SE(e) {
                  var n = e == null ? 0 : e.length;
                  return n ? Ze(e, 1, n) : [];
                }
                function TE(e, n, i) {
                  return e && e.length
                    ? ((n = i || n === t ? 1 : V(n)), Ze(e, 0, n < 0 ? 0 : n))
                    : [];
                }
                function IE(e, n, i) {
                  var o = e == null ? 0 : e.length;
                  return o
                    ? ((n = i || n === t ? 1 : V(n)),
                      (n = o - n),
                      Ze(e, n < 0 ? 0 : n, o))
                    : [];
                }
                function yE(e, n) {
                  return e && e.length ? Xi(e, x(n, 3), !1, !0) : [];
                }
                function CE(e, n) {
                  return e && e.length ? Xi(e, x(n, 3)) : [];
                }
                var RE = K(function (e) {
                    return Ut(ye(e, 1, _e, !0));
                  }),
                  NE = K(function (e) {
                    var n = et(e);
                    return _e(n) && (n = t), Ut(ye(e, 1, _e, !0), x(n, 2));
                  }),
                  AE = K(function (e) {
                    var n = et(e);
                    return (
                      (n = typeof n == "function" ? n : t),
                      Ut(ye(e, 1, _e, !0), t, n)
                    );
                  });
                function OE(e) {
                  return e && e.length ? Ut(e) : [];
                }
                function bE(e, n) {
                  return e && e.length ? Ut(e, x(n, 2)) : [];
                }
                function DE(e, n) {
                  return (
                    (n = typeof n == "function" ? n : t),
                    e && e.length ? Ut(e, t, n) : []
                  );
                }
                function Xa(e) {
                  if (!(e && e.length)) return [];
                  var n = 0;
                  return (
                    (e = Gt(e, function (i) {
                      if (_e(i)) return (n = Me(i.length, n)), !0;
                    })),
                    _a(n, function (i) {
                      return ue(e, ma(i));
                    })
                  );
                }
                function cc(e, n) {
                  if (!(e && e.length)) return [];
                  var i = Xa(e);
                  return n == null
                    ? i
                    : ue(i, function (o) {
                        return Ue(n, t, o);
                      });
                }
                var LE = K(function (e, n) {
                    return _e(e) ? ti(e, n) : [];
                  }),
                  vE = K(function (e) {
                    return xa(Gt(e, _e));
                  }),
                  GE = K(function (e) {
                    var n = et(e);
                    return _e(n) && (n = t), xa(Gt(e, _e), x(n, 2));
                  }),
                  PE = K(function (e) {
                    var n = et(e);
                    return (
                      (n = typeof n == "function" ? n : t), xa(Gt(e, _e), t, n)
                    );
                  }),
                  wE = K(Xa);
                function xE(e, n) {
                  return Al(e || [], n || [], ei);
                }
                function BE(e, n) {
                  return Al(e || [], n || [], si);
                }
                var UE = K(function (e) {
                  var n = e.length,
                    i = n > 1 ? e[n - 1] : t;
                  return (
                    (i = typeof i == "function" ? (e.pop(), i) : t), cc(e, i)
                  );
                });
                function uc(e) {
                  var n = m(e);
                  return (n.__chain__ = !0), n;
                }
                function FE(e, n) {
                  return n(e), e;
                }
                function rs(e, n) {
                  return n(e);
                }
                var kE = Nt(function (e) {
                  var n = e.length,
                    i = n ? e[0] : 0,
                    o = this.__wrapped__,
                    c = function (h) {
                      return ya(h, e);
                    };
                  return n > 1 ||
                    this.__actions__.length ||
                    !(o instanceof Q) ||
                    !At(i)
                    ? this.thru(c)
                    : ((o = o.slice(i, +i + (n ? 1 : 0))),
                      o.__actions__.push({ func: rs, args: [c], thisArg: t }),
                      new Ye(o, this.__chain__).thru(function (h) {
                        return n && !h.length && h.push(t), h;
                      }));
                });
                function WE() {
                  return uc(this);
                }
                function HE() {
                  return new Ye(this.value(), this.__chain__);
                }
                function VE() {
                  this.__values__ === t && (this.__values__ = Cc(this.value()));
                  var e = this.__index__ >= this.__values__.length,
                    n = e ? t : this.__values__[this.__index__++];
                  return { done: e, value: n };
                }
                function JE() {
                  return this;
                }
                function $E(e) {
                  for (var n, i = this; i instanceof Ki; ) {
                    var o = ic(i);
                    (o.__index__ = 0),
                      (o.__values__ = t),
                      n ? (c.__wrapped__ = o) : (n = o);
                    var c = o;
                    i = i.__wrapped__;
                  }
                  return (c.__wrapped__ = e), n;
                }
                function KE() {
                  var e = this.__wrapped__;
                  if (e instanceof Q) {
                    var n = e;
                    return (
                      this.__actions__.length && (n = new Q(this)),
                      (n = n.reverse()),
                      n.__actions__.push({ func: rs, args: [Ya], thisArg: t }),
                      new Ye(n, this.__chain__)
                    );
                  }
                  return this.thru(Ya);
                }
                function qE() {
                  return Nl(this.__wrapped__, this.__actions__);
                }
                var jE = Zi(function (e, n, i) {
                  ne.call(e, i) ? ++e[i] : Ct(e, i, 1);
                });
                function QE(e, n, i) {
                  var o = H(e) ? Fr : Fg;
                  return i && be(e, n, i) && (n = t), o(e, x(n, 3));
                }
                function zE(e, n) {
                  var i = H(e) ? Gt : cl;
                  return i(e, x(n, 3));
                }
                var YE = Bl(sc),
                  XE = Bl(ac);
                function ZE(e, n) {
                  return ye(ls(e, n), 1);
                }
                function eM(e, n) {
                  return ye(ls(e, n), Ti);
                }
                function tM(e, n, i) {
                  return (i = i === t ? 1 : V(i)), ye(ls(e, n), i);
                }
                function dc(e, n) {
                  var i = H(e) ? Qe : Bt;
                  return i(e, x(n, 3));
                }
                function mc(e, n) {
                  var i = H(e) ? S_ : ll;
                  return i(e, x(n, 3));
                }
                var nM = Zi(function (e, n, i) {
                  ne.call(e, i) ? e[i].push(n) : Ct(e, i, [n]);
                });
                function iM(e, n, i, o) {
                  (e = Pe(e) ? e : Nn(e)), (i = i && !o ? V(i) : 0);
                  var c = e.length;
                  return (
                    i < 0 && (i = Me(c + i, 0)),
                    hs(e)
                      ? i <= c && e.indexOf(n, i) > -1
                      : !!c && fn(e, n, i) > -1
                  );
                }
                var sM = K(function (e, n, i) {
                    var o = -1,
                      c = typeof n == "function",
                      h = Pe(e) ? C(e.length) : [];
                    return (
                      Bt(e, function (_) {
                        h[++o] = c ? Ue(n, _, i) : ni(_, n, i);
                      }),
                      h
                    );
                  }),
                  aM = Zi(function (e, n, i) {
                    Ct(e, i, n);
                  });
                function ls(e, n) {
                  var i = H(e) ? ue : _l;
                  return i(e, x(n, 3));
                }
                function oM(e, n, i, o) {
                  return e == null
                    ? []
                    : (H(n) || (n = n == null ? [] : [n]),
                      (i = o ? t : i),
                      H(i) || (i = i == null ? [] : [i]),
                      Ml(e, n, i));
                }
                var rM = Zi(
                  function (e, n, i) {
                    e[i ? 0 : 1].push(n);
                  },
                  function () {
                    return [[], []];
                  }
                );
                function lM(e, n, i) {
                  var o = H(e) ? ua : Vr,
                    c = arguments.length < 3;
                  return o(e, x(n, 4), i, c, Bt);
                }
                function cM(e, n, i) {
                  var o = H(e) ? T_ : Vr,
                    c = arguments.length < 3;
                  return o(e, x(n, 4), i, c, ll);
                }
                function uM(e, n) {
                  var i = H(e) ? Gt : cl;
                  return i(e, ds(x(n, 3)));
                }
                function dM(e) {
                  var n = H(e) ? sl : ip;
                  return n(e);
                }
                function mM(e, n, i) {
                  (i ? be(e, n, i) : n === t) ? (n = 1) : (n = V(n));
                  var o = H(e) ? Pg : sp;
                  return o(e, n);
                }
                function hM(e) {
                  var n = H(e) ? wg : op;
                  return n(e);
                }
                function fM(e) {
                  if (e == null) return 0;
                  if (Pe(e)) return hs(e) ? gn(e) : e.length;
                  var n = Ne(e);
                  return n == nt || n == it ? e.size : ba(e).length;
                }
                function _M(e, n, i) {
                  var o = H(e) ? da : rp;
                  return i && be(e, n, i) && (n = t), o(e, x(n, 3));
                }
                var gM = K(function (e, n) {
                    if (e == null) return [];
                    var i = n.length;
                    return (
                      i > 1 && be(e, n[0], n[1])
                        ? (n = [])
                        : i > 2 && be(n[0], n[1], n[2]) && (n = [n[0]]),
                      Ml(e, ye(n, 1), [])
                    );
                  }),
                  cs =
                    z_ ||
                    function () {
                      return Ie.Date.now();
                    };
                function pM(e, n) {
                  if (typeof n != "function") throw new ze(f);
                  return (
                    (e = V(e)),
                    function () {
                      if (--e < 1) return n.apply(this, arguments);
                    }
                  );
                }
                function hc(e, n, i) {
                  return (
                    (n = i ? t : n),
                    (n = e && n == null ? e.length : n),
                    Rt(e, St, t, t, t, t, n)
                  );
                }
                function fc(e, n) {
                  var i;
                  if (typeof n != "function") throw new ze(f);
                  return (
                    (e = V(e)),
                    function () {
                      return (
                        --e > 0 && (i = n.apply(this, arguments)),
                        e <= 1 && (n = t),
                        i
                      );
                    }
                  );
                }
                var Za = K(function (e, n, i) {
                    var o = ie;
                    if (i.length) {
                      var c = wt(i, Cn(Za));
                      o |= ve;
                    }
                    return Rt(e, o, n, i, c);
                  }),
                  _c = K(function (e, n, i) {
                    var o = ie | Te;
                    if (i.length) {
                      var c = wt(i, Cn(_c));
                      o |= ve;
                    }
                    return Rt(n, o, e, i, c);
                  });
                function gc(e, n, i) {
                  n = i ? t : n;
                  var o = Rt(e, Ae, t, t, t, t, t, n);
                  return (o.placeholder = gc.placeholder), o;
                }
                function pc(e, n, i) {
                  n = i ? t : n;
                  var o = Rt(e, lt, t, t, t, t, t, n);
                  return (o.placeholder = pc.placeholder), o;
                }
                function Ec(e, n, i) {
                  var o,
                    c,
                    h,
                    _,
                    E,
                    T,
                    A = 0,
                    O = !1,
                    b = !1,
                    L = !0;
                  if (typeof e != "function") throw new ze(f);
                  (n = tt(n) || 0),
                    de(i) &&
                      ((O = !!i.leading),
                      (b = "maxWait" in i),
                      (h = b ? Me(tt(i.maxWait) || 0, n) : h),
                      (L = "trailing" in i ? !!i.trailing : L));
                  function w(ge) {
                    var rt = o,
                      Dt = c;
                    return (o = c = t), (A = ge), (_ = e.apply(Dt, rt)), _;
                  }
                  function U(ge) {
                    return (A = ge), (E = ri(j, n)), O ? w(ge) : _;
                  }
                  function J(ge) {
                    var rt = ge - T,
                      Dt = ge - A,
                      Bc = n - rt;
                    return b ? Re(Bc, h - Dt) : Bc;
                  }
                  function F(ge) {
                    var rt = ge - T,
                      Dt = ge - A;
                    return T === t || rt >= n || rt < 0 || (b && Dt >= h);
                  }
                  function j() {
                    var ge = cs();
                    if (F(ge)) return z(ge);
                    E = ri(j, J(ge));
                  }
                  function z(ge) {
                    return (E = t), L && o ? w(ge) : ((o = c = t), _);
                  }
                  function He() {
                    E !== t && Ol(E), (A = 0), (o = T = c = E = t);
                  }
                  function De() {
                    return E === t ? _ : z(cs());
                  }
                  function Ve() {
                    var ge = cs(),
                      rt = F(ge);
                    if (((o = arguments), (c = this), (T = ge), rt)) {
                      if (E === t) return U(T);
                      if (b) return Ol(E), (E = ri(j, n)), w(T);
                    }
                    return E === t && (E = ri(j, n)), _;
                  }
                  return (Ve.cancel = He), (Ve.flush = De), Ve;
                }
                var EM = K(function (e, n) {
                    return rl(e, 1, n);
                  }),
                  MM = K(function (e, n, i) {
                    return rl(e, tt(n) || 0, i);
                  });
                function SM(e) {
                  return Rt(e, Js);
                }
                function us(e, n) {
                  if (
                    typeof e != "function" ||
                    (n != null && typeof n != "function")
                  )
                    throw new ze(f);
                  var i = function () {
                    var o = arguments,
                      c = n ? n.apply(this, o) : o[0],
                      h = i.cache;
                    if (h.has(c)) return h.get(c);
                    var _ = e.apply(this, o);
                    return (i.cache = h.set(c, _) || h), _;
                  };
                  return (i.cache = new (us.Cache || yt)()), i;
                }
                us.Cache = yt;
                function ds(e) {
                  if (typeof e != "function") throw new ze(f);
                  return function () {
                    var n = arguments;
                    switch (n.length) {
                      case 0:
                        return !e.call(this);
                      case 1:
                        return !e.call(this, n[0]);
                      case 2:
                        return !e.call(this, n[0], n[1]);
                      case 3:
                        return !e.call(this, n[0], n[1], n[2]);
                    }
                    return !e.apply(this, n);
                  };
                }
                function TM(e) {
                  return fc(2, e);
                }
                var IM = lp(function (e, n) {
                    n =
                      n.length == 1 && H(n[0])
                        ? ue(n[0], Fe(x()))
                        : ue(ye(n, 1), Fe(x()));
                    var i = n.length;
                    return K(function (o) {
                      for (var c = -1, h = Re(o.length, i); ++c < h; )
                        o[c] = n[c].call(this, o[c]);
                      return Ue(e, this, o);
                    });
                  }),
                  eo = K(function (e, n) {
                    var i = wt(n, Cn(eo));
                    return Rt(e, ve, t, n, i);
                  }),
                  Mc = K(function (e, n) {
                    var i = wt(n, Cn(Mc));
                    return Rt(e, Fn, t, n, i);
                  }),
                  yM = Nt(function (e, n) {
                    return Rt(e, kn, t, t, t, n);
                  });
                function CM(e, n) {
                  if (typeof e != "function") throw new ze(f);
                  return (n = n === t ? n : V(n)), K(e, n);
                }
                function RM(e, n) {
                  if (typeof e != "function") throw new ze(f);
                  return (
                    (n = n == null ? 0 : Me(V(n), 0)),
                    K(function (i) {
                      var o = i[n],
                        c = kt(i, 0, n);
                      return o && Pt(c, o), Ue(e, this, c);
                    })
                  );
                }
                function NM(e, n, i) {
                  var o = !0,
                    c = !0;
                  if (typeof e != "function") throw new ze(f);
                  return (
                    de(i) &&
                      ((o = "leading" in i ? !!i.leading : o),
                      (c = "trailing" in i ? !!i.trailing : c)),
                    Ec(e, n, { leading: o, maxWait: n, trailing: c })
                  );
                }
                function AM(e) {
                  return hc(e, 1);
                }
                function OM(e, n) {
                  return eo(Ua(n), e);
                }
                function bM() {
                  if (!arguments.length) return [];
                  var e = arguments[0];
                  return H(e) ? e : [e];
                }
                function DM(e) {
                  return Xe(e, $);
                }
                function LM(e, n) {
                  return (n = typeof n == "function" ? n : t), Xe(e, $, n);
                }
                function vM(e) {
                  return Xe(e, v | $);
                }
                function GM(e, n) {
                  return (n = typeof n == "function" ? n : t), Xe(e, v | $, n);
                }
                function PM(e, n) {
                  return n == null || ol(e, n, Se(n));
                }
                function ot(e, n) {
                  return e === n || (e !== e && n !== n);
                }
                var wM = is(Na),
                  xM = is(function (e, n) {
                    return e >= n;
                  }),
                  en = ml(
                    (function () {
                      return arguments;
                    })()
                  )
                    ? ml
                    : function (e) {
                        return (
                          he(e) && ne.call(e, "callee") && !Xr.call(e, "callee")
                        );
                      },
                  H = C.isArray,
                  BM = Gr ? Fe(Gr) : $g;
                function Pe(e) {
                  return e != null && ms(e.length) && !Ot(e);
                }
                function _e(e) {
                  return he(e) && Pe(e);
                }
                function UM(e) {
                  return e === !0 || e === !1 || (he(e) && Oe(e) == Wn);
                }
                var Wt = X_ || mo,
                  FM = Pr ? Fe(Pr) : Kg;
                function kM(e) {
                  return he(e) && e.nodeType === 1 && !li(e);
                }
                function WM(e) {
                  if (e == null) return !0;
                  if (
                    Pe(e) &&
                    (H(e) ||
                      typeof e == "string" ||
                      typeof e.splice == "function" ||
                      Wt(e) ||
                      Rn(e) ||
                      en(e))
                  )
                    return !e.length;
                  var n = Ne(e);
                  if (n == nt || n == it) return !e.size;
                  if (oi(e)) return !ba(e).length;
                  for (var i in e) if (ne.call(e, i)) return !1;
                  return !0;
                }
                function HM(e, n) {
                  return ii(e, n);
                }
                function VM(e, n, i) {
                  i = typeof i == "function" ? i : t;
                  var o = i ? i(e, n) : t;
                  return o === t ? ii(e, n, t, i) : !!o;
                }
                function to(e) {
                  if (!he(e)) return !1;
                  var n = Oe(e);
                  return (
                    n == Ci ||
                    n == mf ||
                    (typeof e.message == "string" &&
                      typeof e.name == "string" &&
                      !li(e))
                  );
                }
                function JM(e) {
                  return typeof e == "number" && el(e);
                }
                function Ot(e) {
                  if (!de(e)) return !1;
                  var n = Oe(e);
                  return n == Ri || n == rr || n == df || n == ff;
                }
                function Sc(e) {
                  return typeof e == "number" && e == V(e);
                }
                function ms(e) {
                  return (
                    typeof e == "number" && e > -1 && e % 1 == 0 && e <= un
                  );
                }
                function de(e) {
                  var n = typeof e;
                  return e != null && (n == "object" || n == "function");
                }
                function he(e) {
                  return e != null && typeof e == "object";
                }
                var Tc = wr ? Fe(wr) : jg;
                function $M(e, n) {
                  return e === n || Oa(e, n, $a(n));
                }
                function KM(e, n, i) {
                  return (
                    (i = typeof i == "function" ? i : t), Oa(e, n, $a(n), i)
                  );
                }
                function qM(e) {
                  return Ic(e) && e != +e;
                }
                function jM(e) {
                  if (Lp(e)) throw new W(d);
                  return hl(e);
                }
                function QM(e) {
                  return e === null;
                }
                function zM(e) {
                  return e == null;
                }
                function Ic(e) {
                  return typeof e == "number" || (he(e) && Oe(e) == Vn);
                }
                function li(e) {
                  if (!he(e) || Oe(e) != Tt) return !1;
                  var n = Fi(e);
                  if (n === null) return !0;
                  var i = ne.call(n, "constructor") && n.constructor;
                  return (
                    typeof i == "function" && i instanceof i && wi.call(i) == K_
                  );
                }
                var no = xr ? Fe(xr) : Qg;
                function YM(e) {
                  return Sc(e) && e >= -9007199254740991 && e <= un;
                }
                var yc = Br ? Fe(Br) : zg;
                function hs(e) {
                  return (
                    typeof e == "string" || (!H(e) && he(e) && Oe(e) == $n)
                  );
                }
                function We(e) {
                  return typeof e == "symbol" || (he(e) && Oe(e) == Ni);
                }
                var Rn = Ur ? Fe(Ur) : Yg;
                function XM(e) {
                  return e === t;
                }
                function ZM(e) {
                  return he(e) && Ne(e) == Kn;
                }
                function eS(e) {
                  return he(e) && Oe(e) == gf;
                }
                var tS = is(Da),
                  nS = is(function (e, n) {
                    return e <= n;
                  });
                function Cc(e) {
                  if (!e) return [];
                  if (Pe(e)) return hs(e) ? st(e) : Ge(e);
                  if (Qn && e[Qn]) return P_(e[Qn]());
                  var n = Ne(e),
                    i = n == nt ? pa : n == it ? vi : Nn;
                  return i(e);
                }
                function bt(e) {
                  if (!e) return e === 0 ? e : 0;
                  if (((e = tt(e)), e === Ti || e === -1 / 0)) {
                    var n = e < 0 ? -1 : 1;
                    return n * rf;
                  }
                  return e === e ? e : 0;
                }
                function V(e) {
                  var n = bt(e),
                    i = n % 1;
                  return n === n ? (i ? n - i : n) : 0;
                }
                function Rc(e) {
                  return e ? zt(V(e), 0, ct) : 0;
                }
                function tt(e) {
                  if (typeof e == "number") return e;
                  if (We(e)) return Ii;
                  if (de(e)) {
                    var n = typeof e.valueOf == "function" ? e.valueOf() : e;
                    e = de(n) ? n + "" : n;
                  }
                  if (typeof e != "string") return e === 0 ? e : +e;
                  e = Jr(e);
                  var i = Bf.test(e);
                  return i || Ff.test(e)
                    ? p_(e.slice(2), i ? 2 : 8)
                    : xf.test(e)
                    ? Ii
                    : +e;
                }
                function Nc(e) {
                  return dt(e, we(e));
                }
                function iS(e) {
                  return e ? zt(V(e), -9007199254740991, un) : e === 0 ? e : 0;
                }
                function te(e) {
                  return e == null ? "" : ke(e);
                }
                var sS = In(function (e, n) {
                    if (oi(n) || Pe(n)) {
                      dt(n, Se(n), e);
                      return;
                    }
                    for (var i in n) ne.call(n, i) && ei(e, i, n[i]);
                  }),
                  Ac = In(function (e, n) {
                    dt(n, we(n), e);
                  }),
                  fs = In(function (e, n, i, o) {
                    dt(n, we(n), e, o);
                  }),
                  aS = In(function (e, n, i, o) {
                    dt(n, Se(n), e, o);
                  }),
                  oS = Nt(ya);
                function rS(e, n) {
                  var i = Tn(e);
                  return n == null ? i : al(i, n);
                }
                var lS = K(function (e, n) {
                    e = ae(e);
                    var i = -1,
                      o = n.length,
                      c = o > 2 ? n[2] : t;
                    for (c && be(n[0], n[1], c) && (o = 1); ++i < o; )
                      for (
                        var h = n[i], _ = we(h), E = -1, T = _.length;
                        ++E < T;

                      ) {
                        var A = _[E],
                          O = e[A];
                        (O === t || (ot(O, En[A]) && !ne.call(e, A))) &&
                          (e[A] = h[A]);
                      }
                    return e;
                  }),
                  cS = K(function (e) {
                    return e.push(t, Jl), Ue(Oc, t, e);
                  });
                function uS(e, n) {
                  return kr(e, x(n, 3), ut);
                }
                function dS(e, n) {
                  return kr(e, x(n, 3), Ra);
                }
                function mS(e, n) {
                  return e == null ? e : Ca(e, x(n, 3), we);
                }
                function hS(e, n) {
                  return e == null ? e : ul(e, x(n, 3), we);
                }
                function fS(e, n) {
                  return e && ut(e, x(n, 3));
                }
                function _S(e, n) {
                  return e && Ra(e, x(n, 3));
                }
                function gS(e) {
                  return e == null ? [] : Qi(e, Se(e));
                }
                function pS(e) {
                  return e == null ? [] : Qi(e, we(e));
                }
                function io(e, n, i) {
                  var o = e == null ? t : Yt(e, n);
                  return o === t ? i : o;
                }
                function ES(e, n) {
                  return e != null && ql(e, n, Wg);
                }
                function so(e, n) {
                  return e != null && ql(e, n, Hg);
                }
                var MS = Fl(function (e, n, i) {
                    n != null &&
                      typeof n.toString != "function" &&
                      (n = xi.call(n)),
                      (e[n] = i);
                  }, oo(xe)),
                  SS = Fl(function (e, n, i) {
                    n != null &&
                      typeof n.toString != "function" &&
                      (n = xi.call(n)),
                      ne.call(e, n) ? e[n].push(i) : (e[n] = [i]);
                  }, x),
                  TS = K(ni);
                function Se(e) {
                  return Pe(e) ? il(e) : ba(e);
                }
                function we(e) {
                  return Pe(e) ? il(e, !0) : Xg(e);
                }
                function IS(e, n) {
                  var i = {};
                  return (
                    (n = x(n, 3)),
                    ut(e, function (o, c, h) {
                      Ct(i, n(o, c, h), o);
                    }),
                    i
                  );
                }
                function yS(e, n) {
                  var i = {};
                  return (
                    (n = x(n, 3)),
                    ut(e, function (o, c, h) {
                      Ct(i, c, n(o, c, h));
                    }),
                    i
                  );
                }
                var CS = In(function (e, n, i) {
                    zi(e, n, i);
                  }),
                  Oc = In(function (e, n, i, o) {
                    zi(e, n, i, o);
                  }),
                  RS = Nt(function (e, n) {
                    var i = {};
                    if (e == null) return i;
                    var o = !1;
                    (n = ue(n, function (h) {
                      return (h = Ft(h, e)), o || (o = h.length > 1), h;
                    })),
                      dt(e, Va(e), i),
                      o && (i = Xe(i, v | k | $, Mp));
                    for (var c = n.length; c--; ) wa(i, n[c]);
                    return i;
                  });
                function NS(e, n) {
                  return bc(e, ds(x(n)));
                }
                var AS = Nt(function (e, n) {
                  return e == null ? {} : ep(e, n);
                });
                function bc(e, n) {
                  if (e == null) return {};
                  var i = ue(Va(e), function (o) {
                    return [o];
                  });
                  return (
                    (n = x(n)),
                    Sl(e, i, function (o, c) {
                      return n(o, c[0]);
                    })
                  );
                }
                function OS(e, n, i) {
                  n = Ft(n, e);
                  var o = -1,
                    c = n.length;
                  for (c || ((c = 1), (e = t)); ++o < c; ) {
                    var h = e == null ? t : e[mt(n[o])];
                    h === t && ((o = c), (h = i)), (e = Ot(h) ? h.call(e) : h);
                  }
                  return e;
                }
                function bS(e, n, i) {
                  return e == null ? e : si(e, n, i);
                }
                function DS(e, n, i, o) {
                  return (
                    (o = typeof o == "function" ? o : t),
                    e == null ? e : si(e, n, i, o)
                  );
                }
                var Dc = Hl(Se),
                  Lc = Hl(we);
                function LS(e, n, i) {
                  var o = H(e),
                    c = o || Wt(e) || Rn(e);
                  if (((n = x(n, 4)), i == null)) {
                    var h = e && e.constructor;
                    c
                      ? (i = o ? new h() : [])
                      : de(e)
                      ? (i = Ot(h) ? Tn(Fi(e)) : {})
                      : (i = {});
                  }
                  return (
                    (c ? Qe : ut)(e, function (_, E, T) {
                      return n(i, _, E, T);
                    }),
                    i
                  );
                }
                function vS(e, n) {
                  return e == null ? !0 : wa(e, n);
                }
                function GS(e, n, i) {
                  return e == null ? e : Rl(e, n, Ua(i));
                }
                function PS(e, n, i, o) {
                  return (
                    (o = typeof o == "function" ? o : t),
                    e == null ? e : Rl(e, n, Ua(i), o)
                  );
                }
                function Nn(e) {
                  return e == null ? [] : ga(e, Se(e));
                }
                function wS(e) {
                  return e == null ? [] : ga(e, we(e));
                }
                function xS(e, n, i) {
                  return (
                    i === t && ((i = n), (n = t)),
                    i !== t && ((i = tt(i)), (i = i === i ? i : 0)),
                    n !== t && ((n = tt(n)), (n = n === n ? n : 0)),
                    zt(tt(e), n, i)
                  );
                }
                function BS(e, n, i) {
                  return (
                    (n = bt(n)),
                    i === t ? ((i = n), (n = 0)) : (i = bt(i)),
                    (e = tt(e)),
                    Vg(e, n, i)
                  );
                }
                function US(e, n, i) {
                  if (
                    (i && typeof i != "boolean" && be(e, n, i) && (n = i = t),
                    i === t &&
                      (typeof n == "boolean"
                        ? ((i = n), (n = t))
                        : typeof e == "boolean" && ((i = e), (e = t))),
                    e === t && n === t
                      ? ((e = 0), (n = 1))
                      : ((e = bt(e)),
                        n === t ? ((n = e), (e = 0)) : (n = bt(n))),
                    e > n)
                  ) {
                    var o = e;
                    (e = n), (n = o);
                  }
                  if (i || e % 1 || n % 1) {
                    var c = tl();
                    return Re(
                      e + c * (n - e + g_("1e-" + ((c + "").length - 1))),
                      n
                    );
                  }
                  return va(e, n);
                }
                var FS = yn(function (e, n, i) {
                  return (n = n.toLowerCase()), e + (i ? vc(n) : n);
                });
                function vc(e) {
                  return ao(te(e).toLowerCase());
                }
                function Gc(e) {
                  return (e = te(e)), e && e.replace(Wf, b_).replace(o_, "");
                }
                function kS(e, n, i) {
                  (e = te(e)), (n = ke(n));
                  var o = e.length;
                  i = i === t ? o : zt(V(i), 0, o);
                  var c = i;
                  return (i -= n.length), i >= 0 && e.slice(i, c) == n;
                }
                function WS(e) {
                  return (e = te(e)), e && Tf.test(e) ? e.replace(ur, D_) : e;
                }
                function HS(e) {
                  return (
                    (e = te(e)), e && Af.test(e) ? e.replace(ea, "\\$&") : e
                  );
                }
                var VS = yn(function (e, n, i) {
                    return e + (i ? "-" : "") + n.toLowerCase();
                  }),
                  JS = yn(function (e, n, i) {
                    return e + (i ? " " : "") + n.toLowerCase();
                  }),
                  $S = xl("toLowerCase");
                function KS(e, n, i) {
                  (e = te(e)), (n = V(n));
                  var o = n ? gn(e) : 0;
                  if (!n || o >= n) return e;
                  var c = (n - o) / 2;
                  return ns(Vi(c), i) + e + ns(Hi(c), i);
                }
                function qS(e, n, i) {
                  (e = te(e)), (n = V(n));
                  var o = n ? gn(e) : 0;
                  return n && o < n ? e + ns(n - o, i) : e;
                }
                function jS(e, n, i) {
                  (e = te(e)), (n = V(n));
                  var o = n ? gn(e) : 0;
                  return n && o < n ? ns(n - o, i) + e : e;
                }
                function QS(e, n, i) {
                  return (
                    i || n == null ? (n = 0) : n && (n = +n),
                    ng(te(e).replace(ta, ""), n || 0)
                  );
                }
                function zS(e, n, i) {
                  return (
                    (i ? be(e, n, i) : n === t) ? (n = 1) : (n = V(n)),
                    Ga(te(e), n)
                  );
                }
                function YS() {
                  var e = arguments,
                    n = te(e[0]);
                  return e.length < 3 ? n : n.replace(e[1], e[2]);
                }
                var XS = yn(function (e, n, i) {
                  return e + (i ? "_" : "") + n.toLowerCase();
                });
                function ZS(e, n, i) {
                  return (
                    i && typeof i != "number" && be(e, n, i) && (n = i = t),
                    (i = i === t ? ct : i >>> 0),
                    i
                      ? ((e = te(e)),
                        e &&
                        (typeof n == "string" || (n != null && !no(n))) &&
                        ((n = ke(n)), !n && _n(e))
                          ? kt(st(e), 0, i)
                          : e.split(n, i))
                      : []
                  );
                }
                var eT = yn(function (e, n, i) {
                  return e + (i ? " " : "") + ao(n);
                });
                function tT(e, n, i) {
                  return (
                    (e = te(e)),
                    (i = i == null ? 0 : zt(V(i), 0, e.length)),
                    (n = ke(n)),
                    e.slice(i, i + n.length) == n
                  );
                }
                function nT(e, n, i) {
                  var o = m.templateSettings;
                  i && be(e, n, i) && (n = t),
                    (e = te(e)),
                    (n = fs({}, n, o, Vl));
                  var c = fs({}, n.imports, o.imports, Vl),
                    h = Se(c),
                    _ = ga(c, h),
                    E,
                    T,
                    A = 0,
                    O = n.interpolate || Ai,
                    b = "__p += '",
                    L = Ea(
                      (n.escape || Ai).source +
                        "|" +
                        O.source +
                        "|" +
                        (O === dr ? wf : Ai).source +
                        "|" +
                        (n.evaluate || Ai).source +
                        "|$",
                      "g"
                    ),
                    w =
                      "//# sourceURL=" +
                      (ne.call(n, "sourceURL")
                        ? (n.sourceURL + "").replace(/\s/g, " ")
                        : "lodash.templateSources[" + ++d_ + "]") +
                      `
`;
                  e.replace(L, function (F, j, z, He, De, Ve) {
                    return (
                      z || (z = He),
                      (b += e.slice(A, Ve).replace(Hf, L_)),
                      j &&
                        ((E = !0),
                        (b +=
                          `' +
__e(` +
                          j +
                          `) +
'`)),
                      De &&
                        ((T = !0),
                        (b +=
                          `';
` +
                          De +
                          `;
__p += '`)),
                      z &&
                        (b +=
                          `' +
((__t = (` +
                          z +
                          `)) == null ? '' : __t) +
'`),
                      (A = Ve + F.length),
                      F
                    );
                  }),
                    (b += `';
`);
                  var U = ne.call(n, "variable") && n.variable;
                  if (!U)
                    b =
                      `with (obj) {
` +
                      b +
                      `
}
`;
                  else if (Gf.test(U)) throw new W(M);
                  (b = (T ? b.replace(pf, "") : b)
                    .replace(Ef, "$1")
                    .replace(Mf, "$1;")),
                    (b =
                      "function(" +
                      (U || "obj") +
                      `) {
` +
                      (U
                        ? ""
                        : `obj || (obj = {});
`) +
                      "var __t, __p = ''" +
                      (E ? ", __e = _.escape" : "") +
                      (T
                        ? `, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`
                        : `;
`) +
                      b +
                      `return __p
}`);
                  var J = wc(function () {
                    return ee(h, w + "return " + b).apply(t, _);
                  });
                  if (((J.source = b), to(J))) throw J;
                  return J;
                }
                function iT(e) {
                  return te(e).toLowerCase();
                }
                function sT(e) {
                  return te(e).toUpperCase();
                }
                function aT(e, n, i) {
                  if (((e = te(e)), e && (i || n === t))) return Jr(e);
                  if (!e || !(n = ke(n))) return e;
                  var o = st(e),
                    c = st(n),
                    h = $r(o, c),
                    _ = Kr(o, c) + 1;
                  return kt(o, h, _).join("");
                }
                function oT(e, n, i) {
                  if (((e = te(e)), e && (i || n === t)))
                    return e.slice(0, jr(e) + 1);
                  if (!e || !(n = ke(n))) return e;
                  var o = st(e),
                    c = Kr(o, st(n)) + 1;
                  return kt(o, 0, c).join("");
                }
                function rT(e, n, i) {
                  if (((e = te(e)), e && (i || n === t)))
                    return e.replace(ta, "");
                  if (!e || !(n = ke(n))) return e;
                  var o = st(e),
                    c = $r(o, st(n));
                  return kt(o, c).join("");
                }
                function lT(e, n) {
                  var i = ef,
                    o = tf;
                  if (de(n)) {
                    var c = "separator" in n ? n.separator : c;
                    (i = "length" in n ? V(n.length) : i),
                      (o = "omission" in n ? ke(n.omission) : o);
                  }
                  e = te(e);
                  var h = e.length;
                  if (_n(e)) {
                    var _ = st(e);
                    h = _.length;
                  }
                  if (i >= h) return e;
                  var E = i - gn(o);
                  if (E < 1) return o;
                  var T = _ ? kt(_, 0, E).join("") : e.slice(0, E);
                  if (c === t) return T + o;
                  if ((_ && (E += T.length - E), no(c))) {
                    if (e.slice(E).search(c)) {
                      var A,
                        O = T;
                      for (
                        c.global || (c = Ea(c.source, te(mr.exec(c)) + "g")),
                          c.lastIndex = 0;
                        (A = c.exec(O));

                      )
                        var b = A.index;
                      T = T.slice(0, b === t ? E : b);
                    }
                  } else if (e.indexOf(ke(c), E) != E) {
                    var L = T.lastIndexOf(c);
                    L > -1 && (T = T.slice(0, L));
                  }
                  return T + o;
                }
                function cT(e) {
                  return (e = te(e)), e && Sf.test(e) ? e.replace(cr, U_) : e;
                }
                var uT = yn(function (e, n, i) {
                    return e + (i ? " " : "") + n.toUpperCase();
                  }),
                  ao = xl("toUpperCase");
                function Pc(e, n, i) {
                  return (
                    (e = te(e)),
                    (n = i ? t : n),
                    n === t ? (G_(e) ? W_(e) : C_(e)) : e.match(n) || []
                  );
                }
                var wc = K(function (e, n) {
                    try {
                      return Ue(e, t, n);
                    } catch (i) {
                      return to(i) ? i : new W(i);
                    }
                  }),
                  dT = Nt(function (e, n) {
                    return (
                      Qe(n, function (i) {
                        (i = mt(i)), Ct(e, i, Za(e[i], e));
                      }),
                      e
                    );
                  });
                function mT(e) {
                  var n = e == null ? 0 : e.length,
                    i = x();
                  return (
                    (e = n
                      ? ue(e, function (o) {
                          if (typeof o[1] != "function") throw new ze(f);
                          return [i(o[0]), o[1]];
                        })
                      : []),
                    K(function (o) {
                      for (var c = -1; ++c < n; ) {
                        var h = e[c];
                        if (Ue(h[0], this, o)) return Ue(h[1], this, o);
                      }
                    })
                  );
                }
                function hT(e) {
                  return Ug(Xe(e, v));
                }
                function oo(e) {
                  return function () {
                    return e;
                  };
                }
                function fT(e, n) {
                  return e == null || e !== e ? n : e;
                }
                var _T = Ul(),
                  gT = Ul(!0);
                function xe(e) {
                  return e;
                }
                function ro(e) {
                  return fl(typeof e == "function" ? e : Xe(e, v));
                }
                function pT(e) {
                  return gl(Xe(e, v));
                }
                function ET(e, n) {
                  return pl(e, Xe(n, v));
                }
                var MT = K(function (e, n) {
                    return function (i) {
                      return ni(i, e, n);
                    };
                  }),
                  ST = K(function (e, n) {
                    return function (i) {
                      return ni(e, i, n);
                    };
                  });
                function lo(e, n, i) {
                  var o = Se(n),
                    c = Qi(n, o);
                  i == null &&
                    !(de(n) && (c.length || !o.length)) &&
                    ((i = n), (n = e), (e = this), (c = Qi(n, Se(n))));
                  var h = !(de(i) && "chain" in i) || !!i.chain,
                    _ = Ot(e);
                  return (
                    Qe(c, function (E) {
                      var T = n[E];
                      (e[E] = T),
                        _ &&
                          (e.prototype[E] = function () {
                            var A = this.__chain__;
                            if (h || A) {
                              var O = e(this.__wrapped__),
                                b = (O.__actions__ = Ge(this.__actions__));
                              return (
                                b.push({
                                  func: T,
                                  args: arguments,
                                  thisArg: e,
                                }),
                                (O.__chain__ = A),
                                O
                              );
                            }
                            return T.apply(e, Pt([this.value()], arguments));
                          });
                    }),
                    e
                  );
                }
                function TT() {
                  return Ie._ === this && (Ie._ = q_), this;
                }
                function co() {}
                function IT(e) {
                  return (
                    (e = V(e)),
                    K(function (n) {
                      return El(n, e);
                    })
                  );
                }
                var yT = ka(ue),
                  CT = ka(Fr),
                  RT = ka(da);
                function xc(e) {
                  return qa(e) ? ma(mt(e)) : tp(e);
                }
                function NT(e) {
                  return function (n) {
                    return e == null ? t : Yt(e, n);
                  };
                }
                var AT = kl(),
                  OT = kl(!0);
                function uo() {
                  return [];
                }
                function mo() {
                  return !1;
                }
                function bT() {
                  return {};
                }
                function DT() {
                  return "";
                }
                function LT() {
                  return !0;
                }
                function vT(e, n) {
                  if (((e = V(e)), e < 1 || e > un)) return [];
                  var i = ct,
                    o = Re(e, ct);
                  (n = x(n)), (e -= ct);
                  for (var c = _a(o, n); ++i < e; ) n(i);
                  return c;
                }
                function GT(e) {
                  return H(e) ? ue(e, mt) : We(e) ? [e] : Ge(nc(te(e)));
                }
                function PT(e) {
                  var n = ++$_;
                  return te(e) + n;
                }
                var wT = ts(function (e, n) {
                    return e + n;
                  }, 0),
                  xT = Wa("ceil"),
                  BT = ts(function (e, n) {
                    return e / n;
                  }, 1),
                  UT = Wa("floor");
                function FT(e) {
                  return e && e.length ? ji(e, xe, Na) : t;
                }
                function kT(e, n) {
                  return e && e.length ? ji(e, x(n, 2), Na) : t;
                }
                function WT(e) {
                  return Hr(e, xe);
                }
                function HT(e, n) {
                  return Hr(e, x(n, 2));
                }
                function VT(e) {
                  return e && e.length ? ji(e, xe, Da) : t;
                }
                function JT(e, n) {
                  return e && e.length ? ji(e, x(n, 2), Da) : t;
                }
                var $T = ts(function (e, n) {
                    return e * n;
                  }, 1),
                  KT = Wa("round"),
                  qT = ts(function (e, n) {
                    return e - n;
                  }, 0);
                function jT(e) {
                  return e && e.length ? fa(e, xe) : 0;
                }
                function QT(e, n) {
                  return e && e.length ? fa(e, x(n, 2)) : 0;
                }
                return (
                  (m.after = pM),
                  (m.ary = hc),
                  (m.assign = sS),
                  (m.assignIn = Ac),
                  (m.assignInWith = fs),
                  (m.assignWith = aS),
                  (m.at = oS),
                  (m.before = fc),
                  (m.bind = Za),
                  (m.bindAll = dT),
                  (m.bindKey = _c),
                  (m.castArray = bM),
                  (m.chain = uc),
                  (m.chunk = Up),
                  (m.compact = Fp),
                  (m.concat = kp),
                  (m.cond = mT),
                  (m.conforms = hT),
                  (m.constant = oo),
                  (m.countBy = jE),
                  (m.create = rS),
                  (m.curry = gc),
                  (m.curryRight = pc),
                  (m.debounce = Ec),
                  (m.defaults = lS),
                  (m.defaultsDeep = cS),
                  (m.defer = EM),
                  (m.delay = MM),
                  (m.difference = Wp),
                  (m.differenceBy = Hp),
                  (m.differenceWith = Vp),
                  (m.drop = Jp),
                  (m.dropRight = $p),
                  (m.dropRightWhile = Kp),
                  (m.dropWhile = qp),
                  (m.fill = jp),
                  (m.filter = zE),
                  (m.flatMap = ZE),
                  (m.flatMapDeep = eM),
                  (m.flatMapDepth = tM),
                  (m.flatten = oc),
                  (m.flattenDeep = Qp),
                  (m.flattenDepth = zp),
                  (m.flip = SM),
                  (m.flow = _T),
                  (m.flowRight = gT),
                  (m.fromPairs = Yp),
                  (m.functions = gS),
                  (m.functionsIn = pS),
                  (m.groupBy = nM),
                  (m.initial = Zp),
                  (m.intersection = eE),
                  (m.intersectionBy = tE),
                  (m.intersectionWith = nE),
                  (m.invert = MS),
                  (m.invertBy = SS),
                  (m.invokeMap = sM),
                  (m.iteratee = ro),
                  (m.keyBy = aM),
                  (m.keys = Se),
                  (m.keysIn = we),
                  (m.map = ls),
                  (m.mapKeys = IS),
                  (m.mapValues = yS),
                  (m.matches = pT),
                  (m.matchesProperty = ET),
                  (m.memoize = us),
                  (m.merge = CS),
                  (m.mergeWith = Oc),
                  (m.method = MT),
                  (m.methodOf = ST),
                  (m.mixin = lo),
                  (m.negate = ds),
                  (m.nthArg = IT),
                  (m.omit = RS),
                  (m.omitBy = NS),
                  (m.once = TM),
                  (m.orderBy = oM),
                  (m.over = yT),
                  (m.overArgs = IM),
                  (m.overEvery = CT),
                  (m.overSome = RT),
                  (m.partial = eo),
                  (m.partialRight = Mc),
                  (m.partition = rM),
                  (m.pick = AS),
                  (m.pickBy = bc),
                  (m.property = xc),
                  (m.propertyOf = NT),
                  (m.pull = oE),
                  (m.pullAll = lc),
                  (m.pullAllBy = rE),
                  (m.pullAllWith = lE),
                  (m.pullAt = cE),
                  (m.range = AT),
                  (m.rangeRight = OT),
                  (m.rearg = yM),
                  (m.reject = uM),
                  (m.remove = uE),
                  (m.rest = CM),
                  (m.reverse = Ya),
                  (m.sampleSize = mM),
                  (m.set = bS),
                  (m.setWith = DS),
                  (m.shuffle = hM),
                  (m.slice = dE),
                  (m.sortBy = gM),
                  (m.sortedUniq = EE),
                  (m.sortedUniqBy = ME),
                  (m.split = ZS),
                  (m.spread = RM),
                  (m.tail = SE),
                  (m.take = TE),
                  (m.takeRight = IE),
                  (m.takeRightWhile = yE),
                  (m.takeWhile = CE),
                  (m.tap = FE),
                  (m.throttle = NM),
                  (m.thru = rs),
                  (m.toArray = Cc),
                  (m.toPairs = Dc),
                  (m.toPairsIn = Lc),
                  (m.toPath = GT),
                  (m.toPlainObject = Nc),
                  (m.transform = LS),
                  (m.unary = AM),
                  (m.union = RE),
                  (m.unionBy = NE),
                  (m.unionWith = AE),
                  (m.uniq = OE),
                  (m.uniqBy = bE),
                  (m.uniqWith = DE),
                  (m.unset = vS),
                  (m.unzip = Xa),
                  (m.unzipWith = cc),
                  (m.update = GS),
                  (m.updateWith = PS),
                  (m.values = Nn),
                  (m.valuesIn = wS),
                  (m.without = LE),
                  (m.words = Pc),
                  (m.wrap = OM),
                  (m.xor = vE),
                  (m.xorBy = GE),
                  (m.xorWith = PE),
                  (m.zip = wE),
                  (m.zipObject = xE),
                  (m.zipObjectDeep = BE),
                  (m.zipWith = UE),
                  (m.entries = Dc),
                  (m.entriesIn = Lc),
                  (m.extend = Ac),
                  (m.extendWith = fs),
                  lo(m, m),
                  (m.add = wT),
                  (m.attempt = wc),
                  (m.camelCase = FS),
                  (m.capitalize = vc),
                  (m.ceil = xT),
                  (m.clamp = xS),
                  (m.clone = DM),
                  (m.cloneDeep = vM),
                  (m.cloneDeepWith = GM),
                  (m.cloneWith = LM),
                  (m.conformsTo = PM),
                  (m.deburr = Gc),
                  (m.defaultTo = fT),
                  (m.divide = BT),
                  (m.endsWith = kS),
                  (m.eq = ot),
                  (m.escape = WS),
                  (m.escapeRegExp = HS),
                  (m.every = QE),
                  (m.find = YE),
                  (m.findIndex = sc),
                  (m.findKey = uS),
                  (m.findLast = XE),
                  (m.findLastIndex = ac),
                  (m.findLastKey = dS),
                  (m.floor = UT),
                  (m.forEach = dc),
                  (m.forEachRight = mc),
                  (m.forIn = mS),
                  (m.forInRight = hS),
                  (m.forOwn = fS),
                  (m.forOwnRight = _S),
                  (m.get = io),
                  (m.gt = wM),
                  (m.gte = xM),
                  (m.has = ES),
                  (m.hasIn = so),
                  (m.head = rc),
                  (m.identity = xe),
                  (m.includes = iM),
                  (m.indexOf = Xp),
                  (m.inRange = BS),
                  (m.invoke = TS),
                  (m.isArguments = en),
                  (m.isArray = H),
                  (m.isArrayBuffer = BM),
                  (m.isArrayLike = Pe),
                  (m.isArrayLikeObject = _e),
                  (m.isBoolean = UM),
                  (m.isBuffer = Wt),
                  (m.isDate = FM),
                  (m.isElement = kM),
                  (m.isEmpty = WM),
                  (m.isEqual = HM),
                  (m.isEqualWith = VM),
                  (m.isError = to),
                  (m.isFinite = JM),
                  (m.isFunction = Ot),
                  (m.isInteger = Sc),
                  (m.isLength = ms),
                  (m.isMap = Tc),
                  (m.isMatch = $M),
                  (m.isMatchWith = KM),
                  (m.isNaN = qM),
                  (m.isNative = jM),
                  (m.isNil = zM),
                  (m.isNull = QM),
                  (m.isNumber = Ic),
                  (m.isObject = de),
                  (m.isObjectLike = he),
                  (m.isPlainObject = li),
                  (m.isRegExp = no),
                  (m.isSafeInteger = YM),
                  (m.isSet = yc),
                  (m.isString = hs),
                  (m.isSymbol = We),
                  (m.isTypedArray = Rn),
                  (m.isUndefined = XM),
                  (m.isWeakMap = ZM),
                  (m.isWeakSet = eS),
                  (m.join = iE),
                  (m.kebabCase = VS),
                  (m.last = et),
                  (m.lastIndexOf = sE),
                  (m.lowerCase = JS),
                  (m.lowerFirst = $S),
                  (m.lt = tS),
                  (m.lte = nS),
                  (m.max = FT),
                  (m.maxBy = kT),
                  (m.mean = WT),
                  (m.meanBy = HT),
                  (m.min = VT),
                  (m.minBy = JT),
                  (m.stubArray = uo),
                  (m.stubFalse = mo),
                  (m.stubObject = bT),
                  (m.stubString = DT),
                  (m.stubTrue = LT),
                  (m.multiply = $T),
                  (m.nth = aE),
                  (m.noConflict = TT),
                  (m.noop = co),
                  (m.now = cs),
                  (m.pad = KS),
                  (m.padEnd = qS),
                  (m.padStart = jS),
                  (m.parseInt = QS),
                  (m.random = US),
                  (m.reduce = lM),
                  (m.reduceRight = cM),
                  (m.repeat = zS),
                  (m.replace = YS),
                  (m.result = OS),
                  (m.round = KT),
                  (m.runInContext = S),
                  (m.sample = dM),
                  (m.size = fM),
                  (m.snakeCase = XS),
                  (m.some = _M),
                  (m.sortedIndex = mE),
                  (m.sortedIndexBy = hE),
                  (m.sortedIndexOf = fE),
                  (m.sortedLastIndex = _E),
                  (m.sortedLastIndexBy = gE),
                  (m.sortedLastIndexOf = pE),
                  (m.startCase = eT),
                  (m.startsWith = tT),
                  (m.subtract = qT),
                  (m.sum = jT),
                  (m.sumBy = QT),
                  (m.template = nT),
                  (m.times = vT),
                  (m.toFinite = bt),
                  (m.toInteger = V),
                  (m.toLength = Rc),
                  (m.toLower = iT),
                  (m.toNumber = tt),
                  (m.toSafeInteger = iS),
                  (m.toString = te),
                  (m.toUpper = sT),
                  (m.trim = aT),
                  (m.trimEnd = oT),
                  (m.trimStart = rT),
                  (m.truncate = lT),
                  (m.unescape = cT),
                  (m.uniqueId = PT),
                  (m.upperCase = uT),
                  (m.upperFirst = ao),
                  (m.each = dc),
                  (m.eachRight = mc),
                  (m.first = rc),
                  lo(
                    m,
                    (function () {
                      var e = {};
                      return (
                        ut(m, function (n, i) {
                          ne.call(m.prototype, i) || (e[i] = n);
                        }),
                        e
                      );
                    })(),
                    { chain: !1 }
                  ),
                  (m.VERSION = s),
                  Qe(
                    [
                      "bind",
                      "bindKey",
                      "curry",
                      "curryRight",
                      "partial",
                      "partialRight",
                    ],
                    function (e) {
                      m[e].placeholder = m;
                    }
                  ),
                  Qe(["drop", "take"], function (e, n) {
                    (Q.prototype[e] = function (i) {
                      i = i === t ? 1 : Me(V(i), 0);
                      var o =
                        this.__filtered__ && !n ? new Q(this) : this.clone();
                      return (
                        o.__filtered__
                          ? (o.__takeCount__ = Re(i, o.__takeCount__))
                          : o.__views__.push({
                              size: Re(i, ct),
                              type: e + (o.__dir__ < 0 ? "Right" : ""),
                            }),
                        o
                      );
                    }),
                      (Q.prototype[e + "Right"] = function (i) {
                        return this.reverse()[e](i).reverse();
                      });
                  }),
                  Qe(["filter", "map", "takeWhile"], function (e, n) {
                    var i = n + 1,
                      o = i == or || i == of;
                    Q.prototype[e] = function (c) {
                      var h = this.clone();
                      return (
                        h.__iteratees__.push({ iteratee: x(c, 3), type: i }),
                        (h.__filtered__ = h.__filtered__ || o),
                        h
                      );
                    };
                  }),
                  Qe(["head", "last"], function (e, n) {
                    var i = "take" + (n ? "Right" : "");
                    Q.prototype[e] = function () {
                      return this[i](1).value()[0];
                    };
                  }),
                  Qe(["initial", "tail"], function (e, n) {
                    var i = "drop" + (n ? "" : "Right");
                    Q.prototype[e] = function () {
                      return this.__filtered__ ? new Q(this) : this[i](1);
                    };
                  }),
                  (Q.prototype.compact = function () {
                    return this.filter(xe);
                  }),
                  (Q.prototype.find = function (e) {
                    return this.filter(e).head();
                  }),
                  (Q.prototype.findLast = function (e) {
                    return this.reverse().find(e);
                  }),
                  (Q.prototype.invokeMap = K(function (e, n) {
                    return typeof e == "function"
                      ? new Q(this)
                      : this.map(function (i) {
                          return ni(i, e, n);
                        });
                  })),
                  (Q.prototype.reject = function (e) {
                    return this.filter(ds(x(e)));
                  }),
                  (Q.prototype.slice = function (e, n) {
                    e = V(e);
                    var i = this;
                    return i.__filtered__ && (e > 0 || n < 0)
                      ? new Q(i)
                      : (e < 0 ? (i = i.takeRight(-e)) : e && (i = i.drop(e)),
                        n !== t &&
                          ((n = V(n)),
                          (i = n < 0 ? i.dropRight(-n) : i.take(n - e))),
                        i);
                  }),
                  (Q.prototype.takeRightWhile = function (e) {
                    return this.reverse().takeWhile(e).reverse();
                  }),
                  (Q.prototype.toArray = function () {
                    return this.take(ct);
                  }),
                  ut(Q.prototype, function (e, n) {
                    var i = /^(?:filter|find|map|reject)|While$/.test(n),
                      o = /^(?:head|last)$/.test(n),
                      c = m[o ? "take" + (n == "last" ? "Right" : "") : n],
                      h = o || /^find/.test(n);
                    c &&
                      (m.prototype[n] = function () {
                        var _ = this.__wrapped__,
                          E = o ? [1] : arguments,
                          T = _ instanceof Q,
                          A = E[0],
                          O = T || H(_),
                          b = function (j) {
                            var z = c.apply(m, Pt([j], E));
                            return o && L ? z[0] : z;
                          };
                        O &&
                          i &&
                          typeof A == "function" &&
                          A.length != 1 &&
                          (T = O = !1);
                        var L = this.__chain__,
                          w = !!this.__actions__.length,
                          U = h && !L,
                          J = T && !w;
                        if (!h && O) {
                          _ = J ? _ : new Q(this);
                          var F = e.apply(_, E);
                          return (
                            F.__actions__.push({
                              func: rs,
                              args: [b],
                              thisArg: t,
                            }),
                            new Ye(F, L)
                          );
                        }
                        return U && J
                          ? e.apply(this, E)
                          : ((F = this.thru(b)),
                            U ? (o ? F.value()[0] : F.value()) : F);
                      });
                  }),
                  Qe(
                    ["pop", "push", "shift", "sort", "splice", "unshift"],
                    function (e) {
                      var n = Gi[e],
                        i = /^(?:push|sort|unshift)$/.test(e) ? "tap" : "thru",
                        o = /^(?:pop|shift)$/.test(e);
                      m.prototype[e] = function () {
                        var c = arguments;
                        if (o && !this.__chain__) {
                          var h = this.value();
                          return n.apply(H(h) ? h : [], c);
                        }
                        return this[i](function (_) {
                          return n.apply(H(_) ? _ : [], c);
                        });
                      };
                    }
                  ),
                  ut(Q.prototype, function (e, n) {
                    var i = m[n];
                    if (i) {
                      var o = i.name + "";
                      ne.call(Sn, o) || (Sn[o] = []),
                        Sn[o].push({ name: n, func: i });
                    }
                  }),
                  (Sn[es(t, Te).name] = [{ name: "wrapper", func: t }]),
                  (Q.prototype.clone = cg),
                  (Q.prototype.reverse = ug),
                  (Q.prototype.value = dg),
                  (m.prototype.at = kE),
                  (m.prototype.chain = WE),
                  (m.prototype.commit = HE),
                  (m.prototype.next = VE),
                  (m.prototype.plant = $E),
                  (m.prototype.reverse = KE),
                  (m.prototype.toJSON =
                    m.prototype.valueOf =
                    m.prototype.value =
                      qE),
                  (m.prototype.first = m.prototype.head),
                  Qn && (m.prototype[Qn] = JE),
                  m
                );
              },
              pn = H_();
            Kt ? (((Kt.exports = pn)._ = pn), (ra._ = pn)) : (Ie._ = pn);
          }).call(Xc);
        })(bn, bn.exports)),
      bn.exports
    );
  }
  var po = Zc();
  const ui = !(
      (ar = location == null ? void 0 : location.search) != null &&
      ar.includes("hasBomb=false")
    ),
    Eo = ui ? ["CASH_BOMB"] : [],
    eu = [I.COMMAND_LOGIN, I.COMMAND_SUBSCRIBE_REMOTE_GAME],
    sn = {
      jackpotCards: ["MLM", "MLM_PLUS", ...Eo],
      goldenCoinsLink: ["GOLDEN_COINS_LINK"],
      all: ["MLM", "MLM_PLUS", ...Eo, "GOLDEN_COINS_LINK", "EQ"],
    },
    Ce = class Ce extends q.EventHandler {
      constructor(t, s) {
        super();
        u(this, "_mainModel");
        u(this, "_socketManager");
        u(this, "_feedType", "");
        u(this, "_jackpotType", "");
        u(this, "_activeJackpotTypes", sn.all);
        u(this, "_remoteMlmJackpotKey", "jackpotCards");
        u(this, "_jackpotStatisticsPollingTimer");
        u(this, "_lastWin", { screenName: "", winAmount: 0, winLevel: -1 });
        u(this, "_lastTimestamp", 0);
        u(this, "_bombSettings");
        u(this, "_hasFetchedInitialData", !1);
        (this._mainModel = t), (this._socketManager = s);
      }
      get feedType() {
        return this._feedType;
      }
      get jackpotType() {
        return this._jackpotType;
      }
      get isUsingPolling() {
        return this._mainModel.hasRemoteJackpots;
      }
      static getJackpotType(t) {
        var s;
        return (s = Ce.TYPE_MAP[t]) == null ? void 0 : s.jackpotType;
      }
      static getFeedType(t) {
        var s;
        return (s = Ce.TYPE_MAP[t]) == null ? void 0 : s.feedType;
      }
      static isJackpotFeedEvent(t) {
        return (
          t.command === "event" &&
          (t.gameIdentificationNumber === 0 || !!t.feedType)
        );
      }
      initializeJackpots() {
        if (
          (this.determineJackpotType(Object.values(this._mainModel.gamesList)),
          this.isUsingPolling)
        )
          this.startRemoteJackpotStatisticsPolling();
        else {
          const { isHybrid: t } = this._mainModel;
          !t && this._feedType && this.sendFeedCommand();
        }
      }
      determineJackpotType(t) {
        const s = this.getFirstJackpotFromGames(t);
        s &&
          ((this._feedType = Ce.getFeedType(s)),
          (this._jackpotType = Ce.getJackpotType(s))),
          (this._mainModel.hasRemoteJackpots =
            this._feedType === "remoteJackpot"),
          console.log("feedType:", this.feedType);
      }
      fetchJackpots() {
        this.isUsingPolling &&
          ((this._activeJackpotTypes = sn.all),
          this.getRemoteJackpotStatistics());
      }
      hasBomb(t) {
        var R, y;
        const { jackpotGameType: s, gameType: l } =
            ((R = this._mainModel.gamesList) == null ? void 0 : R[t]) ?? {},
          d = t >= 8e3 && t <= 9e3,
          f = /EQSlot$/.test(l),
          M = this._bombSettings;
        return !ui || d || f || s !== "RemoteJackpot"
          ? !1
          : M && !((y = M.disabledGins) != null && y.includes(t));
      }
      async getRemoteJackpotStatistics() {
        var R, y, D;
        const { currency: t, clientIdentifier: s } = this._mainModel.login,
          l = this._mainModel.apiRoot,
          d = this._hasFetchedInitialData ? this._activeJackpotTypes : sn.all,
          f = d !== sn.all;
        const sessionKey = this._mainModel.initialRemoteGameData.sessionKey;
        this._hasFetchedInitialData = !0;
        const M = await fetch(
            //   `https://${l}/jackpot-stats/statistics/${s.portalUid}?currency=${t}&jackpotTypes=${d}`
            `https://egtapijackfront.jcplay.vip/jackpotstats?sessionKey=${sessionKey}`
            //  `http://${l}:28090/jackpotstats?sessionKey=${sessionKey}`
        );
        if (M.ok) {
          const v = await M.json(),
            k = this.getJackpotWin(v.jackpotCards ?? this._lastWin),
            $ = +new Date(
              ((R = v.jackpotCards) == null ? void 0 : R.timestamp) ??
                Date.now()
            );
          if ($ && $ < this._lastTimestamp) return;
          this._lastTimestamp = $;
          const se = {
            command: "event",
            complex: {
              ...po.pick(v, [
                "goldenCoinsLink",
                "jackpotCards",
                "cashBomb",
                "egyptQuest",
              ]),
              isPartial: f,
            },
            jackpotWon:
              this._lastWin.winAmount &&
              Object.keys(this._lastWin).some(
                (le) => this._lastWin[le] !== k[le]
              ),
            msg: "success",
            feedType: this.feedType,
            eventTimestamp: $,
          };
          (this._lastWin = k),
            d.includes("CASH_BOMB") &&
              ((y = v.cashBomb) != null && y.activeSchedule
                ? (this._bombSettings = {
                    ...this._bombSettings,
                    ...((D = v.cashBomb) == null ? void 0 : D.portalSettings),
                  })
                : (this._bombSettings = null)),
            this.fire(p.EVENT_RECEIVED, se);
        } else
          !f &&
            [403, 404].includes(M.status) &&
            ((this._jackpotType = ""),
            this._mainModel.actions.disableJackpot());
      }
      getJackpotWin(t) {
        const s = Ce.WIN_LEVELS.map(
            (d) => +new Date(t[`lastWinDateLevel${d}`])
          ),
          l = s.indexOf(Math.max(...s));
        return {
          winLevel: l,
          winAmount: t[`lastWinLevel${Ce.WIN_LEVELS[l]}`],
          screenName: t[`lastWinUserLevel${Ce.WIN_LEVELS[l]}`],
        };
      }
      sendFeedCommand() {
        this._mainModel.isGameReconnect ||
          this._socketManager.send({
            command: "feed",
            qName: "jServer.gameManager.feed",
            feedType: this.feedType,
          });
      }
      startRemoteJackpotStatisticsPolling() {
        !this._jackpotStatisticsPollingTimer &&
          this._mainModel.login.clientIdentifier &&
          (this.getRemoteJackpotStatistics(),
          (this._jackpotStatisticsPollingTimer = setInterval(() => {
            this.getRemoteJackpotStatistics();
          }, Ce.POLLING_INTERVAL)));
      }
      getFirstJackpotFromGames(t) {
        var s;
        return (s = t.find(
          (l) => l.jackpotGameType && l.jackpotGameType !== I.NO_JACKPOT
        )) == null
          ? void 0
          : s.jackpotGameType;
      }
      updateJackpotState(t, s) {
        if (this._mainModel.hasRemoteJackpots) {
          const l = this.adaptRemoteJackpot(t);
          s
            ? (l.winLevel ?? (l.winLevel = this._lastWin.winLevel),
              l.screenName ?? (l.screenName = this._lastWin.screenName),
              l.winAmount ?? (l.winAmount = this._lastWin.winAmount))
            : (delete l.winLevel, delete l.screenName, delete l.winAmount),
            l.levelI ?? (l.levelI = l.currentLevelI),
            l.levelII ?? (l.levelII = l.currentLevelII),
            l.levelIII ?? (l.levelIII = l.currentLevelIII),
            l.levelIV ?? (l.levelIV = l.currentLevelIV),
            (t = l);
        } else {
          const l = /EQ/.test(this.jackpotType) ? "egyptQuest" : "jackpotCards";
          t.jackpotId = l;
          const d = this.mapLocalJackpotState(t);
          Object.assign(t, { ...d, [l]: d });
        }
        return (
          this._mainModel.options.shouldHideJackpotWinnerNames &&
            this.updateJackpotWinnerNames(t),
          (this._mainModel.jackpot = t),
          this._mainModel.actions.updateJackpot(t),
          t
        );
      }
      mapLocalJackpotState({ timestamp: t, jackpotId: s, ...l }) {
        return {
          timestamp: t,
          jackpotId: s,
          levels: Ce.WIN_LEVELS.map((d) => ({
            balance: l[`level${d}`] ?? l[`currentLevel${d}`],
            winCount: l[`winsLevel${d}`],
            largestWin: l[`largestWinLevel${d}`] && {
              winAmount: l[`largestWinLevel${d}`],
              winDate: l[`largestWinDateLevel${d}`],
              winUser: l[`largestWinUserLevel${d}`],
            },
            lastWin: l[`lastWinLevel${d}`] && {
              winAmount: l[`lastWinLevel${d}`],
              winDate: l[`lastWinDateLevel${d}`],
              winUser: l[`lastWinUserLevel${d}`],
            },
          })),
        };
      }
      mapJackpotLinkState(t) {
        const s = "timestamp" in t ? t.timestamp : "",
          l = "currencyStatistics" in t ? t.currencyStatistics[0] : t;
        return {
          timestamp: s,
          jackpotId: "goldenCoinsLink",
          coefficient: l.schemaSettings.coefficient,
          levels: l.levels,
          staticLevels: ["mini", "minor"].map((d) => {
            const f = {};
            return (
              l.schemaSettings.betSectors.forEach(({ betRanges: M, ...R }) => {
                M.forEach((y) => {
                  f[y] = R[d];
                });
              }),
              f
            );
          }),
        };
      }
      mapEgyptQuestState({ timestamp: t, currencyStatistics: s }) {
        const l = s[0];
        return {
          timestamp: t,
          jackpotId: "egyptQuest",
          levels: l.levels.map((d, f) => ({
            ...d,
            balance: po.last(l.schemaBalances).balances[f],
          })),
        };
      }
      mapCashBombState(t) {
        if (t != null && t.activeSchedule) {
          const { start: s, end: l } = t.activeSchedule,
            d = Date.now();
          if (+new Date(s) < d && d < +new Date(l))
            return { ...t, isActive: !0 };
        }
        return t ? { isActive: !1 } : void 0;
      }
      updateJackpotGameState(t) {
        if (
          this._mainModel.hasRemoteJackpots &&
          t != null &&
          t.jackpotGameState
        ) {
          const s = t.jackpotGameState.jackpotCards;
          t.jackpotGameState = {};
          for (let l = 0; l < 12; l++)
            l in s && (t.jackpotGameState[l] = s[l] * 13);
        }
      }
      adaptRemoteJackpot({
        jackpotCards: t,
        goldenCoinsLink: s,
        cashBomb: l,
        egyptQuest: d,
        isPartial: f,
      }) {
        var M, R;
        return (
          t && (t.jackpotId = "jackpotCards"),
          {
            ...(t && { ...t, jackpotCards: this.mapLocalJackpotState(t) }),
            ...(((M = s == null ? void 0 : s.currencyStatistics) == null
              ? void 0
              : M[0]) && { goldenCoinsLink: this.mapJackpotLinkState(s) }),
            cashBomb: ui ? this.mapCashBombState(l) : void 0,
            ...(((R = d == null ? void 0 : d.currencyStatistics) == null
              ? void 0
              : R[0]) && { ...d, egyptQuest: this.mapEgyptQuestState(d) }),
            isPartial: f,
          }
        );
      }
      updateJackpotWinnerNames(t) {
        Ce.WINNER_NAME_FIELDS.forEach((l) => {
          t[l] && (t[l] = "");
        }),
          ["jackpotCards", "goldenCoinsLink", "egyptQuest"].forEach((l) => {
            var d, f;
            (f = (d = t[l]) == null ? void 0 : d.levels) == null ||
              f.forEach((M) => {
                M.lastWin && (M.lastWin.winUser = ""),
                  M.largestWin && (M.largestWin.winUser = "");
              });
          });
      }
      isLinkSubscribe(t, s) {
        var l, d, f;
        return (
          /login|subscribe_game/.test(t) &&
          !!(
            (f =
              (d = (l = s.states) == null ? void 0 : l.jackpotState) == null
                ? void 0
                : d.jackpotState) != null && f.goldenCoinsLink
          )
        );
      }
      setBombExplosion(t) {
        if (t.awardType !== "CASH_BOMB") return;
        const s = +new Date();
        this.getRemoteJackpotStatistics(),
          this._mainModel.actions.updateJackpot({
            cashBomb: {
              explosion: {
                amount: +(t.amount ?? 0),
                balance: +(t.balance ?? 0),
                winLevel: t.payload.winLevel,
                triggeredAt: s,
              },
            },
            isPartial: !0,
          });
      }
      setBombSettings({ complex: t, settings: s, currency: l }) {
        var f, M;
        const d =
          (t == null ? void 0 : t.cashBomb) ??
          ((f = s == null ? void 0 : s.jackpotSettings) == null
            ? void 0
            : f.cashBomb);
        d &&
          ((this._bombSettings = { ...this._bombSettings, ...d }),
          (this._mainModel.options.parametersWhichDoNotAffectGameplay.cashBomb =
            {
              ...d,
              qBets: `${window.utils.formatMoney(d.jackpotMinBet)} ${
                l ?? ((M = this._mainModel.login) == null ? void 0 : M.currency)
              }`,
            }));
      }
      [p.RESPONSE_RECEIVED]({ command: t, complex: s, ...l }) {
        if (
          (this.isLinkSubscribe(t, l) &&
            ((this._activeJackpotTypes = sn.goldenCoinsLink),
            Object.assign(
              l.states.jackpotState,
              this.mapJackpotLinkState(
                l.states.jackpotState.jackpotState.goldenCoinsLink
              )
            )),
          ui &&
            [I.COMMAND_SETTINGS, ...eu].includes(t) &&
            this.setBombSettings({ complex: s, ...l }),
          !!s &&
            (t === I.COMMAND_SUBSCRIBE &&
              (this.updateJackpotGameState(s.currentState),
              this.updateJackpotGameState(s),
              s.jackpotState &&
                ((this._activeJackpotTypes = sn.jackpotCards),
                (s.jackpotState = this.updateJackpotState(
                  { ...s.jackpotState, isPartial: !0 },
                  !1
                )),
                (this._lastTimestamp = l.eventTimestamp))),
            t === I.COMMAND_SETTINGS &&
              this._mainModel.hasRemoteJackpots &&
              Object.entries(s[this._remoteMlmJackpotKey] ?? {}).forEach(
                ([d, f]) => {
                  d === "contribution"
                    ? (s[d] = parseFloat(f) / 100)
                    : typeof f == "string" && f.includes(".")
                    ? (s[d] = Math.round(parseFloat(f) * 100))
                    : (s[d] = +f);
                }
              ),
            t == I.COMMAND_LOGIN && this._mainModel.isHybrid))
        ) {
          const d = Object.values(s).reduce((f, M) => f.concat(M));
          this.determineJackpotType(d),
            this._feedType && !this.isUsingPolling && this.sendFeedCommand();
        }
      }
      [p.EVENT_RECEIVED](t) {
        if ("awardType" in t) {
          console.log("AWARD RECEIVED", t), this.setBombExplosion(t);
          return;
        }
        t.command === "event" &&
          t.complex &&
          (t.complex = this.updateJackpotState(t.complex, t.jackpotWon)),
          t.command == I.COMMAND_JACKPOT_WON &&
            this.isUsingPolling &&
            setTimeout(() => this.getRemoteJackpotStatistics(), 2e3);
      }
    };
  u(Ce, "WIN_LEVELS", ["I", "II", "III", "IV"]),
    u(Ce, "WINNER_NAME_FIELDS", [
      "screenName",
      "largestWinUserLevelI",
      "largestWinUserLevelII",
      "largestWinUserLevelIII",
      "largestWinUserLevelIV",
      "largestWinUserLevelV",
      "lastWinUserLevelI",
      "lastWinUserLevelII",
      "lastWinUserLevelIII",
      "lastWinUserLevelIV",
      "lastWinUserLevelV",
    ]),
    u(Ce, "TYPE_MAP", {
      MLMJackpot: { jackpotType: "MLMJackpot", feedType: "mlmJackpot" },
      MLMJackpotLocal: { jackpotType: "MLMJackpot", feedType: "mlmJackpot" },
      MLMPlusJackpot: { jackpotType: "MLMJackpot", feedType: "mlmPlusJackpot" },
      EQJackpot: { jackpotType: "EQJackpot", feedType: "egyptQuestJackpot" },
      EQJackpotLocal: {
        jackpotType: "EQJackpot",
        feedType: "egyptQuestJackpot",
      },
      RemoteJackpot: {
        jackpotType: "RemoteJackpot",
        feedType: "remoteJackpot",
      },
      NoJackpot: { jackpotType: "NoJackpot" },
    }),
    u(Ce, "POLLING_INTERVAL", 5e3);
  let $e = Ce,
    tu = class extends q.EventHandler {
      constructor(t, s, l, d, f) {
        super();
        u(this, "_socketManager");
        u(this, "_mainModel");
        u(this, "_gameSelector");
        u(this, "_favoritesManager");
        u(this, "_jackpotManager");
        (this._socketManager = t),
          (this._mainModel = s),
          (this._gameSelector = l),
          (this._favoritesManager = d),
          (this._jackpotManager = f),
          window.addEventListener("message", ({ data: M }) => {
            (M == null ? void 0 : M.from) === "game-history" &&
              (M == null ? void 0 : M.type) === "requestGamesMetadata" &&
              this.postGamesMetadata();
          });
      }
      postGamesMetadata() {
        var t;
        (t = window.frames[0]) == null ||
          t.postMessage(
            {
              from: "game-platform",
              to: "game-history",
              type: "gamesMetadata",
              data: Object.values(this._mainModel.gamesList).map((s) => ({
                gin: s.gin,
                icon: s.gameIconName,
                jackpot: s.mappedJackpotGameType,
                promoMode: s.promoGameType,
              })),
            },
            "*"
          );
      }
      async updateGamesList(t) {
        var f;
        (this._mainModel.gamesList = {}),
          (this._mainModel.gamesWithBonusesList = {});
        const s = G.getCurrencyInfo(t.currency);
        s.displayValue && (this._mainModel.login.currency = s.displayValue);
        const l = this._mainModel.options.gameIdentificationNumber;
        this._mainModel.isSingleGameMode =
          this._mainModel.options.dontVisualizePortal ||
          !this._mainModel.login.multigame;
        const d = new Set();
        for (const M of Object.values(t.complex))
          for (const R of M) {
            const y = R.gameIdentificationNumber;
            this._mainModel.isMobileGameUnavailable(y) ||
              (this._mainModel.isSingleGameMode && l != y) ||
              d.add(y);
          }
        await G.preloadMissingGameConfigs(
          Array.from(d),
          this._mainModel.thirdPartyConfigs
        );
        for (const M of Object.values(t.complex))
          for (const R of M) {
            const y = R.gameIdentificationNumber,
              D = G.getGameType(y);
            (this._mainModel.isSingleGameMode && l != y) ||
              ((R.gin = y),
              (R.gameType = D),
              (R.mappedJackpotGameType = $e.getJackpotType(R.jackpotGameType)),
              (R.gameIconName = G.getGameIconName(
                y,
                this._mainModel.promoModes
              )),
              (f = this._mainModel.login.maxCap) != null &&
                f.pendingWinAmount &&
                (R.pendingWinAmount =
                  this._mainModel.login.maxCap.pendingWinAmount > 0),
              this._mainModel.promoModes.length &&
                (R.promoGameType = G.getPromoGameType(
                  y,
                  this._mainModel.promoModes
                )),
              this._mainModel.thirdPartyConfigs[R.gin] &&
                Object.assign(R, this._mainModel.thirdPartyConfigs[R.gin]),
              (this._mainModel.gamesList[y] = {
                ...this._mainModel.gamesList[y],
                ...R,
              }),
              R.bonusSpins != null &&
                (this._mainModel.gamesWithBonusesList[y] = R));
          }
      }
      async [p.RESPONSE_RECEIVED](t) {
        if (t.command == I.COMMAND_CONFIG)
          if (t.status)
            this._socketManager.send({
              command: I.COMMAND_LOGIN,
              qName: `jServer.gameManager.${I.COMMAND_LOGIN}`,
              platformType: "desktop",
            });
          else
            throw (
              (console.error(`Error: scenario${t.scenario} failed to load`),
              Error(`scenario${t.scenario} failed to load`))
            );
        else if (t.command == I.COMMAND_LOGIN && t.msg == I.MSG_SUCCESS) {
          this._mainModel.saveInitialRemoteGameData(t),
            (this._mainModel.login = t),
            this._mainModel.isGameReconnect || (await this.updateGamesList(t));
          const s = this._mainModel.options.gameIdentificationNumber,
            l =
              this._mainModel.isMobileGameUnavailable(s) &&
              this._mainModel.gamesList[s].recovery != g.NO_RECOVERY;
          if (
            (this._jackpotManager.initializeJackpots(),
            t.balance &&
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            t.playerName &&
              ((this._mainModel.playerName = t.playerName),
              this._mainModel.actions.updatePlayerName(
                this._mainModel.playerName
              ),
              this._mainModel.actions.updateCurrency(
                t.currency,
                G.getCurrencyInfo(t.currency)
              )),
            t.languages)
          ) {
            const { languages: f } = t;
            if (f.indexOf(this._mainModel.options.lang) == -1) {
              const M = f.length == 0 || f.includes("en") ? "en" : f[0];
              this._mainModel.actions.setActiveLanguage(M);
            }
            this._mainModel.actions.setLanguages(t.languages);
          }
          this._mainModel.actions.updateMinimumSpinTime(t.minimumSpinTime || 0),
            this._mainModel.actions.setupGroups(t.groups);
          const d = Object.keys(this._mainModel.gamesList);
          if (d.length == 0)
            l
              ? this._mainModel.actions.setTerminalMessageType(
                  g.MOBILE_GAME_UNAVAILABLE
                )
              : this._mainModel.actions.setTerminalMessageType(
                  I.MSG_GAME_FILTERED
                );
          else {
            d.length == 1 &&
              ((this._mainModel.isSingleGameMode = !0),
              (this._mainModel.options.gameIdentificationNumber =
                this._mainModel.gamesList[d[0]].gameIdentificationNumber)),
              this._gameSelector.updateRecentlyPlayed(),
              this._favoritesManager.updateFavorites(),
              this._mainModel.actions.updateGamesList(
                this._mainModel.gamesList
              );
            let f = !1;
            this._mainModel.options.gameIdentificationNumber != -1 &&
              (this._mainModel.gamesList[
                this._mainModel.options.gameIdentificationNumber
              ] == null
                ? this._mainModel.isSingleGameMode
                  ? (this._mainModel.actions.setTerminalMessageType(
                      I.MSG_GAME_FILTERED
                    ),
                    (f = !0))
                  : l
                  ? this._mainModel.actions.setPopUpType(
                      g.MOBILE_GAME_UNAVAILABLE
                    )
                  : this._mainModel.actions.setPopUpType(I.MSG_GAME_FILTERED)
                : this._mainModel.isGameReconnect ||
                  this._mainModel.actions.autoStartGame(
                    this._mainModel.options.gameIdentificationNumber
                  )),
              f ||
                this._mainModel.actions.platformInitialized(
                  this._jackpotManager.jackpotType
                );
          }
          this.postGamesMetadata();
        } else
          t.command == I.COMMAND_LOGIN &&
            t.msg == I.MSG_GAME_FILTERED &&
            this._mainModel.actions.setTerminalMessageType(I.MSG_GAME_FILTERED);
      }
      [p.REQUEST_TIMED_OUT](t) {
        t.command == I.COMMAND_LOGIN &&
          (console.log("Login timed out"), this._socketManager.close());
      }
    };
  class nu extends q.EventEmitter {
    constructor() {
      super(...arguments);
      u(this, "_requestsTimeoutData", new Map());
    }
    registerRequest(t) {
      if (this._requestsTimeoutData.has(t.messageId)) return;
      const s = setTimeout(() => {
        (this._requestsTimeoutData.get(t.messageId).hasTimedOut = !0),
          this.fire(p.REQUEST_TIMED_OUT, t);
      }, 1e4);
      this._requestsTimeoutData.set(t.messageId, {
        hasTimedOut: !1,
        timerId: s,
      });
    }
    clear() {
      this._requestsTimeoutData.forEach((t) => {
        clearTimeout(t.timerId);
      });
    }
    isResponseValid(t) {
      return (
        this._requestsTimeoutData.has(t.messageId) &&
        !this._requestsTimeoutData.get(t.messageId).hasTimedOut
      );
    }
    registerResponse(t) {
      const s = this._requestsTimeoutData.get(t.messageId);
      s != null &&
        (clearInterval(s.timerId),
        this._requestsTimeoutData.delete(t.messageId));
    }
  }
  class iu extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_mainModel");
      this._mainModel = t;
    }
    [p.EVENT_RECEIVED](t) {
      t.balance &&
        ((this._mainModel.balance = t.balance),
        this._mainModel.actions.updateBalance(this._mainModel.balance));
    }
  }
  class su extends q.EventHandler {
    constructor(t, s, l) {
      super();
      u(this, "_mainModel");
      u(this, "_socketManager");
      u(this, "_jackpotManager");
      (this._mainModel = t),
        (this._socketManager = s),
        (this._jackpotManager = l),
        (t.defaultSessionKey = {
          sessionKey: t.options.sessionKey,
          gameIdentificationNumber: t.options.gameIdentificationNumber,
        }),
        setTimeout(async () => {
          await G.preloadMissingGameConfigs(
            [t.options.gameIdentificationNumber],
            this._mainModel.thirdPartyConfigs
          ),
            t.actions.autoStartGame(t.options.gameIdentificationNumber);
        }, 0);
    }
    async [p.RESPONSE_RECEIVED](t) {
      t.command == I.COMMAND_LOGIN &&
        t.msg == I.MSG_SUCCESS &&
        ((this._mainModel.options.login = t),
        (this._mainModel.login = t),
        this.init().catch((s) => {
          console.error("Initialization error:", s);
        }));
    }
    async init() {
      const { login: t, actions: s, options: l } = this._mainModel;
      t.gin >= 0 && (l.gameIdentificationNumber = t.gin);
      let d = "Mgs-Auth-Token";
      t[d] || (d = d.toLowerCase()),
        (this._mainModel.mgsAuthTokenKeyName = d),
        (t[d] = l[d]),
        t.balance &&
          ((this._mainModel.balance = t.balance),
          s.updateBalance(this._mainModel.balance)),
        this._jackpotManager.initializeJackpots(),
        (this._mainModel.playerName = t.screenName),
        s.updatePlayerName(this._mainModel.playerName),
        s.updateCurrency(t.currency, G.getCurrencyInfo(t.currency));
      const { languages: f } = t,
        M = t.language ?? this._mainModel.options.lang;
      if (!f.includes(M)) {
        const D = !f.length || f.includes("en") ? "en" : f[0];
        s.setActiveLanguage(D), (this._mainModel.language = D);
      }
      s.setLanguages(f);
      const { gamesList: R } = this._mainModel,
        y = Object.keys(R).map(Number);
      if (y.length == 0) {
        this.fire(p.GAME_INCORRECTLY_CONFIGURED);
        return;
      }
      await G.preloadMissingGameConfigs(y, this._mainModel.thirdPartyConfigs),
        y.length == 1 &&
          ((this._mainModel.isSingleGameMode = !0),
          (l.gameIdentificationNumber = R[y[0]].gin)),
        s.platformInitialized(this._jackpotManager.jackpotType);
    }
  }
  const Et = class Et extends q.EventHandler {
    constructor(t, s, l) {
      super();
      u(this, "_gin");
      u(this, "_socket");
      u(this, "_eventQueue", []);
      u(this, "_eventTimer");
      u(this, "_sessionKey");
      u(this, "_mainModel");
      u(this, "_requestTimeoutHandler");
      u(this, "_isFirstGameInitialized", !1);
      u(this, "_sessionManager");
      u(this, "_reconnectTimeout");
      u(this, "_isReconnecting", !1);
      u(this, "_currentConnectionRetry", 0);
      u(this, "_maxConnectionRetries", 7);
      u(this, "stopTryingToReconnect", !1);
      (this._mainModel = t),
        (this._requestTimeoutHandler = s),
        (this._sessionManager = l);
    }
    get isFirstGameInitialized() {
      return this._isFirstGameInitialized;
    }
    forceReconnect() {
      this.tryToReconnect();
    }
    send(t) {
      var s;
      if (t.gameIdentificationNumber == null && t.command !== "feed")
        throw new Error("Don`t know where to send requests that have no gin");
      if ((s = this._socket) != null && s.isOpen) return this.sendRequest(t);
      throw Error(
        "There is no open socket. initGameSocket should be called before trying to send data."
      );
    }
    initGameSocket(t) {
      var l;
      this.closePreviousGameSockets();
      const s = G.isRemoteGame(t, this._mainModel.options.promoModes);
      ((l = this._mainModel.defaultSessionKey) == null
        ? void 0
        : l.gameIdentificationNumber) === t ||
      (this._isReconnecting &&
        this._mainModel.options.gameIdentificationNumber === t)
        ? (this._isReconnecting
            ? this.createGameSocket(t, this._mainModel.options.sessionKey, s)
            : this.createGameSocket(
                t,
                this._mainModel.defaultSessionKey.sessionKey,
                s
              ),
          (this._mainModel.defaultSessionKey = null))
        : this._sessionManager.getSessionKey(t).then((d) => {
            this.createGameSocket(t, d, s);
          });
    }
    close() {
      try {
        this.cleanUpSocket();
      } catch {}
    }
    [p.REQUEST_TIMED_OUT](t) {
      this._isReconnecting || this.onSocketLostConnection();
    }
    get shouldReconnectForGame() {
      const { isGameAuthorizedForReconnect: t } = this._mainModel,
        { shouldDisableReconnect: s } = this._mainModel.options,
        l = this._mainModel.options.gameIdentificationNumber === -1;
      return !s && (t || l);
    }
    closePreviousGameSockets() {
      try {
        this.cleanUpSocket(!0);
      } catch {}
    }
    createGameSocket(t, s, l = !1) {
      var y;
      const {
          tcpProtocol: d,
          tcpPort: f,
          shouldNotUseSocketWebWorker: M,
        } = this._mainModel.options,
        R = `${d}://${this._mainModel.apiRoot}:${f}?sessionKey=${s}`;
      this._socket &&
        ((this._socket.onopen = null),
        (this._socket.onclose = null),
        (this._socket.onerror = null),
        (this._socket.onlostconnection = null),
        (this._socket.onmessage = null),
        (this._socket = null)),
        (this._socket = new nn(R, M)),
        (this._sessionKey = s),
        (this._gin = t),
        (this._socket.onopen = async () => {
          this.sendRequest(this.getInitialRequestData(l, t)),
            this._isReconnecting &&
              (this._mainModel.actions.connectionRestored(t),
              this.resetReconnection());
        }),
        this._mainModel.hasValidARecord == null &&
          (y = this._mainModel.options.aRecord) != null &&
          y.replace("https://", "") &&
          setTimeout(() => {
            var D, v;
            this._mainModel.hasValidARecord == null &&
              ((v = (D = this._socket).onerror) == null || v.call(D));
          }, 20 * 1e3),
        this.configureListeners();
    }
    getInitialRequestData(t, s) {
      return t
        ? {
            command: I.COMMAND_INIT_REMOTE_GAME,
            platformType: this._mainModel.platformType,
            gin: s,
          }
        : {
            command: I.COMMAND_LOGIN,
            platformType: this._mainModel.platformType,
            gameIdentificationNumber: s,
            qName: "jServer.gameManager.login",
          };
    }
    sendRequest(t) {
      return (
        (t.sessionKey = this._sessionKey),
        (t.messageId = Et.REQUEST_RESPONSE_IDENTIFICATOR + tn.create()),
        this._requestTimeoutHandler.registerRequest(t),
        this._socket.send(JSON.stringify(t)),
        t.messageId
      );
    }
    cleanUpSocket(t = !1, s = !0, l = 0) {
      !this.stopTryingToReconnect &&
      this.shouldReconnectForGame &&
      !s &&
      Et.CLOSE_EVENT_CODE_FOR_RECONNECTING === l
        ? this.tryToReconnect()
        : !this._isReconnecting &&
          this._socket &&
          (console.log(`Socket cleaned ${new Date()}`),
          t && (this._socket.onclose = null),
          this._socket.close(),
          (this._socket = null));
    }
    configureListeners() {
      (this._socket.onclose = (t) => {
        this.handleEvent("close", t);
      }),
        (this._socket.onerror = () => {
          var t;
          if (this._mainModel.hasValidARecord == null) {
            (t = this._mainModel).hasValidARecord ?? (t.hasValidARecord = !1),
              (this._mainModel.defaultSessionKey = {
                gameIdentificationNumber: this._gin,
                sessionKey: this._sessionKey,
              });
            const { options: s } = this._mainModel;
            console.warn(
              `Unable to create socket to ${s.aRecord}, connecting to ${s.tcpHost}`
            ),
              this.initGameSocket(this._gin);
          } else this.handleEvent("error", null);
        }),
        (this._socket.onmessage = (t) => {
          var s;
          (s = this._mainModel).hasValidARecord ?? (s.hasValidARecord = !0),
            this.onSocketMessage(t);
        }),
        (this._socket.onlostconnection = () => {
          console.log(`Connection timeout ${new Date()}`),
            this.onSocketLostConnection();
        });
    }
    onSocketMessage(t) {
      if (t == "pong") return;
      const s = Je.adaptToLegacyData(JSON.parse(t), this._mainModel);
      if (
        (s.winAmount !== void 0 && this._mainModel.setWinAmount(s),
        this._mainModel.options.gameIdentificationNumber === -1 &&
          this._mainModel.isGameReconnect &&
          (this._mainModel.isGameReconnect = !1),
        s.balance >= 0 && this._mainModel.actions.updateBalance(s.balance),
        s.playerIdToken && tn.initPrefix(s.playerIdToken),
        ([
          I.MSG_SESSION_TIMEOUT,
          I.MSG_SESSION_OVERRIDE,
          I.MSG_CONNECTION_CLOSED,
          I.MSG_MAINTENANCE,
          I.MSG_MAINTENANCE_CONNECTION_CLOSED,
        ].includes(s.reason) ||
          s.state === "invalid") &&
          (this.resetReconnection(), (this.stopTryingToReconnect = !0)),
        this._requestTimeoutHandler.isResponseValid(s)
          ? (this._requestTimeoutHandler.registerResponse(s),
            this._socket.updateLastResponseTime(),
            this.fire(p.RESPONSE_RECEIVED, s),
            this._mainModel.actions.processResponse(s))
          : Et.isEvent(s) &&
            (this.fire(p.EVENT_RECEIVED, s),
            this._mainModel.actions.processResponse(s)),
        s.command == I.COMMAND_LOGIN)
      ) {
        if (s.msg !== I.MSG_SUCCESS) {
          this.cleanUpSocket();
          return;
        }
        if (
          ((this._isFirstGameInitialized = !0),
          (this._mainModel.login.playerIdToken = s.playerIdToken),
          this._mainModel.options.preventAutoStartGame)
        ) {
          this.cleanUpSocket();
          return;
        }
        this._socket.startPing();
      } else s.command == I.COMMAND_UNSUBSCRIBE && this.cleanUpSocket();
    }
    static isEvent({ messageId: t }) {
      return !(t != null && t.startsWith(Et.REQUEST_RESPONSE_IDENTIFICATOR));
    }
    resetReconnection() {
      clearTimeout(this._reconnectTimeout),
        (this._reconnectTimeout = null),
        (this._isReconnecting = !1),
        (this._currentConnectionRetry = 0);
    }
    tryToReconnect() {
      this._requestTimeoutHandler.clear(),
        this.fire(p.CONNECTION_CRASHED),
        !this._reconnectTimeout &&
          !this._isReconnecting &&
          (this._mainModel.actions.connectionCrashed(),
          this._socket && this._socket.stopPing(),
          (this._isReconnecting = !0),
          (this._mainModel.isGameReconnect = !0),
          (this._currentConnectionRetry = 0),
          this.createReconnectTimeout());
    }
    onSocketLostConnection() {
      !this._isReconnecting && this.shouldReconnectForGame
        ? this.tryToReconnect()
        : this.close();
    }
    handleEvent(t, s) {
      this._eventQueue.includes(t) || this._eventQueue.push(t),
        this._eventTimer && clearTimeout(this._eventTimer),
        (this._eventTimer = setTimeout(() => this.processEventQueue(s), 50));
    }
    processEventQueue(t) {
      const s = [...this._eventQueue];
      (this._eventQueue = []),
        (this._eventTimer = null),
        s.includes("close") && this.handleSocketClose(t),
        s.includes("error") && this.handleSocketError();
    }
    handleSocketClose(t) {
      const s = `code: ${t.code} reason: ${t.reason} wasClean: ${t.wasClean}`;
      console.log(`Socket closed ${new Date()} ${s}`),
        this.cleanUpSocket(!1, t.wasClean, t.code),
        !(
          this._isReconnecting &&
          this.shouldReconnectForGame &&
          I.MSG_CONNECTION_CLOSED !== t.reason &&
          !t.wasClean &&
          Et.CLOSE_EVENT_CODE_FOR_RECONNECTING === t.code
        ) &&
          (this._mainModel.actions.clearReconnectMessageType(),
          this.resetReconnection(),
          (this.stopTryingToReconnect = !0),
          (this._mainModel.isGameReconnect = !1),
          this.fire(p.SOCKET_CLOSED),
          this.close(),
          this._mainModel.actions.setTerminalMessageType(
            I.MSG_CONNECTION_CLOSED
          ));
    }
    handleSocketError() {
      console.log(`Socket error ${new Date()}`),
        this._currentConnectionRetry >= this._maxConnectionRetries &&
          (this.resetReconnection(), this.handleSocketClose({})),
        this._isReconnecting &&
          this.shouldReconnectForGame &&
          this.createReconnectTimeout();
    }
    createReconnectTimeout() {
      this._currentConnectionRetry += 1;
      const t = this._currentConnectionRetry * nn.RECONNECT_INTERVAL;
      clearTimeout(this._reconnectTimeout),
        (this._reconnectTimeout = setTimeout(() => {
          this.initGameSocket(this._mainModel.options.gameIdentificationNumber);
        }, t));
    }
  };
  u(Et, "REQUEST_RESPONSE_IDENTIFICATOR", "r-r_"),
    u(Et, "CLOSE_EVENT_CODE_FOR_RECONNECTING", 1006);
  let Ss = Et;
  const fe = class fe extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_mainModel");
      u(this, "_isResponsibleGamingInProgress", !1);
      this._mainModel = t;
    }
    [p.RESPONSE_RECEIVED](t) {
      this.handleResponsibleGamingEvents(t);
    }
    [p.EVENT_RECEIVED](t) {
      this.handleResponsibleGamingEvents(t);
    }
    [p.POP_UP_CLOSED]() {
      this._isResponsibleGamingInProgress &&
        ((this._isResponsibleGamingInProgress = !1),
        this.fire(p.RESPONSIBLE_GAMING_ENDED));
    }
    handleResponsibleGamingEvents(t) {
      var l;
      const s =
        ((l = t.payload) == null ? void 0 : l.message) || t.message || t.msg;
      if (fe.RESPONSIBLE_GAMING_MSGS.includes(s)) {
        let d = s;
        const f = {};
        if (d == fe.REALITY_CHECK) {
          const {
              totalWin: M,
              totalBet: R,
              balance: y,
              playTime: D,
            } = t.payload ?? t,
            v = M == -1 || R == -1;
          (f.timePassed = { type: "value", value: D }),
            v
              ? (d = fe.REALITY_CHECK_TIME_PASSED_ONLY)
              : ((f.totalWin = { type: "money", value: M }),
                (f.totalBet = { type: "money", value: R }),
                (f.result = { type: "money", value: y }));
        }
        this._mainModel.actions.setPopUpType(d, f),
          (this._isResponsibleGamingInProgress = !0),
          this.fire(p.RESPONSIBLE_GAMING_STARTED);
      }
    }
  };
  u(fe, "REALITY_CHECK", "doRealityCheck"),
    u(fe, "REALITY_CHECK_TIME_PASSED_ONLY", "doRealityCheckTimePassedOnly"),
    u(fe, "BET_LIMIT", "betLimitReached"),
    u(fe, "LOSS_LIMIT", "lossLimitReached"),
    u(fe, "TIME_LIMIT", "timeLimitReached"),
    u(fe, "SESSION_TIME_LIMIT", "sessionTimeLimitReached"),
    u(fe, "TIME_PROXYMITY_ALERT", "timeProximityAlert"),
    u(fe, "CREDIT_LEFT_ALERT", "creditLeftAlert"),
    u(fe, "RESPONSIBLE_GAMING_MSGS", [
      fe.REALITY_CHECK,
      fe.BET_LIMIT,
      fe.LOSS_LIMIT,
      fe.TIME_LIMIT,
      fe.SESSION_TIME_LIMIT,
      fe.TIME_PROXYMITY_ALERT,
      fe.CREDIT_LEFT_ALERT,
    ]);
  let X = fe;
  class au extends q.EventHandler {
    constructor(t, s) {
      super();
      u(this, "_mainModel");
      u(this, "_socketManager");
      (this._mainModel = t), (this._socketManager = s);
    }
    [p.RESPONSE_RECEIVED](t) {
      t.command == I.COMMAND_LOGIN && t.msg == I.MSG_IP_BLOCKED
        ? this._mainModel.actions.setTerminalMessageType(I.MSG_IP_BLOCKED)
        : t.command == I.COMMAND_SUBSCRIBE &&
          t.msg == I.MSG_GAME_FILTERED &&
          this._mainModel.actions.setPopUpType(t.msg);
    }
    [p.EVENT_RECEIVED](t) {
      t.reason == I.MSG_SESSION_TIMEOUT ||
      t.reason == I.MSG_SESSION_OVERRIDE ||
      (t.reason == I.MSG_CONNECTION_CLOSED && !this._mainModel.isHybrid) ||
      t.reason == I.MSG_MAINTENANCE ||
      t.reason == I.MSG_MAINTENANCE_CONNECTION_CLOSED
        ? (console.log(`Event with reason ${t.reason} received`),
          this._mainModel.actions.setTerminalMessageType(t.reason),
          this._mainModel.isHybrid && this._socketManager.close())
        : t.reason == I.MSG_SHUTDOWN
        ? this._mainModel.actions.setPopUpType(t.reason)
        : t.command == I.COMMAND_SETTINGS_UPDATE &&
          this._mainModel.actions.setTerminalMessageType(t.command);
    }
    [p.GAME_AUTHENTICATION_FAILED]() {
      this._mainModel.actions.setPopUpType(g.GAME_AUTHENTICATION_FAILED);
    }
    [p.FAVORITES_TOGGLE_FAILED]() {
      this._mainModel.actions.setPopUpType(g.FAVORITES_TOGGLE_FAILED);
    }
    [p.GAME_REQUEST_TIMED_OUT]() {
      this.setConnectionClosedWhenPortalIsHidden();
    }
    [p.INVALID_GAME_RESPONSE_RECEIVED]() {
      this.setConnectionClosedWhenPortalIsHidden();
    }
    [p.GAME_INCORRECTLY_CONFIGURED]() {
      this._mainModel.actions.setTerminalMessageType(
        I.INCORRECTLY_CONFIGURED_GAME
      ),
        this._mainModel.isHybrid && this._socketManager.close();
    }
    [p.IFRAME_LOADING_TIMED_OUT]() {
      this._mainModel.isHybrid && !this._socketManager.isFirstGameInitialized
        ? (this._mainModel.actions.setTerminalMessageType(
            I.MSG_CONNECTION_CLOSED
          ),
          this._socketManager.close())
        : this._mainModel.actions.setPopUpType(g.GAME_FAILED_MESSAGE_LABEL);
    }
    setConnectionClosedWhenPortalIsHidden() {
      this._mainModel.isHiddenPortal() &&
        (this._mainModel.actions.setTerminalMessageType(
          I.MSG_CONNECTION_CLOSED
        ),
        this._mainModel.isHybrid && this._socketManager.close());
    }
  }
  class ou extends q.EventHandler {
    constructor(t, s, l) {
      super();
      u(this, "_mainModel");
      u(this, "_gameSelector");
      u(this, "_favoritesManager");
      (this._mainModel = t),
        (this._gameSelector = s),
        (this._favoritesManager = l),
        window.addEventListener("message", ({ data: d }) => {
          (d == null ? void 0 : d.from) === "game-history" &&
            (d == null ? void 0 : d.type) === "requestGamesMetadata" &&
            this.postGamesMetadata();
        });
    }
    isGameItemWithInvalidGroups(t) {
      return t.groups.every((s) => /favorites|recentlyPlayed/.test(s.name));
    }
    postGamesMetadata() {
      var t;
      (t = window.frames[0]) == null ||
        t.postMessage(
          {
            from: "game-platform",
            to: "game-history",
            type: "gamesMetadata",
            data: Object.values(this._mainModel.gamesList).map((s) => ({
              gin: s.gin,
              icon: s.gameIconName,
              jackpot: s.mappedJackpotGameType,
              promoMode: s.promoGameType,
            })),
          },
          "*"
        );
    }
    [p.UPDATE_GAME_LIST]({ gamesInfo: t, groups: s, maxCap: l }) {
      const d = this._mainModel.gamesList,
        { gameIdentificationNumber: f, dontVisualizePortal: M } =
          this._mainModel.options;
      this._mainModel.gamesList = {};
      let R = !1;
      for (const y of t) {
        y.gin ?? (y.gin = y.gameIdentificationNumber);
        const D = d == null ? void 0 : d[y.gin];
        if (
          this._mainModel.isMobileGameUnavailable(y.gin) ||
          this.isGameItemWithInvalidGroups(y)
        )
          if (f == y.gin) {
            R = !0;
            break;
          } else continue;
        else if (M && f != y.gin) continue;
        y.bonusSpins ??
          (y.bonusSpins = (D == null ? void 0 : D.bonusSpins) ?? null),
          (y.gameIdentificationNumber = y.gin),
          (y.gameType = G.getGameType(y.gin)),
          !this._mainModel.options.shouldNotRelyOnJackpotType &&
            (D == null ? void 0 : D.jackpotGameType) === I.NO_JACKPOT &&
            (y.jackpotGameType = I.NO_JACKPOT),
          (y.mappedJackpotGameType = $e.getJackpotType(y.jackpotGameType)),
          (y.gameIconName = G.getGameIconName(
            y.gin,
            this._mainModel.promoModes
          )),
          this._mainModel.promoModes.length &&
            (y.promoGameType = G.getPromoGameType(
              y.gin,
              this._mainModel.promoModes
            )),
          l != null &&
            l.pendingWinAmount &&
            (y.pendingWinAmount = l.pendingWinAmount > 0),
          this._mainModel.thirdPartyConfigs[y.gin] &&
            Object.assign(y, this._mainModel.thirdPartyConfigs[y.gin]),
          (this._mainModel.gamesList[y.gin] = y);
      }
      R
        ? (this._mainModel.gamesList = {})
        : (this._mainModel.actions.setupGroups(s),
          this._gameSelector.updateRecentlyPlayed(),
          this._favoritesManager.updateFavorites(),
          this._mainModel.actions.updateGamesList(this._mainModel.gamesList)),
        this.postGamesMetadata();
    }
    updateGameItemFields(t, s) {
      const l = this._mainModel.gamesList[t];
      l &&
        (s.bonusSpins != null &&
          ((l.bonusSpins = { ...s.bonusSpins }),
          this._mainModel.actions.updateGame(t)),
        [
          "rouletteCycleInterval",
          "rouletteType",
          "pendingWinAmount",
          "jackpotGameType",
        ].forEach((d) => {
          d in s && (l[d] = s[d]);
        }),
        (l.mappedJackpotGameType = $e.getJackpotType(l.jackpotGameType)));
    }
    [p.RESPONSE_RECEIVED](t) {
      t.command == I.COMMAND_LOGIN &&
        (t.complex &&
          ((t.gamesInfo = [].concat(...Object.values(t.complex))),
          this[p.UPDATE_GAME_LIST](t)),
        this._mainModel.actions.updateMinimumSpinTime(t.minimumSpinTime || 0),
        Object.entries(t.complex || {}).forEach(([s, l]) => {
          l instanceof Array
            ? l.forEach((d) =>
                this.updateGameItemFields(d.gameIdentificationNumber, d)
              )
            : this.updateGameItemFields(s, { bonusSpins: t.complex[s] });
        }));
    }
  }
  class ru extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_mainModel");
      u(this, "_favoriteGins");
      this._mainModel = t;
    }
    updateFavorites() {
      Object.keys(this._mainModel.gamesList).forEach((t) =>
        this.setFavoritesGroup(+t)
      );
    }
    get favoritesKey() {
      return `favorites_${this._mainModel.playerName}`;
    }
    get favoriteGins() {
      return this._mainModel.isLocalStorageUnavailable
        ? []
        : (this._favoriteGins ??
            (this._favoriteGins =
              JSON.parse(localStorage.getItem(this.favoritesKey)) || []),
          this._favoriteGins);
    }
    set favoriteGins(t) {
      (this._favoriteGins = t),
        localStorage.setItem(this.favoritesKey, JSON.stringify(t));
    }
    setFavoritesGroup(t) {
      var l;
      const s = this._mainModel.gamesList[t];
      this.favoriteGins.includes(t)
        ? s.groups.push({
            name: "favorites",
            order:
              ((l = s.groups.find((d) => d.name === "all")) == null
                ? void 0
                : l.order) ?? 1,
          })
        : (s.groups = s.groups.filter((d) => d.name !== "favorites"));
    }
    [p.TOGGLE_FAV_GAME](t) {
      this._mainModel.isLocalStorageUnavailable ||
        (this.favoriteGins.includes(t)
          ? (this.favoriteGins = this.favoriteGins.filter((s) => s !== t))
          : (this.favoriteGins = this.favoriteGins.concat(t)),
        this.setFavoritesGroup(t),
        (this._mainModel.gamesList[t] = { ...this._mainModel.gamesList[t] }),
        this._mainModel.actions.updateGamesList(this._mainModel.gamesList));
    }
  }
  class lu extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_mainModel");
      u(this, "_requestFullscreen");
      u(this, "_cancelFullscreen");
      u(this, "_isFullscreen", !1);
      u(this, "_isFullscreenAllowed", !0);
      u(this, "_isMessageListenerAttached", !1);
      this._mainModel = t;
      const s = document;
      s.documentElement.requestFullscreen
        ? (this._requestFullscreen = s.documentElement.requestFullscreen)
        : s.documentElement.mozRequestFullScreen
        ? (this._requestFullscreen = s.documentElement.mozRequestFullScreen)
        : s.documentElement.webkitRequestFullScreen &&
          (this._requestFullscreen = s.documentElement.webkitRequestFullScreen),
        s.cancelFullScreen
          ? (this._cancelFullscreen = s.cancelFullScreen)
          : s.mozCancelFullScreen
          ? (this._cancelFullscreen = s.mozCancelFullScreen)
          : s.webkitCancelFullScreen &&
            (this._cancelFullscreen = s.webkitCancelFullScreen),
        s.addEventListener(
          "fullscreenchange",
          () => {
            this.onFullscreenChanged(s.fullscreen);
          },
          !1
        ),
        s.addEventListener(
          "mozfullscreenchange",
          () => {
            this.onFullscreenChanged(s.mozFullScreen);
          },
          !1
        ),
        s.addEventListener(
          "webkitfullscreenchange",
          () => {
            this.onFullscreenChanged(s.webkitIsFullScreen);
          },
          !1
        ),
        s.addEventListener(
          "msfullscreenchange",
          () => {
            this.onFullscreenChanged(s.msFullscreenElement);
          },
          !1
        );
    }
    get isFullscreen() {
      return this._isFullscreen;
    }
    onFullscreenChanged(t) {
      (this._isFullscreen = t),
        this._mainModel.actions.setFullscreenClientState(t),
        this.fire(p.FULLSCREEN_CHANGED, this._isFullscreen),
        this._isFullscreenAllowed &&
          this.fire(
            p.INFORM_OPERATOR_FOR_FULLSCREEN_CHANGE,
            this._isFullscreen
          );
    }
    [p.REQUEST_FULLSCREEN_WANTED]() {
      var t;
      (t = this._requestFullscreen.call(document.documentElement)) == null ||
        t.catch(() => {
          (this._isFullscreenAllowed = !1),
            this._isMessageListenerAttached ||
              (window.addEventListener("message", (s) => {
                s.data.name == "fullscreenChanged" &&
                  this.onFullscreenChanged(s.data.isFullscreen);
              }),
              (this._isMessageListenerAttached = !0)),
            this.fire(p.REQUEST_FULLSCREEN_FROM_OPERATOR);
        });
    }
    [p.CANCEL_FULLSCREEN_WANTED]() {
      this._isFullscreenAllowed
        ? this._cancelFullscreen.call(document)
        : this.fire(p.REQUEST_CANCEL_FULLSCREEN_FROM_OPERATOR);
    }
  }
  class cu extends q.EventEmitter {
    constructor(t) {
      super();
      u(this, "_mainModel");
      this._mainModel = t;
    }
    getSessionKey(t) {
      if (this._mainModel.defaultSessionKey !== null) {
        const { sessionKey: s } = this._mainModel.defaultSessionKey;
        return (this._mainModel.defaultSessionKey = null), Promise.resolve(s);
      }
      return this.authenticate(t);
    }
    async authenticate(t) {
      try {
        const { headers: s, json: l } = await this.fetch(this.getParams(t)),
          d = s.get(this._mainModel.mgsAuthTokenKeyName);
        return (
          d && (this._mainModel.mgsAuthToken = d),
          isNaN(l.balance) ||
            ((this._mainModel.balance = l.balance),
            this._mainModel.actions.updateBalance(this._mainModel.balance)),
          l.sessionKey
        );
      } catch {
        throw (
          (this.fire(p.GAME_AUTHENTICATION_FAILED, t),
          new Error("Authentication failed"))
        );
      }
    }
    getParams(t) {
      const s = new URLSearchParams(location.search),
        l = this._mainModel.options.login.nsPlayerId
          ? this.getParamsFromOptions()
          : this.getParamsFromUrl();
      return (
        s.has("hasPromo") &&
          Object.assign(l, { hasPromo: s.get("hasPromo") === "true" }),
        { ...l, gameId: t }
      );
    }
    getParamsFromUrl() {
      const t = new URLSearchParams(location.search);
      return {
        playerId: t.get("playerId"),
        portalCode: t.get("portalCode"),
        language: t.get("language"),
        screenName: t.get("screenName"),
        country: t.get("country"),
        client: t.get("client"),
      };
    }
    getParamsFromOptions() {
      const t = new URLSearchParams(location.search),
        s = t.get("client"),
        l = {
          playerId: this._mainModel.options.login.nsPlayerId,
          portalCode: this._mainModel.options.portalCode,
          language: this._mainModel.options.login.language,
          screenName: this._mainModel.options.login.screenName,
          country: this._mainModel.options.login.country,
        };
      return (
        l.country ?? (l.country = t.get("country") || "bg"),
        s ? { ...l, client: s } : l
      );
    }
    async fetch(t) {
      const {
          options: s,
          mgsAuthTokenKeyName: l,
          mgsAuthToken: d,
        } = this._mainModel,
        f = s.origin || location.origin,
        M = s.pathName || location.pathname,
        R = { [l]: d },
        y = await fetch(`${f}${M}`, {
          method: "POST",
          headers: R,
          body: JSON.stringify(t),
        });
      if (!y.ok) throw y;
      return { headers: y.headers, json: await y.json() };
    }
  }
  class uu extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_isErrorSent", !1);
      (this._mainModel = t), this.addNotificationsListener();
    }
    [p.COLLECT_WIN]() {
      if (this._mainModel.roundEnded || this._mainModel.skipRoundEndForJackpot)
        return;
      const {
          language: t,
          balance: s,
          winAmount: l,
          shouldAddWinToBalanceInRoundEndByCollecting: d,
        } = this._mainModel,
        { gameIdentificationNumber: f } = this._mainModel.options;
      this._mainModel.roundEnded = !0;
      const M = d ? l : 0;
      (this._mainModel.shouldAddWinToBalanceInRoundEndByCollecting = !0),
        this.postMessage(g.ROUND_END, {
          gin: { gameIdentificationNumber: f },
          language: t,
          balance: s + M,
          winAmount: l,
        }),
        (this._mainModel.winAmount = 0);
    }
    [p.ENGINE_EVENT_RECEIVED]({ event: t, data: s }) {
      const {
          language: l,
          balance: d,
          winAmount: f,
          shouldAddWinToBalanceInRoundEnd: M,
        } = this._mainModel,
        { gameIdentificationNumber: R } = this._mainModel.options;
      if (t === g.ROUND_START)
        this.postMessage(t, {
          gin: { gameIdentificationNumber: R },
          language: l,
          balance: d,
        });
      else if (
        t === g.ROUND_END &&
        !this._mainModel.roundEnded &&
        !this._mainModel.skipRoundEndForJackpot
      ) {
        this._mainModel.roundEnded = !0;
        const y = M ? f : 0;
        (this._mainModel.shouldAddWinToBalanceInRoundEnd = !0),
          this.postMessage(t, {
            gin: { gameIdentificationNumber: R },
            language: l,
            balance: d + y,
            winAmount: f,
          }),
          (this._mainModel.winAmount = 0);
      } else t !== g.ROUND_END && this.postMessage(t, s);
    }
    [p.BALANCE_UPDATED]() {
      const { balance: t } = this._mainModel;
      this.postMessage("balanceUpdated", { balance: t });
    }
    [p.POP_UP_OPENED]({ popUpType: t }) {
      this.postMessage("popUpOpened", { popUpType: t });
    }
    [p.POP_UP_CLOSED]({ popUpType: t }) {
      this.postMessage("popUpClosed", { popUpType: t });
    }
    [p.INTEGRATED_PROGRESS]({ data: t }) {
      this.postMessage("loadProgress", Math.round(t.progress * 100)),
        (this._isErrorSent = !1);
    }
    [p.GAME_READY]() {
      this.postMessage("loadCompleted");
    }
    [p.INFORM_OPERATOR_FOR_FULLSCREEN_CHANGE](t) {
      this.postMessage("fullscreenChanged", t);
    }
    [p.REQUEST_FULLSCREEN_FROM_OPERATOR]() {
      this.postMessage("requestFullscreen");
    }
    [p.REQUEST_CANCEL_FULLSCREEN_FROM_OPERATOR]() {
      this.postMessage("cancelFullscreen");
    }
    [p.RESPONSE_RECEIVED]({ command: t, msg: s }) {
      if (t == I.COMMAND_LOGIN && s == I.MSG_IP_BLOCKED)
        this.postError(3022, "IP Blocked", !0);
      else if (t == I.COMMAND_SUBSCRIBE && s == I.MSG_GAME_FILTERED)
        this.postError(2500, "Game unavailable", !0);
      else if (t == I.COMMAND_LOGIN && s == I.MSG_SUCCESS) {
        const { options: l, gamesList: d } = this._mainModel,
          f = l.gameIdentificationNumber;
        f !== -1 &&
          d[f] == null &&
          this.postError(2500, "Game unavailable", !0);
      }
    }
    [p.EVENT_RECEIVED]({ reason: t }) {
      t == I.MSG_SESSION_TIMEOUT
        ? this.postError(3023, "Session timeout", !0)
        : t == I.MSG_SESSION_OVERRIDE
        ? this.postError(3024, "Session override", !0)
        : t == I.MSG_CONNECTION_CLOSED && !this._mainModel.isHybrid
        ? this.postError(3200, "Connection closed", !0)
        : (t == I.MSG_MAINTENANCE_CONNECTION_CLOSED ||
            t == I.MSG_MAINTENANCE) &&
          this.postError(
            3201,
            "Connection terminated because of maintenance",
            !0
          );
    }
    [p.GAME_AUTHENTICATION_FAILED]() {
      this.postError(3002, "Game authentication failed");
    }
    [p.REQUEST_TIMED_OUT]() {
      this.postError(2e3, "Request timed out");
    }
    [p.GAME_REQUEST_TIMED_OUT]() {
      this.postError(2001, "Game request timed out");
    }
    [p.INVALID_GAME_RESPONSE_RECEIVED]() {
      this.postError(3e3, "Invalid game response received");
    }
    [p.GAME_INCORRECTLY_CONFIGURED]() {
      this.postError(3100, "Game configured incorrectly");
    }
    [p.IFRAME_LOADING_TIMED_OUT]() {
      this.postError(2002, "IFrame loading timed out");
    }
    [p.SOCKET_CLOSED]() {
      if (this._isErrorSent) {
        this._isErrorSent = !1;
        return;
      }
      this.postError(3200, "Connection closed");
    }
    [p.SOUND_TOGGLED]({ data: t }) {
      this.postMessage("audioToggle", t);
    }
    postMessage(t, s = null) {
      const l = { name: t, sender: "game", ...(s !== null ? { data: s } : {}) };
      window.parent.postMessage(l, "*");
    }
    postError(t, s, l) {
      this.postMessage("errorMessage", { errorCode: t, errorMessage: s }),
        l && (this._isErrorSent = !0);
    }
    addNotificationsListener() {
      window.addEventListener("message", (t) => {
        t.data.sender === "emwindow" && this.handleOperatorNotification(t.data);
      });
    }
    handleOperatorNotification(t) {
      const s = { command: "operatorNotification", eventData: t };
      this.fire(p.OPERATOR_NOTIFICATION_RECEIVED, s);
    }
  }
  class du {
    constructor() {
      u(this, "SOURCE_IDS", {
        redesign: "G-BMFEVRYYFM",
        slot: "G-0KXL9XMQT7",
        nonSlot: "G-2P1K5P0WDX",
      });
      u(this, "_gtag");
      this.init();
    }
    sendEvent(a, t, s) {
      this._gtag("event", t, { ...s, send_to: this.SOURCE_IDS[a] });
    }
    sendPortalEvent(a, t) {
      this.sendEvent("redesign", a, t);
    }
    sendSlotEvent(a, t) {
      this.sendEvent("slot", a, t);
    }
    sendNonSlotEvent(a, t) {
      this.sendEvent("nonSlot", a, t);
    }
    init() {
      (this._gtag = window.gtag || (() => {})),
        Object.entries(this.SOURCE_IDS).forEach(([a, t]) => {
          this._gtag("config", t, {
            cookie_flags: "SameSite=None;Secure",
            cookie_prefix: `egt_${a}`,
            send_page_view: !1,
          });
        }),
        this.sendPortalEvent("page_view", { page_title: "Portal" });
    }
  }
  const Bn = class Bn extends q.EventHandler {
    constructor(t) {
      super();
      u(this, "_mainModel");
      u(this, "_makeGamesListReady");
      u(
        this,
        "_isGamesListReady",
        new Promise((t) => {
          this._makeGamesListReady = t;
        })
      );
      this._mainModel = t;
    }
    async addToLastPlayed(t) {
      const s = this.getLastPlayedStorageKey();
      if (s) {
        this._mainModel.gamesList || (await this._isGamesListReady);
        const l = JSON.parse(localStorage.getItem(s) || "[]"),
          d = [t, ...l.filter((f) => f !== t)].slice(0, Bn.STORE_LIMIT);
        localStorage.setItem(s, JSON.stringify(d)),
          this.updateRecentlyPlayed(),
          this._mainModel.actions.updateGamesList(this._mainModel.gamesList);
      }
    }
    updateRecentlyPlayed() {
      const t = this.getLastPlayed(Bn.STORE_LIMIT);
      Object.values(this._mainModel.gamesList).forEach((s) => {
        const l = s.groups.find((M) => M.name === "recentlyPlayed"),
          d = t.indexOf(s.gameIdentificationNumber) + 1,
          f = d ? { name: "recentlyPlayed", order: d } : null;
        (l || f) && (s.groups = s.groups.concat(f).filter((M) => M && M !== l));
      });
    }
    getLastPlayedStorageKey() {
      const { playerName: t, isLocalStorageUnavailable: s } = this._mainModel;
      return s ? !1 : `lastPlayed_${t}`;
    }
    getLastPlayed(t) {
      const s = this.getLastPlayedStorageKey(),
        { gamesList: l } = this._mainModel;
      if (!s) return [];
      const d = JSON.parse(localStorage.getItem(s) || "[]"),
        f = d.filter((M) => l[M]);
      return (
        d.length !== f.length && localStorage.setItem(s, JSON.stringify(f)),
        f.slice(0, t)
      );
    }
    [p.UPDATE_GAME_LIST]() {
      this._makeGamesListReady();
    }
  };
  u(Bn, "STORE_LIMIT", 10);
  let Ts = Bn;
  const mu = {
    legacy: ["settings", "subscribe"],
    remote: ["subscribe", "settings"],
  };
  class Ht extends q.EventHandler {
    constructor(t, s) {
      super();
      u(this, "_socketManager");
      u(this, "_mainModel");
      u(this, "_initialData", {
        gameNumber: -1,
        settings: null,
        subscribe: null,
      });
      u(this, "_jackpotFieldName", "jackpot");
      u(this, "_sharedDataFields", []);
      u(this, "_gin");
      u(this, "_pendingRequests", {});
      u(this, "onInitialDataReceived", null);
      u(this, "onInitialDataFailed", null);
      u(this, "onEndGameProcedureCompleted", null);
      (this._socketManager = t), (this._mainModel = s);
    }
    requestInitialData(t) {
      (this._gin = t),
        this._mainModel.isGameReconnect || !this.isHybrid
          ? this.next()
          : this.isHybrid && this._socketManager.initGameSocket(t);
    }
    requestBet(t, s, l = {}) {
      this.send(I.COMMAND_BET, t.gameCommand, { bet: t, gameNumber: s, ...l });
    }
    async endGame(t) {
      var s;
      this._sharedDataFields.forEach((l) => {
        this._mainModel[l] = t[l];
      }),
        (await this.unsubscribe())
          ? (s = this.onEndGameProcedureCompleted) == null || s.call(this)
          : this._mainModel.actions.setTerminalMessageType(
              I.MSG_CONNECTION_CLOSED
            );
    }
    isMessageFromInitialData({ command: t }) {
      return t == I.COMMAND_SETTINGS || t == I.COMMAND_SUBSCRIBE;
    }
    async unsubscribe(t) {
      return this.isHybrid
        ? !0
        : (t && (this._gin ?? (this._gin = t)),
          (await this.send(I.COMMAND_UNSUBSCRIBE)).msg === "success");
    }
    dispose() {
      (this.onInitialDataReceived = null),
        (this.onInitialDataFailed = null),
        (this.onEndGameProcedureCompleted = null),
        super.dispose();
    }
    async handleBonusOperation(t, s = !1, l = !0) {
      const f = `/api/v1/bonus-system/bonuses/${s ? "decline" : "claim"}`,
        M = {
          bonusIds: t,
          playNow: s ? void 0 : l,
          gin: !s && l ? this._gin : void 0,
        };
      return (await this.fetch(f, { data: M })).ok;
    }
    async fetch(t, { method: s = "POST", data: l }) {
      const d = {
          Authorization: `Bearer ${this._mainModel.login.playerIdToken}`,
          "Content-Type": "application/json",
        },
        f = `https://${this._mainModel.apiRoot}${t}`;
      return fetch(f, { method: s, headers: d, body: JSON.stringify(l) });
    }
    sendRequest(t) {
      return new Promise((s) => {
        const l = this._socketManager.send(t);
        this._pendingRequests[l] = (d) => {
          s(d), delete this._pendingRequests[l];
        };
      });
    }
    async send(t, s = "", l = {}) {
      const { gameType: d } = this._mainModel.gamesList[this._gin] ?? {},
        f = ["jServer", d, t, s].filter(Boolean).join(".");
      return d
        ? this.sendRequest({
            command: t,
            gameIdentificationNumber: this._gin,
            qName: f,
            ...l,
          })
        : (console.warn(
            `Trying to send ${f} for ${this._gin} which is not available`
          ),
          {});
    }
    get flow() {
      return mu[this._mainModel.hasRemoteJackpots ? "remote" : "legacy"];
    }
    get isHybrid() {
      return this._mainModel.isHybrid;
    }
    requestStep(t) {
      this.send(t, "", { gameNumber: -1 });
    }
    next(t) {
      var d;
      const s = this.flow.indexOf(t),
        l = this.flow[s + 1];
      l
        ? this.requestStep(l)
        : (d = this.onInitialDataReceived) == null ||
          d.call(this, this._initialData);
    }
    saveSubscribeExtraData({ gameNumber: t }) {
      this._initialData.gameNumber = t;
    }
    handleSettingsResponse(t) {
      (this._initialData.settings = t.complex), this.next("settings");
    }
    handleSubscribeResponse(t) {
      (this._initialData.subscribe = t.complex),
        this.saveSubscribeExtraData(t),
        this.next("subscribe");
    }
    handleInitialDataFailed(t) {
      var s;
      console.warn("Failed getting initial data", t),
        (s = this.onInitialDataFailed) == null || s.call(this);
    }
    [p.RESPONSE_RECEIVED](t) {
      var s, l;
      if (
        (t.command == I.COMMAND_LOGIN &&
          t.msg == I.MSG_SUCCESS &&
          this.isHybrid &&
          this.next(),
        (l = (s = this._pendingRequests)[t.messageId]) == null || l.call(s, t),
        t.gameIdentificationNumber == this._gin &&
          this.isMessageFromInitialData(t))
      ) {
        if (t.msg != I.MSG_SUCCESS) {
          this.handleInitialDataFailed(t);
          return;
        }
        t.command == I.COMMAND_SETTINGS
          ? this.handleSettingsResponse(t)
          : this.handleSubscribeResponse(t);
      }
    }
    [p.GAME_AUTHENTICATION_FAILED](t) {
      t == this._gin && this.handleInitialDataFailed(t);
    }
  }
  class hu extends Ht {
    constructor() {
      super(...arguments);
      u(this, "_sharedDataFields", [
        "sharedBetIndex",
        "sharedDenominationIndex",
        "sharedDynamicPaytableIndex",
      ]);
      u(this, "_initialData", {
        gameNumber: -1,
        settings: null,
        subscribe: null,
        balance: null,
        eventTimestamp: 0,
      });
      u(this, "onLoginDataReceived", null);
    }
    requestBet(t, s) {
      const l = t.gameNumber !== void 0,
        { bet: d, paytableId: f } = t;
      l
        ? this.send(I.COMMAND_BET, "jackpot", {
            bet: { ...t },
            gameNumber: t.gameNumber,
            paytableId: f,
          })
        : this.send(I.COMMAND_BET, "", {
            bet: d,
            gameNumber: s,
            paytableId: f,
          });
    }
    dispose() {
      (this.onLoginDataReceived = null), super.dispose();
    }
    saveSubscribeExtraData({ gameNumber: t, eventTimestamp: s }) {
      (this._initialData.subscribe.gameNumber = t),
        (this._initialData.subscribe.eventTimestamp = s);
    }
    handleLoginResponse(t) {
      (this._initialData.balance = t.balance || null),
        this.onLoginDataReceived(this._initialData.balance);
    }
    [p.RESPONSE_RECEIVED](t) {
      t.command == I.COMMAND_LOGIN
        ? t.msg == I.MSG_SUCCESS &&
          (this.handleLoginResponse(t), this.isHybrid && this.next())
        : super[p.RESPONSE_RECEIVED](t);
    }
  }
  class Mo extends Ht {
    constructor() {
      super(...arguments);
      u(this, "onResponseReceived", null);
      u(this, "onEventReceived", null);
      u(this, "_initialData", {
        gameNumber: -1,
        settings: null,
        subscribe: null,
        eventTimestamp: 0,
      });
    }
    saveSubscribeExtraData({ gameNumber: t, eventTimestamp: s }) {
      (this._initialData.gameNumber = t),
        (this._initialData.eventTimestamp = s);
    }
    [p.RESPONSE_RECEIVED](t) {
      var s;
      super[p.RESPONSE_RECEIVED](t),
        (s = this.onResponseReceived) == null || s.call(this, t);
    }
    [p.EVENT_RECEIVED](t) {
      var s;
      (s = this.onEventReceived) == null || s.call(this, t);
    }
  }
  class fu extends Mo {
    bet(a, t, s = {}) {
      this.send("bet", a, { gameNumber: t, ...s });
    }
    requestTickets({ ticketIndexes: a }, t) {
      this.bet("ticket", t, {
        ticket: { gameCommand: "ticket", ticketIndexes: a },
      });
    }
    requestBet({ activeTicketsIndexes: a, bet: t, denominations: s }, l) {
      this.bet("bet", l, {
        bet: {
          gameCommand: "bet",
          activeTicketsIndexes: a,
          bet: t,
          denomination: s,
        },
      });
    }
    requestGamble({ color: a }, t) {
      this.bet("gamble", t, { bet: { gameCommand: "gamble", color: a } });
    }
    requestCollect(a) {
      this.bet("collect", a, { bet: { gameCommand: "collect" } });
    }
    requestExtraBall(a, t) {
      this.bet("extra", t, {
        extraBet: { gameCommand: "extra", index: a.extraBallIndex, bet: a.bet },
      });
    }
    requestRefuse(a) {
      this.bet("refuse", a, { refuse: { gameCommand: "refuse" } });
    }
    requestWildBall(a, t) {
      this.bet("wild", t, {
        wild: { gameCommand: "wild", wildNumber: a.number },
      });
    }
    requestJackpotCardsBet({ position: a }, t) {
      this.send("bet", "jackpot", {
        bet: { gameCommand: "jackpot", position: a },
        ...(this.isHybrid ? {} : { gameNumber: t }),
      });
    }
    requestBonusBet({ index: a }, t) {
      this.bet("bonus", t, { bet: { gameCommand: "bonus", index: a } });
    }
    requestBetSetResult(a) {
      this.send("bet", "betSetResult", {
        customResult: {
          gameCommand: "betSetResult",
          drawnNumbers: a.drawnNumbers,
          isNextExtraBallFree: a.isNextExtraBallFree,
        },
      });
    }
    requestExtraBallSetResult(a) {
      this.send("bet", "extraBallSetResult", {
        customResult: {
          gameCommand: "extraBallSetResult",
          extraNumber: a.extraNumber,
          isWild: a.isWild,
          isNextExtraBallFree: a.isNextExtraBallFree,
        },
      });
    }
    requestBonusGameSetResult({ multiplier: a }) {
      this.send("bet", "setBonusChoice", {
        customResult: { gameCommand: "setBonusChoice", multiplier: a },
      });
    }
  }
  class _u extends Ht {
    constructor() {
      super(...arguments);
      u(this, "_jackpotFieldName", "mlmJackpot");
      u(this, "_initialData", {
        settings: null,
        subscribe: null,
        gameNumber: null,
      });
    }
    requestBet({ bet: t }, s) {
      t.gameCommand == "jackpot"
        ? this.send(I.COMMAND_BET, t.gameCommand, { bet: t, gameNumber: s })
        : this.send(I.COMMAND_BET, "", { bet: t, gameNumber: s });
    }
    requestHistory(t) {
      this.send("history", "", { gameNumber: t });
    }
    requestStatistics(t) {
      this.send("statistics", "", { gameNumber: t });
    }
  }
  class gu extends Ht {
    constructor() {
      super(...arguments);
      u(this, "_jackpotFieldName", "mlmJackpot");
      u(this, "_initialData", {
        settings: null,
        subscribe: null,
        gameNumber: null,
      });
    }
    requestBet(t, s) {
      var l;
      ((l = t.bet) == null ? void 0 : l.gameCommand) === "jackpot"
        ? this.sendBetRequest(t, t.bet.jackpotGameNumber)
        : this.sendBetRequest(t, s);
    }
    requestAvatar({ avatarId: t }) {
      this.send("avatar", "", { avatar: t });
    }
    requestHistory({ gameNumber: t }) {
      this.send("history", "", { gameNumber: t || -1 });
    }
    requestStatistics(t, s) {
      this.send("statistics", "", { statistic: s, gameNumber: t });
    }
    sendBetRequest({ gameCommand: t, bet: s, gameBetId: l }, d) {
      t === "cancel"
        ? this.send(I.COMMAND_BET, t, { gameNumber: d, gameBetId: l })
        : this.send(I.COMMAND_BET, s.gameCommand, { gameNumber: d, bet: s });
    }
  }
  class pu extends Ht {
    constructor() {
      super(...arguments);
      u(this, "_jackpotFieldName", "mlmJackpot");
      u(this, "_initialData", {
        settings: null,
        subscribe: null,
        gameNumber: null,
      });
    }
    requestBet({ bet: t }, s) {
      t.gameCommand == "jackpot"
        ? this.send(I.COMMAND_BET, t.gameCommand, {
            bet: t,
            gameNumber: t.jackpotGameNumber,
          })
        : this.send(I.COMMAND_BET, "", { bet: t, gameNumber: s });
    }
    requestHistory(t) {
      this.send("history", "", { gameNumber: t });
    }
    requestStatistics(t) {
      this.send("statistics", "", { gameNumber: t });
    }
  }
  const Mt = class Mt extends Ht {
    constructor() {
      super(...arguments);
      u(this, "onResponseReceived", null);
      u(this, "onEventReceived", null);
      u(this, "_initialData", {
        gameNumber: -1,
        settings: null,
        subscribe: null,
        eventTimestamp: 0,
      });
    }
    requestInitialData(t) {
      (this._gin = t),
        !this._mainModel.isGameReconnect &&
          (this.isHybrid
            ? this._socketManager.initGameSocket(this._gin)
            : this.requestLegacyInitialData());
    }
    isMessageFromInitialData({ command: t }) {
      return this.isHybrid
        ? t == I.COMMAND_LOGIN
        : [
            I.COMMAND_INIT_REMOTE_GAME,
            I.COMMAND_SUBSCRIBE_REMOTE_GAME,
          ].includes(t);
    }
    requestBet(t, s, l = {}) {
      if (
        (s ?? (s = this._initialData.gameNumber),
        t.gameCommand.toUpperCase() === g.GAME_COMMAND_JACKPOT)
      ) {
        this.send(g.SEND_COMMAND_PLAY_JACKPOT, { gameNumber: s, payload: t });
        return;
      }
      this.send(g.SEND_COMMAND_FORWARD, {
        payload: { ...t, gameNumber: s, ...l },
      });
    }
    send(t, s = {}) {
      return this.sendRequest({
        command: t,
        sessionKey: this._mainModel.login.sessionKey,
        gameIdentificationNumber: this._gin,
        gin: this._gin,
        ...s,
      });
    }
    async unsubscribe() {
      return this.isHybrid
        ? !0
        : (await this.send(I.COMMAND_UNSUBSCRIBE_REMOTE_GAME)).status ===
            "success";
    }
    [p.RESPONSE_RECEIVED](t) {
      var d, f, M, R, y;
      let s = t.command == I.COMMAND_LOGIN;
      if (
        (this.isHybrid ||
          s ||
          (s = t.command == I.COMMAND_SUBSCRIBE_REMOTE_GAME),
        (f = (d = this._pendingRequests)[t.messageId]) == null || f.call(d, t),
        s)
      )
        if (t.msg === I.MSG_SUCCESS) {
          const D = this.getRemappedInitialData(t),
            { gameState: v, jackpotState: k } = D.states;
          this._initialData.gameNumber === -1 &&
            (this._initialData.gameNumber = v.gameNumber ?? k.gameNumber ?? -1),
            (M = this.onInitialDataReceived) == null || M.call(this, D);
        } else (R = this.onInitialDataFailed) == null || R.call(this);
      const l = this.getRemappedForwardResponse(t);
      (y = this.onResponseReceived) == null || y.call(this, l);
    }
    [p.EVENT_RECEIVED](t) {
      var l;
      const s = t.command === g.SEND_COMMAND_FORWARD ? t.payload : t;
      s.command === "event" &&
        (s.gameIdentificationNumber ??
          (s.gameIdentificationNumber = this._gin)),
        (l = this.onEventReceived) == null || l.call(this, s);
    }
    requestLegacyInitialData() {
      const { initialRemoteGameData: t } = this._mainModel;
      if (t != null && t.states && t != null && t.settings) {
        const s = this.getRemappedInitialData(t);
        (this._initialData.settings = s.settings),
          (this._initialData.subscribe = s.subscribe),
          (this._initialData.gameNumber = s.subscribe.currentState.gameNumber),
          this.onInitialDataReceived(s),
          this._mainModel.cleanInitialRemoteGameData();
      } else
        (this._mainModel.options.gameIdentificationNumber = this._gin),
          this.send(
            this._mainModel.isGameReconnect
              ? I.COMMAND_INIT_REMOTE_GAME
              : I.COMMAND_SUBSCRIBE_REMOTE_GAME,
            { platformType: this._mainModel.platformType }
          );
    }
    getRemappedInitialData(t) {
      var y;
      const { states: s, settings: l } = t;
      [s.gameState, (y = s.gameState) == null ? void 0 : y.firstSpin].forEach(
        (D) => {
          D && (D.lines ?? (D.lines = []), D.scatters ?? (D.scatters = []));
        }
      );
      let d;
      if (s.jackpotState.jackpotGameState) {
        d = {};
        let D = s.jackpotState.jackpotGameState;
        this._mainModel.hasRemoteJackpots && (D = D.jackpotCards);
        for (const v in D) d[v] = this.getRemappedJackpotCard(D[v]);
      }
      let { jackpotState: f } = s.jackpotState,
        { jackpotSettings: M } = l;
      this._mainModel.hasRemoteJackpots &&
        ((f = (f == null ? void 0 : f.jackpotCards) ?? {}),
        (M = (M == null ? void 0 : M.jackpotCards) ?? {}),
        (M.contribution = +M.contribution / 100),
        (M.jackpot = l == null ? void 0 : l.jackpotSettings.jackpot),
        s.jackpotState.jackpotId === "goldenCoinsLink" && (f = s.jackpotState));
      const R =
        s.jackpotState.jackpotGameState &&
        Mt.IDLE_GAME_STATES.includes(s.gameState.state);
      return {
        ...t,
        settings: { ...l.gameSettings, ...M },
        subscribe: {
          currentState: {
            ...s.gameState,
            jackpotGameState: d,
            state: R ? "jackpot" : s.gameState.state,
          },
          jackpotState: f,
          bonuses: s.bonuses,
        },
      };
    }
    getRemappedForwardResponse(t) {
      var l;
      const s = t.command === g.SEND_COMMAND_FORWARD ? t.payload : t;
      return (
        t.command === g.SEND_COMMAND_FORWARD &&
          (s.command || (s.command = "bet"),
          s.complex.jackpot &&
            Mt.IDLE_GAME_STATES.includes(s.state) &&
            (s.state = "jackpot"),
          s.complex.gameCommand === g.GAME_COMMAND_FREESPIN &&
            (s.complex.gameCommand = "bet"),
          s.state === Mt.STATE_ERROR && (s.state = Mt.STATE_INVALID)),
        t.command === g.SEND_COMMAND_PLAY_JACKPOT &&
          ((s.command = "bet"),
          (l = s.complex).gameCommand ?? (l.gameCommand = "jackpot"),
          (s.complex.card = this.getRemappedJackpotCard(s.complex.card))),
        s
      );
    }
    getRemappedJackpotCard(t) {
      return this._mainModel.hasRemoteJackpots ? t * 13 + 11 : t;
    }
  };
  u(Mt, "IDLE_GAME_STATES", [g.GAME_COMMAND_FINISHED, g.GAME_COMMAND_IDLE]),
    u(Mt, "STATE_ERROR", "ERROR"),
    u(Mt, "STATE_INVALID", "INVALID");
  let Is = Mt;
  class Eu extends Ht {
    requestInitialData(a) {
      (this._gin = a),
        this.isHybrid
          ? this._socketManager.initGameSocket(this._gin)
          : this.requestLegacyInitialData();
    }
    handleSendToServer(a) {
      this.send("forward", { payload: a });
    }
    handleJackpotCardRequest(a) {
      this.send("play_jackpot", {
        gameNumber: a.gameNumber,
        payload: { pos: a.pos },
      });
    }
    send(a, t = {}) {
      return this.sendRequest({
        command: a,
        sessionKey: this._mainModel.login.sessionKey,
        gameIdentificationNumber: this._gin,
        gin: this._gin,
        ...t,
      });
    }
    isMessageFromInitialData({ command: a }) {
      return this.isHybrid
        ? a == I.COMMAND_LOGIN
        : [
            I.COMMAND_INIT_REMOTE_GAME,
            I.COMMAND_SUBSCRIBE_REMOTE_GAME,
          ].includes(a);
    }
    async unsubscribe() {
      return this.isHybrid
        ? !0
        : (await this.send(I.COMMAND_UNSUBSCRIBE_REMOTE_GAME)).status ===
            "success";
    }
    [p.RESPONSE_RECEIVED](a) {
      var s, l, d, f;
      let t = a.command == I.COMMAND_LOGIN;
      this.isHybrid || t || (t = a.command == I.COMMAND_SUBSCRIBE_REMOTE_GAME),
        (l = (s = this._pendingRequests)[a.messageId]) == null || l.call(s, a),
        t &&
          (a.msg === I.MSG_SUCCESS
            ? (d = this.onInitialDataReceived) == null || d.call(this, a)
            : (f = this.onInitialDataFailed) == null || f.call(this));
    }
    requestLegacyInitialData() {
      const { initialRemoteGameData: a } = this._mainModel;
      a != null && a.states && a != null && a.settings
        ? (this.onInitialDataReceived(a),
          this._mainModel.cleanInitialRemoteGameData())
        : ((this._mainModel.options.gameIdentificationNumber = this._gin),
          this.send(I.COMMAND_SUBSCRIBE_REMOTE_GAME, {
            platformType: this._mainModel.platformType,
          }));
    }
  }
  const Mu = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        AutomaticRouletteCommunicationProxy: hu,
        BingoCommunicationProxy: fu,
        BurningKenoCommunicationProxy: _u,
        HotRacingCommunicationProxy: gu,
        LotteryCommunicationProxy: pu,
        RemoteSlotCommunicationProxy: Is,
        SlotCommunicationProxy: Mo,
        ThirdPartyGameCommunicationProxy: Eu,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
  class Su {
    constructor(a) {
      u(this, "_messageMapper");
      this._messageMapper = a;
    }
    sendMessage(a) {
      window.parent.postMessage(this._messageMapper.mapMessage(a), "*");
    }
  }
  class Tu {
    mapMessage(a) {
      return a;
    }
  }
  class Iu {
    mapMessage(a) {
      switch (a.command) {
        case "com.egt-bg.launchGame":
          return {
            event: "APPLICATION_READY",
            applicationType: "game",
            gin: a.gin,
          };
        case "com.egt-bg.launchLobby":
          return { event: "APPLICATION_UNLOAD", applicationType: "game" };
        default:
          return a;
      }
    }
  }
  var So =
      typeof global == "object" && global && global.Object === Object && global,
    yu = typeof self == "object" && self && self.Object === Object && self,
    ht = So || yu || Function("return this")(),
    Lt = ht.Symbol,
    To = Object.prototype,
    Cu = To.hasOwnProperty,
    Ru = To.toString,
    Dn = Lt ? Lt.toStringTag : void 0;
  function Nu(r) {
    var a = Cu.call(r, Dn),
      t = r[Dn];
    try {
      r[Dn] = void 0;
      var s = !0;
    } catch {}
    var l = Ru.call(r);
    return s && (a ? (r[Dn] = t) : delete r[Dn]), l;
  }
  var Au = Object.prototype,
    Ou = Au.toString;
  function bu(r) {
    return Ou.call(r);
  }
  var Du = "[object Null]",
    Lu = "[object Undefined]",
    Io = Lt ? Lt.toStringTag : void 0;
  function an(r) {
    return r == null
      ? r === void 0
        ? Lu
        : Du
      : Io && Io in Object(r)
      ? Nu(r)
      : bu(r);
  }
  function on(r) {
    return r != null && typeof r == "object";
  }
  var vu = "[object Symbol]";
  function ys(r) {
    return typeof r == "symbol" || (on(r) && an(r) == vu);
  }
  function Gu(r, a) {
    for (var t = -1, s = r == null ? 0 : r.length, l = Array(s); ++t < s; )
      l[t] = a(r[t], t, r);
    return l;
  }
  var ft = Array.isArray,
    yo = Lt ? Lt.prototype : void 0,
    Co = yo ? yo.toString : void 0;
  function Ro(r) {
    if (typeof r == "string") return r;
    if (ft(r)) return Gu(r, Ro) + "";
    if (ys(r)) return Co ? Co.call(r) : "";
    var a = r + "";
    return a == "0" && 1 / r == -1 / 0 ? "-0" : a;
  }
  function Ln(r) {
    var a = typeof r;
    return r != null && (a == "object" || a == "function");
  }
  function Pu(r) {
    return r;
  }
  var wu = "[object AsyncFunction]",
    xu = "[object Function]",
    Bu = "[object GeneratorFunction]",
    Uu = "[object Proxy]";
  function No(r) {
    if (!Ln(r)) return !1;
    var a = an(r);
    return a == xu || a == Bu || a == wu || a == Uu;
  }
  var Cs = ht["__core-js_shared__"],
    Ao = (function () {
      var r = /[^.]+$/.exec((Cs && Cs.keys && Cs.keys.IE_PROTO) || "");
      return r ? "Symbol(src)_1." + r : "";
    })();
  function Fu(r) {
    return !!Ao && Ao in r;
  }
  var ku = Function.prototype,
    Wu = ku.toString;
  function Vt(r) {
    if (r != null) {
      try {
        return Wu.call(r);
      } catch {}
      try {
        return r + "";
      } catch {}
    }
    return "";
  }
  var Hu = /[\\^$.*+?()[\]{}|]/g,
    Vu = /^\[object .+?Constructor\]$/,
    Ju = Function.prototype,
    $u = Object.prototype,
    Ku = Ju.toString,
    qu = $u.hasOwnProperty,
    ju = RegExp(
      "^" +
        Ku.call(qu)
          .replace(Hu, "\\$&")
          .replace(
            /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
            "$1.*?"
          ) +
        "$"
    );
  function Qu(r) {
    if (!Ln(r) || Fu(r)) return !1;
    var a = No(r) ? ju : Vu;
    return a.test(Vt(r));
  }
  function zu(r, a) {
    return r == null ? void 0 : r[a];
  }
  function Jt(r, a) {
    var t = zu(r, a);
    return Qu(t) ? t : void 0;
  }
  var Rs = Jt(ht, "WeakMap"),
    Oo = (function () {
      try {
        var r = Jt(Object, "defineProperty");
        return r({}, "", {}), r;
      } catch {}
    })();
  function Yu(r, a, t, s) {
    r.length;
    for (var l = t + 1; l--; ) if (a(r[l], l, r)) return l;
    return -1;
  }
  var Xu = 9007199254740991,
    Zu = /^(?:0|[1-9]\d*)$/;
  function Ns(r, a) {
    var t = typeof r;
    return (
      (a = a ?? Xu),
      !!a &&
        (t == "number" || (t != "symbol" && Zu.test(r))) &&
        r > -1 &&
        r % 1 == 0 &&
        r < a
    );
  }
  function ed(r, a, t) {
    a == "__proto__" && Oo
      ? Oo(r, a, { configurable: !0, enumerable: !0, value: t, writable: !0 })
      : (r[a] = t);
  }
  function As(r, a) {
    return r === a || (r !== r && a !== a);
  }
  var td = Object.prototype,
    nd = td.hasOwnProperty;
  function id(r, a, t) {
    var s = r[a];
    (!(nd.call(r, a) && As(s, t)) || (t === void 0 && !(a in r))) &&
      ed(r, a, t);
  }
  var sd = 9007199254740991;
  function Os(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= sd;
  }
  function ad(r) {
    return r != null && Os(r.length) && !No(r);
  }
  var od = Object.prototype;
  function rd(r) {
    var a = r && r.constructor,
      t = (typeof a == "function" && a.prototype) || od;
    return r === t;
  }
  function ld(r, a) {
    for (var t = -1, s = Array(r); ++t < r; ) s[t] = a(t);
    return s;
  }
  var cd = "[object Arguments]";
  function bo(r) {
    return on(r) && an(r) == cd;
  }
  var Do = Object.prototype,
    ud = Do.hasOwnProperty,
    dd = Do.propertyIsEnumerable,
    Lo = bo(
      (function () {
        return arguments;
      })()
    )
      ? bo
      : function (r) {
          return on(r) && ud.call(r, "callee") && !dd.call(r, "callee");
        };
  function md() {
    return !1;
  }
  var vo = typeof me == "object" && me && !me.nodeType && me,
    Go =
      vo && typeof module == "object" && module && !module.nodeType && module,
    hd = Go && Go.exports === vo,
    Po = hd ? ht.Buffer : void 0,
    fd = Po ? Po.isBuffer : void 0,
    bs = fd || md,
    _d = "[object Arguments]",
    gd = "[object Array]",
    pd = "[object Boolean]",
    Ed = "[object Date]",
    Md = "[object Error]",
    Sd = "[object Function]",
    Td = "[object Map]",
    Id = "[object Number]",
    yd = "[object Object]",
    Cd = "[object RegExp]",
    Rd = "[object Set]",
    Nd = "[object String]",
    Ad = "[object WeakMap]",
    Od = "[object ArrayBuffer]",
    bd = "[object DataView]",
    Dd = "[object Float32Array]",
    Ld = "[object Float64Array]",
    vd = "[object Int8Array]",
    Gd = "[object Int16Array]",
    Pd = "[object Int32Array]",
    wd = "[object Uint8Array]",
    xd = "[object Uint8ClampedArray]",
    Bd = "[object Uint16Array]",
    Ud = "[object Uint32Array]",
    re = {};
  (re[Dd] =
    re[Ld] =
    re[vd] =
    re[Gd] =
    re[Pd] =
    re[wd] =
    re[xd] =
    re[Bd] =
    re[Ud] =
      !0),
    (re[_d] =
      re[gd] =
      re[Od] =
      re[pd] =
      re[bd] =
      re[Ed] =
      re[Md] =
      re[Sd] =
      re[Td] =
      re[Id] =
      re[yd] =
      re[Cd] =
      re[Rd] =
      re[Nd] =
      re[Ad] =
        !1);
  function Fd(r) {
    return on(r) && Os(r.length) && !!re[an(r)];
  }
  function kd(r) {
    return function (a) {
      return r(a);
    };
  }
  var wo = typeof me == "object" && me && !me.nodeType && me,
    vn =
      wo && typeof module == "object" && module && !module.nodeType && module,
    Wd = vn && vn.exports === wo,
    Ds = Wd && So.process,
    xo = (function () {
      try {
        var r = vn && vn.require && vn.require("util").types;
        return r || (Ds && Ds.binding && Ds.binding("util"));
      } catch {}
    })(),
    Bo = xo && xo.isTypedArray,
    Uo = Bo ? kd(Bo) : Fd,
    Hd = Object.prototype,
    Vd = Hd.hasOwnProperty;
  function Jd(r, a) {
    var t = ft(r),
      s = !t && Lo(r),
      l = !t && !s && bs(r),
      d = !t && !s && !l && Uo(r),
      f = t || s || l || d,
      M = f ? ld(r.length, String) : [],
      R = M.length;
    for (var y in r)
      Vd.call(r, y) &&
        !(
          f &&
          (y == "length" ||
            (l && (y == "offset" || y == "parent")) ||
            (d && (y == "buffer" || y == "byteLength" || y == "byteOffset")) ||
            Ns(y, R))
        ) &&
        M.push(y);
    return M;
  }
  function $d(r, a) {
    return function (t) {
      return r(a(t));
    };
  }
  var Kd = $d(Object.keys, Object),
    qd = Object.prototype,
    jd = qd.hasOwnProperty;
  function Qd(r) {
    if (!rd(r)) return Kd(r);
    var a = [];
    for (var t in Object(r)) jd.call(r, t) && t != "constructor" && a.push(t);
    return a;
  }
  function Fo(r) {
    return ad(r) ? Jd(r) : Qd(r);
  }
  var zd = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    Yd = /^\w*$/;
  function Ls(r, a) {
    if (ft(r)) return !1;
    var t = typeof r;
    return t == "number" ||
      t == "symbol" ||
      t == "boolean" ||
      r == null ||
      ys(r)
      ? !0
      : Yd.test(r) || !zd.test(r) || (a != null && r in Object(a));
  }
  var Gn = Jt(Object, "create");
  function Xd() {
    (this.__data__ = Gn ? Gn(null) : {}), (this.size = 0);
  }
  function Zd(r) {
    var a = this.has(r) && delete this.__data__[r];
    return (this.size -= a ? 1 : 0), a;
  }
  var em = "__lodash_hash_undefined__",
    tm = Object.prototype,
    nm = tm.hasOwnProperty;
  function im(r) {
    var a = this.__data__;
    if (Gn) {
      var t = a[r];
      return t === em ? void 0 : t;
    }
    return nm.call(a, r) ? a[r] : void 0;
  }
  var sm = Object.prototype,
    am = sm.hasOwnProperty;
  function om(r) {
    var a = this.__data__;
    return Gn ? a[r] !== void 0 : am.call(a, r);
  }
  var rm = "__lodash_hash_undefined__";
  function lm(r, a) {
    var t = this.__data__;
    return (
      (this.size += this.has(r) ? 0 : 1),
      (t[r] = Gn && a === void 0 ? rm : a),
      this
    );
  }
  function $t(r) {
    var a = -1,
      t = r == null ? 0 : r.length;
    for (this.clear(); ++a < t; ) {
      var s = r[a];
      this.set(s[0], s[1]);
    }
  }
  ($t.prototype.clear = Xd),
    ($t.prototype.delete = Zd),
    ($t.prototype.get = im),
    ($t.prototype.has = om),
    ($t.prototype.set = lm);
  function cm() {
    (this.__data__ = []), (this.size = 0);
  }
  function di(r, a) {
    for (var t = r.length; t--; ) if (As(r[t][0], a)) return t;
    return -1;
  }
  var um = Array.prototype,
    dm = um.splice;
  function mm(r) {
    var a = this.__data__,
      t = di(a, r);
    if (t < 0) return !1;
    var s = a.length - 1;
    return t == s ? a.pop() : dm.call(a, t, 1), --this.size, !0;
  }
  function hm(r) {
    var a = this.__data__,
      t = di(a, r);
    return t < 0 ? void 0 : a[t][1];
  }
  function fm(r) {
    return di(this.__data__, r) > -1;
  }
  function _m(r, a) {
    var t = this.__data__,
      s = di(t, r);
    return s < 0 ? (++this.size, t.push([r, a])) : (t[s][1] = a), this;
  }
  function _t(r) {
    var a = -1,
      t = r == null ? 0 : r.length;
    for (this.clear(); ++a < t; ) {
      var s = r[a];
      this.set(s[0], s[1]);
    }
  }
  (_t.prototype.clear = cm),
    (_t.prototype.delete = mm),
    (_t.prototype.get = hm),
    (_t.prototype.has = fm),
    (_t.prototype.set = _m);
  var Pn = Jt(ht, "Map");
  function gm() {
    (this.size = 0),
      (this.__data__ = {
        hash: new $t(),
        map: new (Pn || _t)(),
        string: new $t(),
      });
  }
  function pm(r) {
    var a = typeof r;
    return a == "string" || a == "number" || a == "symbol" || a == "boolean"
      ? r !== "__proto__"
      : r === null;
  }
  function mi(r, a) {
    var t = r.__data__;
    return pm(a) ? t[typeof a == "string" ? "string" : "hash"] : t.map;
  }
  function Em(r) {
    var a = mi(this, r).delete(r);
    return (this.size -= a ? 1 : 0), a;
  }
  function Mm(r) {
    return mi(this, r).get(r);
  }
  function Sm(r) {
    return mi(this, r).has(r);
  }
  function Tm(r, a) {
    var t = mi(this, r),
      s = t.size;
    return t.set(r, a), (this.size += t.size == s ? 0 : 1), this;
  }
  function gt(r) {
    var a = -1,
      t = r == null ? 0 : r.length;
    for (this.clear(); ++a < t; ) {
      var s = r[a];
      this.set(s[0], s[1]);
    }
  }
  (gt.prototype.clear = gm),
    (gt.prototype.delete = Em),
    (gt.prototype.get = Mm),
    (gt.prototype.has = Sm),
    (gt.prototype.set = Tm);
  var Im = "Expected a function";
  function vs(r, a) {
    if (typeof r != "function" || (a != null && typeof a != "function"))
      throw new TypeError(Im);
    var t = function () {
      var s = arguments,
        l = a ? a.apply(this, s) : s[0],
        d = t.cache;
      if (d.has(l)) return d.get(l);
      var f = r.apply(this, s);
      return (t.cache = d.set(l, f) || d), f;
    };
    return (t.cache = new (vs.Cache || gt)()), t;
  }
  vs.Cache = gt;
  var ym = 500;
  function Cm(r) {
    var a = vs(r, function (s) {
        return t.size === ym && t.clear(), s;
      }),
      t = a.cache;
    return a;
  }
  var Rm =
      /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    Nm = /\\(\\)?/g,
    Am = Cm(function (r) {
      var a = [];
      return (
        r.charCodeAt(0) === 46 && a.push(""),
        r.replace(Rm, function (t, s, l, d) {
          a.push(l ? d.replace(Nm, "$1") : s || t);
        }),
        a
      );
    });
  function Om(r) {
    return r == null ? "" : Ro(r);
  }
  function Gs(r, a) {
    return ft(r) ? r : Ls(r, a) ? [r] : Am(Om(r));
  }
  function wn(r) {
    if (typeof r == "string" || ys(r)) return r;
    var a = r + "";
    return a == "0" && 1 / r == -1 / 0 ? "-0" : a;
  }
  function ko(r, a) {
    a = Gs(a, r);
    for (var t = 0, s = a.length; r != null && t < s; ) r = r[wn(a[t++])];
    return t && t == s ? r : void 0;
  }
  function Wo(r, a, t) {
    var s = r == null ? void 0 : ko(r, a);
    return s === void 0 ? t : s;
  }
  function bm(r, a) {
    for (var t = -1, s = a.length, l = r.length; ++t < s; ) r[l + t] = a[t];
    return r;
  }
  function Dm() {
    (this.__data__ = new _t()), (this.size = 0);
  }
  function Lm(r) {
    var a = this.__data__,
      t = a.delete(r);
    return (this.size = a.size), t;
  }
  function vm(r) {
    return this.__data__.get(r);
  }
  function Gm(r) {
    return this.__data__.has(r);
  }
  var Pm = 200;
  function wm(r, a) {
    var t = this.__data__;
    if (t instanceof _t) {
      var s = t.__data__;
      if (!Pn || s.length < Pm - 1)
        return s.push([r, a]), (this.size = ++t.size), this;
      t = this.__data__ = new gt(s);
    }
    return t.set(r, a), (this.size = t.size), this;
  }
  function pt(r) {
    var a = (this.__data__ = new _t(r));
    this.size = a.size;
  }
  (pt.prototype.clear = Dm),
    (pt.prototype.delete = Lm),
    (pt.prototype.get = vm),
    (pt.prototype.has = Gm),
    (pt.prototype.set = wm);
  function xm(r, a) {
    for (var t = -1, s = r == null ? 0 : r.length, l = 0, d = []; ++t < s; ) {
      var f = r[t];
      a(f, t, r) && (d[l++] = f);
    }
    return d;
  }
  function Bm() {
    return [];
  }
  var Um = Object.prototype,
    Fm = Um.propertyIsEnumerable,
    Ho = Object.getOwnPropertySymbols,
    km = Ho
      ? function (r) {
          return r == null
            ? []
            : ((r = Object(r)),
              xm(Ho(r), function (a) {
                return Fm.call(r, a);
              }));
        }
      : Bm;
  function Wm(r, a, t) {
    var s = a(r);
    return ft(r) ? s : bm(s, t(r));
  }
  function Vo(r) {
    return Wm(r, Fo, km);
  }
  var Ps = Jt(ht, "DataView"),
    ws = Jt(ht, "Promise"),
    xs = Jt(ht, "Set"),
    Jo = "[object Map]",
    Hm = "[object Object]",
    $o = "[object Promise]",
    Ko = "[object Set]",
    qo = "[object WeakMap]",
    jo = "[object DataView]",
    Vm = Vt(Ps),
    Jm = Vt(Pn),
    $m = Vt(ws),
    Km = Vt(xs),
    qm = Vt(Rs),
    vt = an;
  ((Ps && vt(new Ps(new ArrayBuffer(1))) != jo) ||
    (Pn && vt(new Pn()) != Jo) ||
    (ws && vt(ws.resolve()) != $o) ||
    (xs && vt(new xs()) != Ko) ||
    (Rs && vt(new Rs()) != qo)) &&
    (vt = function (r) {
      var a = an(r),
        t = a == Hm ? r.constructor : void 0,
        s = t ? Vt(t) : "";
      if (s)
        switch (s) {
          case Vm:
            return jo;
          case Jm:
            return Jo;
          case $m:
            return $o;
          case Km:
            return Ko;
          case qm:
            return qo;
        }
      return a;
    });
  var Qo = ht.Uint8Array,
    jm = "__lodash_hash_undefined__";
  function Qm(r) {
    return this.__data__.set(r, jm), this;
  }
  function zm(r) {
    return this.__data__.has(r);
  }
  function hi(r) {
    var a = -1,
      t = r == null ? 0 : r.length;
    for (this.__data__ = new gt(); ++a < t; ) this.add(r[a]);
  }
  (hi.prototype.add = hi.prototype.push = Qm), (hi.prototype.has = zm);
  function Ym(r, a) {
    for (var t = -1, s = r == null ? 0 : r.length; ++t < s; )
      if (a(r[t], t, r)) return !0;
    return !1;
  }
  function Xm(r, a) {
    return r.has(a);
  }
  var Zm = 1,
    eh = 2;
  function zo(r, a, t, s, l, d) {
    var f = t & Zm,
      M = r.length,
      R = a.length;
    if (M != R && !(f && R > M)) return !1;
    var y = d.get(r),
      D = d.get(a);
    if (y && D) return y == a && D == r;
    var v = -1,
      k = !0,
      $ = t & eh ? new hi() : void 0;
    for (d.set(r, a), d.set(a, r); ++v < M; ) {
      var se = r[v],
        le = a[v];
      if (s) var ie = f ? s(le, se, v, a, r, d) : s(se, le, v, r, a, d);
      if (ie !== void 0) {
        if (ie) continue;
        k = !1;
        break;
      }
      if ($) {
        if (
          !Ym(a, function (Te, Be) {
            if (!Xm($, Be) && (se === Te || l(se, Te, t, s, d)))
              return $.push(Be);
          })
        ) {
          k = !1;
          break;
        }
      } else if (!(se === le || l(se, le, t, s, d))) {
        k = !1;
        break;
      }
    }
    return d.delete(r), d.delete(a), k;
  }
  function th(r) {
    var a = -1,
      t = Array(r.size);
    return (
      r.forEach(function (s, l) {
        t[++a] = [l, s];
      }),
      t
    );
  }
  function nh(r) {
    var a = -1,
      t = Array(r.size);
    return (
      r.forEach(function (s) {
        t[++a] = s;
      }),
      t
    );
  }
  var ih = 1,
    sh = 2,
    ah = "[object Boolean]",
    oh = "[object Date]",
    rh = "[object Error]",
    lh = "[object Map]",
    ch = "[object Number]",
    uh = "[object RegExp]",
    dh = "[object Set]",
    mh = "[object String]",
    hh = "[object Symbol]",
    fh = "[object ArrayBuffer]",
    _h = "[object DataView]",
    Yo = Lt ? Lt.prototype : void 0,
    Bs = Yo ? Yo.valueOf : void 0;
  function gh(r, a, t, s, l, d, f) {
    switch (t) {
      case _h:
        if (r.byteLength != a.byteLength || r.byteOffset != a.byteOffset)
          return !1;
        (r = r.buffer), (a = a.buffer);
      case fh:
        return !(r.byteLength != a.byteLength || !d(new Qo(r), new Qo(a)));
      case ah:
      case oh:
      case ch:
        return As(+r, +a);
      case rh:
        return r.name == a.name && r.message == a.message;
      case uh:
      case mh:
        return r == a + "";
      case lh:
        var M = th;
      case dh:
        var R = s & ih;
        if ((M || (M = nh), r.size != a.size && !R)) return !1;
        var y = f.get(r);
        if (y) return y == a;
        (s |= sh), f.set(r, a);
        var D = zo(M(r), M(a), s, l, d, f);
        return f.delete(r), D;
      case hh:
        if (Bs) return Bs.call(r) == Bs.call(a);
    }
    return !1;
  }
  var ph = 1,
    Eh = Object.prototype,
    Mh = Eh.hasOwnProperty;
  function Sh(r, a, t, s, l, d) {
    var f = t & ph,
      M = Vo(r),
      R = M.length,
      y = Vo(a),
      D = y.length;
    if (R != D && !f) return !1;
    for (var v = R; v--; ) {
      var k = M[v];
      if (!(f ? k in a : Mh.call(a, k))) return !1;
    }
    var $ = d.get(r),
      se = d.get(a);
    if ($ && se) return $ == a && se == r;
    var le = !0;
    d.set(r, a), d.set(a, r);
    for (var ie = f; ++v < R; ) {
      k = M[v];
      var Te = r[k],
        Be = a[k];
      if (s) var Ae = f ? s(Be, Te, k, a, r, d) : s(Te, Be, k, r, a, d);
      if (!(Ae === void 0 ? Te === Be || l(Te, Be, t, s, d) : Ae)) {
        le = !1;
        break;
      }
      ie || (ie = k == "constructor");
    }
    if (le && !ie) {
      var lt = r.constructor,
        ve = a.constructor;
      lt != ve &&
        "constructor" in r &&
        "constructor" in a &&
        !(
          typeof lt == "function" &&
          lt instanceof lt &&
          typeof ve == "function" &&
          ve instanceof ve
        ) &&
        (le = !1);
    }
    return d.delete(r), d.delete(a), le;
  }
  var Th = 1,
    Xo = "[object Arguments]",
    Zo = "[object Array]",
    fi = "[object Object]",
    Ih = Object.prototype,
    er = Ih.hasOwnProperty;
  function yh(r, a, t, s, l, d) {
    var f = ft(r),
      M = ft(a),
      R = f ? Zo : vt(r),
      y = M ? Zo : vt(a);
    (R = R == Xo ? fi : R), (y = y == Xo ? fi : y);
    var D = R == fi,
      v = y == fi,
      k = R == y;
    if (k && bs(r)) {
      if (!bs(a)) return !1;
      (f = !0), (D = !1);
    }
    if (k && !D)
      return (
        d || (d = new pt()),
        f || Uo(r) ? zo(r, a, t, s, l, d) : gh(r, a, R, t, s, l, d)
      );
    if (!(t & Th)) {
      var $ = D && er.call(r, "__wrapped__"),
        se = v && er.call(a, "__wrapped__");
      if ($ || se) {
        var le = $ ? r.value() : r,
          ie = se ? a.value() : a;
        return d || (d = new pt()), l(le, ie, t, s, d);
      }
    }
    return k ? (d || (d = new pt()), Sh(r, a, t, s, l, d)) : !1;
  }
  function Us(r, a, t, s, l) {
    return r === a
      ? !0
      : r == null || a == null || (!on(r) && !on(a))
      ? r !== r && a !== a
      : yh(r, a, t, s, Us, l);
  }
  var Ch = 1,
    Rh = 2;
  function Nh(r, a, t, s) {
    var l = t.length,
      d = l;
    if (r == null) return !d;
    for (r = Object(r); l--; ) {
      var f = t[l];
      if (f[2] ? f[1] !== r[f[0]] : !(f[0] in r)) return !1;
    }
    for (; ++l < d; ) {
      f = t[l];
      var M = f[0],
        R = r[M],
        y = f[1];
      if (f[2]) {
        if (R === void 0 && !(M in r)) return !1;
      } else {
        var D = new pt(),
          v;
        if (!(v === void 0 ? Us(y, R, Ch | Rh, s, D) : v)) return !1;
      }
    }
    return !0;
  }
  function tr(r) {
    return r === r && !Ln(r);
  }
  function Ah(r) {
    for (var a = Fo(r), t = a.length; t--; ) {
      var s = a[t],
        l = r[s];
      a[t] = [s, l, tr(l)];
    }
    return a;
  }
  function nr(r, a) {
    return function (t) {
      return t == null ? !1 : t[r] === a && (a !== void 0 || r in Object(t));
    };
  }
  function Oh(r) {
    var a = Ah(r);
    return a.length == 1 && a[0][2]
      ? nr(a[0][0], a[0][1])
      : function (t) {
          return t === r || Nh(t, r, a);
        };
  }
  function bh(r, a) {
    return r != null && a in Object(r);
  }
  function Dh(r, a, t) {
    a = Gs(a, r);
    for (var s = -1, l = a.length, d = !1; ++s < l; ) {
      var f = wn(a[s]);
      if (!(d = r != null && t(r, f))) break;
      r = r[f];
    }
    return d || ++s != l
      ? d
      : ((l = r == null ? 0 : r.length),
        !!l && Os(l) && Ns(f, l) && (ft(r) || Lo(r)));
  }
  function Lh(r, a) {
    return r != null && Dh(r, a, bh);
  }
  var vh = 1,
    Gh = 2;
  function Ph(r, a) {
    return Ls(r) && tr(a)
      ? nr(wn(r), a)
      : function (t) {
          var s = Wo(t, r);
          return s === void 0 && s === a ? Lh(t, r) : Us(a, s, vh | Gh);
        };
  }
  function wh(r) {
    return function (a) {
      return a == null ? void 0 : a[r];
    };
  }
  function xh(r) {
    return function (a) {
      return ko(a, r);
    };
  }
  function Bh(r) {
    return Ls(r) ? wh(wn(r)) : xh(r);
  }
  function Uh(r) {
    return typeof r == "function"
      ? r
      : r == null
      ? Pu
      : typeof r == "object"
      ? ft(r)
        ? Ph(r[0], r[1])
        : Oh(r)
      : Bh(r);
  }
  function Fh(r, a, t) {
    var s = r == null ? 0 : r.length;
    if (!s) return -1;
    var l = s - 1;
    return Yu(r, Uh(a), l);
  }
  function kh(r, a, t, s) {
    if (!Ln(r)) return r;
    a = Gs(a, r);
    for (var l = -1, d = a.length, f = d - 1, M = r; M != null && ++l < d; ) {
      var R = wn(a[l]),
        y = t;
      if (R === "__proto__" || R === "constructor" || R === "prototype")
        return r;
      if (l != f) {
        var D = M[R];
        (y = void 0), y === void 0 && (y = Ln(D) ? D : Ns(a[l + 1]) ? [] : {});
      }
      id(M, R, y), (M = M[R]);
    }
    return r;
  }
  function ir(r, a, t) {
    return r == null ? r : kh(r, a, t);
  }
  class xn {
    calculate(a, t) {
      let s = 0,
        l = 0,
        d = 0;
      if (!("denominations" in a)) {
        const f = a.bets ?? a.betAmounts;
        return {
          sharedDenominationIndex: 0,
          sharedBetIndex: Fh(f, (M) => M <= t),
        };
      }
      return (
        this.getDenominations(a).forEach((f, M) => {
          this.getBets(a, M).forEach((R, y) => {
            const D = this.getTotalBet(R, f, a);
            D <= t && D > d && ((d = D), (s = y), (l = M));
          });
        }),
        { sharedBetIndex: s, sharedDenominationIndex: l }
      );
    }
    getBets(a, t) {
      return a.bets ?? a.betAmounts;
    }
    getDenominations(a) {
      return a.denominations.map((t) => t[0]);
    }
    getCoefficient(a) {
      const {
        lineGame: t = !0,
        fixedLinesCount: s,
        lines: l,
        linesCount: d,
        betForLines: f = 1,
      } = a;
      return t && l == null ? d[d.length - 1] / f : l[s ? 0 : l.length - 1] / f;
    }
    getTotalBet(a, t, s) {
      return a * t * this.getCoefficient(s);
    }
  }
  class Wh extends xn {
    getDenominations(a) {
      return a.denominations;
    }
    getCoefficient() {
      return 1;
    }
  }
  class Hh extends xn {
    getCoefficient(a) {
      return super.getCoefficient({
        ...a,
        linesCount: [1, 5, 10, 20, 25],
        fixedLinesCount: !0,
      });
    }
  }
  class Vh {
    calculate() {
      return {};
    }
  }
  class Jh extends xn {
    getBets(a, t) {
      return a.bets[t].map((s) => s[0]);
    }
    getDenominations(a) {
      return a.denominations;
    }
    getCoefficient() {
      return 1;
    }
  }
  class $h extends xn {
    getCoefficient() {
      return 1;
    }
  }
  const Kh = Object.freeze(
      Object.defineProperty(
        {
          __proto__: null,
          BaseBetCalculator: xn,
          CandyPalaceBetCalculator: $h,
          KenoBetCalculator: Wh,
          RichnessBetCalculator: Hh,
          SlotRouletteBetCalculator: Vh,
          VideoPokerBetCalculator: Jh,
        },
        Symbol.toStringTag,
        { value: "Module" }
      )
    ),
    pi = class pi extends q.EventHandler {
      constructor(t, s, l) {
        super();
        u(this, "_gin");
        u(this, "_gameNumber");
        u(this, "_iframe");
        u(this, "_communicationProxy");
        u(this, "_mainModel");
        u(this, "_boundMessageHandler");
        u(this, "_gameHasStarted", !1);
        u(this, "_hideEventData", null);
        u(this, "_isNoConnection", !1);
        u(this, "_validMSGValues", [
          I.MSG_SUCCESS,
          X.REALITY_CHECK,
          X.TIME_PROXYMITY_ALERT,
          X.CREDIT_LEFT_ALERT,
          X.BET_LIMIT,
          X.LOSS_LIMIT,
          X.TIME_LIMIT,
          I.MSG_INSUFFICIENT_FUNDS,
        ]);
        u(this, "_iframeLoadedTimeout", -1);
        u(this, "_isGameLoading", !0);
        (this._gin = t),
          (this._communicationProxy = s),
          (this._mainModel = l),
          (this.gameNumber = -1),
          this.init();
      }
      get gameNumber() {
        return this._gameNumber;
      }
      set gameNumber(t) {
        this._gameNumber = t;
      }
      init() {
        (this._iframeLoadedTimeout = setTimeout(() => {
          this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
        }, pi.IFRAME_LOADED_TIMEOUT * 1e3)),
          (this._communicationProxy.onInitialDataReceived =
            this.onInitialDataReceived.bind(this)),
          (this._communicationProxy.onInitialDataFailed =
            this.onInitialDataFailed.bind(this)),
          (this._communicationProxy.onEndGameProcedureCompleted =
            this.onEndGameProcedureCompleted.bind(this)),
          (this._boundMessageHandler = this.onMessageReceived.bind(this)),
          window.addEventListener("message", this._boundMessageHandler);
      }
      dispose() {
        super.dispose(),
          clearTimeout(this._iframeLoadedTimeout),
          window.removeEventListener("message", this._boundMessageHandler);
        try {
          (this._iframe.src = "about:blank"),
            this._iframe.contentWindow.document.write("");
        } catch {}
      }
      sendNoConnectionToGame() {
        (this._isNoConnection = !0),
          this._iframe.contentWindow.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: {
                command: g.LOOSE_CONNECTION,
                balance: this._mainModel.balance,
                msg: "invalid_mgs",
              },
            },
            "*"
          );
      }
      sendStartCommandToGame() {
        (this._gameHasStarted = !0),
          this._iframe.contentWindow.postMessage(
            { id: g.EVENT_FOR_GAME, data: { command: g.COMMAND_START } },
            "*"
          );
      }
      onInitialDataReceived(t) {
        this._mainModel.actions.updateGame(this._gin, {
          recovery: "no recovery",
        }),
          (this.gameNumber = t.gameNumber);
        const s = G.getCurrencyInfo(this._mainModel.login.currency);
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              ...this._mainModel.options,
              balance: this._mainModel.balance,
              language: this._mainModel.language,
              settings: t.settings,
              complex: t.subscribe,
              command: g.COMMAND_SHOW,
              isFullscreen: t.isFullscreen,
              isIntegratedInNewPortal: !0,
              bets: null,
              looseConnection: !1,
              iData: {
                sharedDenominationIndex:
                  this._mainModel.sharedDenominationIndex,
                sharedBetIndex: this._mainModel.sharedBetIndex,
                sharedDynamicPaytableIndex:
                  this._mainModel.sharedDynamicPaytableIndex,
                ...this._mainModel.gamesList[this._gin],
                jackpotGameType:
                  this._mainModel.gamesList[this._gin].mappedJackpotGameType,
                nsPlayerId:
                  this._mainModel.login.nsPlayerId ||
                  this._mainModel.options.nsPlayerId,
                screenName:
                  this._mainModel.login.screenName ||
                  this._mainModel.login.playerName,
                portalCode:
                  this._mainModel.login.portalCode ||
                  this._mainModel.options.portalCode,
              },
              gameNumber: this._gameNumber,
              currency: this._mainModel.login.currency,
              currencyISO: this._mainModel.login.currency,
              showRtp: this._mainModel.login.showRtp,
              autoplayLimit: this._mainModel.login.autoplayLimit,
              minimumSpinTime: this._mainModel.login.minimumSpinTime || 0,
              sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
              gameHistoryApi: this._mainModel.gameHistoryApi,
              eventTimestamp: t.eventTimestamp,
              totalBet: 0,
              totalWin: 0,
              currencyInfo: s,
              isFunCurrency: s.isFunCurrency,
              portalOptions: this._mainModel.actions.getPortalOptions(),
              login: this._mainModel.login,
              legacy: !0,
              tcpHost: this._mainModel.apiRoot,
            },
          },
          "*"
        );
      }
      onInitialDataFailed() {
        this._mainModel.actions.endGame(null, !0),
          this._communicationProxy.dispose(),
          this.dispose();
      }
      onEndGameProcedureCompleted() {
        (this._mainModel.sharedBetIndex = this._hideEventData.sharedBetIndex),
          (this._mainModel.sharedDenominationIndex =
            this._hideEventData.sharedDenominationIndex),
          this._communicationProxy.dispose(),
          this._mainModel.isSingleGameMode || this.dispose(),
          this._mainModel.actions.endGame(this._hideEventData);
      }
      onMessageReceived(t) {
        if (
          !(
            t.data.gin != this._gin || t.data.command == "com.egt-bg.launchGame"
          )
        )
          if (t.data.event == g.IFRAME_LOADED)
            clearTimeout(this._iframeLoadedTimeout),
              (this._iframe = document.getElementById(`Game${this._gin}`)),
              this._communicationProxy.requestInitialData(this._gin);
          else if (t.data.event == g.HIDE_GAME)
            (this._hideEventData = t.data.data),
              this._communicationProxy.endGame(this._hideEventData);
          else if (t.data.event == g.INTEGRATED_PROGRESS)
            this._mainModel.actions.gameLoadingProgress(
              Math.floor(t.data.data.progress * 100)
            );
          else if (t.data.event == g.COMPLETE_INTEGRATION)
            this._mainModel.actions.gameLoadingComplete(),
              this.sendStartCommandToGame();
          else if (t.data.event == g.FAIL_INTEGRATION)
            this.onInitialDataFailed();
          else if (t.data.event == g.REQUEST_FULLSCREEN_WANTED)
            this.fire(p.REQUEST_FULLSCREEN_WANTED);
          else if (t.data.event == g.CANCEL_FULLSCREEN_WANTED)
            this.fire(p.CANCEL_FULLSCREEN_WANTED);
          else {
            if (t.data.data != null && t.data.data.bet != null) {
              const s = Object.values(t.data.data.bet);
              (this._mainModel.balance -= s.reduce((l, d) => l + d, 0)),
                this._mainModel.actions.updateBalance(this._mainModel.balance);
            }
            this._communicationProxy.requestBet(t.data.data, this.gameNumber);
          }
      }
      [p.RESPONSE_RECEIVED](t) {
        if (
          !this._isNoConnection &&
          (t.msg &&
            this._validMSGValues.indexOf(t.msg) == -1 &&
            this.fire(p.INVALID_GAME_RESPONSE_RECEIVED),
          t.gameIdentificationNumber == this._gin &&
            (t.command != I.COMMAND_EVENT && (this.gameNumber = t.gameNumber),
            !this._communicationProxy.isMessageFromInitialData(t)))
        ) {
          t.balance != null &&
            ((this._mainModel.balance = t.balance),
            this._mainModel.actions.updateBalance(this._mainModel.balance));
          const { bonusSpins: s } = this._mainModel.gamesList[this._gin];
          s != null &&
            t.bonusSpins != null &&
            ((s.remainingBonusSpins = t.bonusSpins.remainingBonusSpins),
            (s.statusCode = t.bonusSpins.statusCode),
            s.statusCode == I.STATUS_BONUS_ERROR &&
              Object.values(this._mainModel.gamesWithBonusesList).forEach(
                (l) => {
                  l.bonusSpins.remainingBonusSpins = 0;
                }
              ),
            this._mainModel.actions.updateGame(this._gin)),
            this._iframe.contentWindow.postMessage(
              {
                id: g.EVENT_FOR_GAME,
                data: { balance: this._mainModel.balance, ...t },
              },
              "*"
            );
        }
      }
      [p.EVENT_RECEIVED](t) {
        this._isNoConnection ||
          (t.balance != null &&
            this._iframe.contentWindow.postMessage(
              {
                id: g.EVENT_FOR_GAME,
                data: { command: "balance", balance: t.balance },
              },
              "*"
            ),
          (t.gameIdentificationNumber == this._gin ||
            $e.isJackpotFeedEvent(t)) &&
            this._iframe &&
            this._iframe.contentWindow &&
            this._iframe.contentWindow.postMessage(
              { id: g.EVENT_FOR_GAME, data: t },
              "*"
            ));
      }
      [p.RESPONSIBLE_GAMING_STARTED]() {
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: { command: "responsibleGaming" } },
          "*"
        );
      }
      [p.RESPONSIBLE_GAMING_ENDED]() {
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: { command: "responsibleGamingComplete" },
          },
          "*"
        ),
          this._iframe.focus();
      }
      [p.FULLSCREEN_CHANGED](t) {
        this._isGameLoading ||
          this._iframe.contentWindow.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
            },
            "*"
          );
      }
      [p.REQUEST_TIMED_OUT](t) {
        t.gameIdentificationNumber == this._gin &&
          (this._communicationProxy.isMessageFromInitialData(t) ||
          !this._gameHasStarted
            ? this.onInitialDataFailed()
            : (this.sendNoConnectionToGame(),
              this.fire(p.GAME_REQUEST_TIMED_OUT)));
      }
      [p.SOCKET_CLOSED]() {
        this._gameHasStarted
          ? this.sendNoConnectionToGame()
          : this.onInitialDataFailed();
      }
    };
  u(pi, "IFRAME_LOADED_TIMEOUT", 20);
  let Fs = pi;
  class qh extends Fs {
    constructor(t, s, l, d) {
      super(t, s, l);
      u(this, "_currBet");
      u(this, "_betEventDate");
      u(this, "_startMsg");
      u(this, "_appReady");
      u(this, "_fullscreen");
      u(this, "_initalData");
      u(this, "asyncControllerLoading", !0);
      u(this, "asyncControllerLoadingMsgQueue", []);
      this._fullscreen = d;
    }
    init() {
      (this._communicationProxy.onLoginDataReceived =
        this.onLoginDataReceived.bind(this)),
        super.init();
    }
    onLoginDataReceived(t) {
      t && (this._mainModel.balance = t);
    }
    [p.EVENT_RECEIVED](t) {
      if (
        !(
          (this._isNoConnection || t.gameIdentificationNumber != this._gin) &&
          !$e.isJackpotFeedEvent(t)
        )
      ) {
        if (
          (t.gameNumber && (this.gameNumber = t.gameNumber),
          t.balance &&
            ((this._mainModel.balance = t.balance),
            this._mainModel.actions.updateBalance(this._mainModel.balance)),
          ["bet", "fb"].includes((t.state ?? "").trim()) &&
            (this._betEventDate = new Date()),
          this._startMsg)
        ) {
          this.updateStartMsg(t);
          return;
        }
        if (this.asyncControllerLoading) {
          this.asyncControllerLoadingMsgQueue.push(t);
          return;
        }
        this.sendResponseToGame(t);
      }
    }
    onInitialDataReceived(t) {
      (this._initalData = t),
        this._mainModel.options.shouldShowPaytableConfirmation
          ? this._mainModel.actions.showPaytableConfirmation(t)
          : this.fire(p.PAYTABLE_CONFIRMED);
    }
    [p.PAYTABLE_CONFIRMED]() {
      if (this._initalData == null) return;
      const t = this._initalData;
      console.warn("initial data received", t),
        (this.gameNumber = t.subscribe.gameNumber);
      const s = {
        jackpotState: this._mainModel.jackpot,
        gameNumber: this._gameNumber,
        ...t.subscribe,
      };
      (s.currentState.state === "bet" || s.currentState.state === "fb") &&
        (this._betEventDate = new Date()),
        (this._startMsg = {
          balance: this._mainModel.balance,
          gameIdentificationNumber: this._gin,
          gameNumber: this._gameNumber,
          complex: s,
        }),
        (t.isFullscreen = this._fullscreen.isFullscreen),
        super.onInitialDataReceived(t);
    }
    onMessageReceived(t) {
      if (t.data.gin == this._gin)
        if (t.data.event == g.COMPLETE_INTEGRATION)
          (this._isGameLoading = !1), this.sendStartCommandToGame();
        else if (t.data.event == g.HIDE_LOADER) {
          for (; this.asyncControllerLoadingMsgQueue.length > 0; ) {
            const s = this.asyncControllerLoadingMsgQueue.shift();
            this.sendResponseToGame(s);
          }
          (this.asyncControllerLoading = !1),
            this._mainModel.actions.gameLoadingComplete();
        } else super.onMessageReceived(t);
    }
    sendResponseToGame(t) {
      this._gameHasStarted &&
        (this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: { ...t, balance: this._mainModel.balance },
          },
          "*"
        ),
        t.balance != null &&
          this._iframe.contentWindow.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: { command: "balance", balance: t.balance },
            },
            "*"
          ));
    }
    sendStartCommandToGame() {
      (this._gameHasStarted = !0),
        (this._startMsg.isFullscreen = this._fullscreen.isFullscreen);
      const { currentState: t } = this._startMsg.complex;
      if (t.state == "bet" || t.state == "fb") {
        const l = (new Date().getTime() - this._betEventDate.getTime()) / 1e3;
        this._startMsg.complex.currentState.remaining -= l;
      }
      console.warn("send start command", this._startMsg),
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: { command: g.COMMAND_START, ...this._startMsg },
          },
          "*"
        ),
        (this._appReady = !0),
        (this._startMsg = void 0);
    }
    updateStartMsg(t) {
      if (t.complex) {
        console.warn("UPDATE START MSG JACKPOT", t),
          (this._startMsg.jackpotState = t);
        return;
      }
      if (
        (t.event == "statistics" &&
          (this._startMsg.complex.statistics = t.data),
        t.command === "event")
      ) {
        console.warn("update start msg", t),
          t.balance &&
            (console.warn("BALANCE UPDATED"),
            (this._startMsg.balance = t.balance),
            (this._mainModel.balance = t.balance),
            this._mainModel.actions.updateBalance(this._mainModel.balance));
        const s = t.state,
          { gameNumber: l } = t,
          { complex: d } = this._startMsg,
          { currentState: f } = d;
        s && (f.state = s),
          s === "nmb"
            ? (d.history.unshift({
                winNumber: -1,
                winAmount: -1,
                playerBet: {},
                betSum: 0,
                balance: this._mainModel.balance,
              }),
              d.history.pop(),
              (f.remaining = 0))
            : s === "bet" || s === "fb"
            ? ((this._startMsg.gameNumber = l),
              (f.remaining = t.remaining),
              (this._currBet = {
                winNumber: -1,
                winAmount: -1,
                playerBet: {},
                betSum: 0,
                balance: this._mainModel.balance,
              }))
            : s === "win" &&
              ((f.remaining = -1),
              d.history[0].winNumber === -1 &&
                ((f.loseBets = t.loseBets),
                (f.winNumber = t.winNumber),
                (f.winAmount = t.winAmount),
                (f.winBets = t.winBets),
                (f.balance = this._mainModel.balance),
                (d.history[0].winAmount = t.winAmount),
                (d.history[0].winNumber = t.winNumber)),
              t.hasUnfinishedJackpot &&
                (f.hasUnfinishedJackpot = t.hasUnfinishedJackpot));
      }
    }
  }
  class sr extends q.EventHandler {
    constructor() {
      super(...arguments);
      u(this, "_gin");
      u(this, "_iframe");
      u(this, "_gameHasStarted", !1);
      u(this, "_communicationProxy");
      u(this, "_mainModel");
      u(this, "_boundMessageHandler");
    }
    removeEventListener() {
      window.removeEventListener("message", this._boundMessageHandler),
        this._communicationProxy.dispose();
    }
    dispose() {
      this._mainModel.actions.clearIframe(), super.dispose();
    }
    async [p.CONNECTION_CRASHED]() {
      if (this._gameHasStarted) {
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: { command: g.LOOSE_CONNECTION } },
          "*"
        ),
          (this._mainModel.options.defaultBet =
            this._mainModel.actions.getPortalOptions().defaultBet),
          (this._mainModel.sharedBetIndex = null);
        const t = await this.getScreenShot();
        this._mainModel.actions.captureCanvas(t);
      }
      this.removeEventListener(),
        this._mainModel.actions.connectionCrashedWithImage(),
        this.dispose();
    }
    [p.GAME_READY]() {
      (this._mainModel.isGameReconnect = !1),
        this._mainModel.actions.clearReconnectMessageType();
    }
    onActionsEndGame(t = null, s = !1) {
      this._mainModel.actions.clearReconnectMessageType(),
        (this._mainModel.options.gameIdentificationNumber = -1),
        (this._mainModel.options.isGameAuthorizedForReconnect = !1),
        this._mainModel.actions.endGame(t, s);
    }
    shouldIgnoreMessageEvent(t) {
      var f;
      const s = [
          "getScreenShot",
          g.BACKGROUND_MUSIC_TOGGLE,
          g.BACKGROUND_MUSIC_TOGGLE,
          g.AUTOPLAY_SETTINGS_CHANGED,
          "webglcontextlost",
        ],
        l = ["com.egt-bg.launchGame", "com.egt-bg.launchGameFromLobby"],
        d =
          this._mainModel.isGameReconnect &&
          ((f = t.data.data) == null ? void 0 : f.popUpType) ===
            "lostConnection" &&
          t.data.event === g.SHOW_POPUP;
      return (
        t.data.gin != this._gin ||
        s.includes(t.data.event) ||
        l.includes(t.data.command) ||
        d
      );
    }
    sendPostMessageToGameInit(t) {
      var s;
      (s = window.frames[0]) == null ||
        s.postMessage({ from: "game-platform", to: "game-init", type: t }, "*");
    }
    async getScreenShot() {
      return new Promise((t) => {
        const s = ({ data: l }) => {
          l.type === "screenShot" &&
            (window.removeEventListener("message", s), t(l.img));
        };
        window.addEventListener("message", s),
          this.sendPostMessageToGameInit("getScreenShot");
      });
    }
  }
  const jh = (r) =>
      new Promise((a, t) => {
        const s = new q.ScriptLoader(r);
        s.addEventListener(q.LoaderEvent.COMPLETE, a, null),
          s.addEventListener(q.LoaderEvent.ERROR, t, null),
          s.load();
      }),
    Qh = { none: "", slot: "com.egt.baseslot.Config" };
  ir(window, "gsap.Linear", {});
  class zh {
    static getUrl(a, t, s, l) {
      const d = G.getPlatform(a, q.Device.isMobile, s),
        f = G.getEngineName(a, s),
        M = /v3|v4/.test(G.getPixiVersion(a, q.Device.isMobile, s)),
        R = l
          ? `${window.location.origin.replace(/.*localhost.*/, "/dev")}/`
          : "";
      return M
        ? `${R}${d}/games/assets/${t}/Config.js`
        : `${R}${d}/games/${f}/assets/${a}/Config.js`;
    }
    static getWindowPath(a, { promoModes: t }) {
      const s = G.getPixiVersion(a, q.Device.isMobile, t),
        l = G.getEngineConfig(a, t).config ?? "slot";
      return s === "v3" ? Qh[l] : "egtGlobal.Config";
    }
    static async getConfig(a, t, { promoModes: s, shouldUseRootGames: l }) {
      const d = this.getWindowPath(a, { promoModes: s });
      if (!d) return {};
      ir(window, d, {});
      try {
        await jh(this.getUrl(a, t, s, l));
        const f = Wo(window, d);
        return new f();
      } catch (f) {
        console.error(f);
      }
      return {};
    }
  }
  const Un = class Un extends sr {
    constructor(t, s, l, d, f) {
      super();
      u(this, "_gameNumber", -1);
      u(this, "_fullscreen");
      u(this, "_gaManager");
      u(this, "_hideEventData", null);
      u(this, "_isNoConnection", !1);
      u(this, "_validMSGValues", [
        I.MSG_SUCCESS,
        X.REALITY_CHECK,
        X.TIME_PROXYMITY_ALERT,
        X.CREDIT_LEFT_ALERT,
        X.BET_LIMIT,
        X.LOSS_LIMIT,
        X.TIME_LIMIT,
        I.MSG_INSUFFICIENT_FUNDS,
      ]);
      u(this, "_iframeLoadedTimeout");
      u(this, "_pendingPostMessages", []);
      u(this, "_isGameReady", !1);
      u(this, "_initialData", null);
      u(this, "_isSingleCodeGame", !1);
      u(this, "_isPaytableConfirmed", !1);
      u(this, "_hasResourcesLoaded", !1);
      u(this, "_isUsingCommonResourcesForPromoModes", !1);
      u(this, "_isRemoteGame", !1);
      u(this, "_makeIframeReady");
      u(
        this,
        "_isIframeReady",
        new Promise((t) => {
          this._makeIframeReady = t;
        })
      );
      (this._gin = t),
        (this._communicationProxy = s),
        (this._mainModel = l),
        (this._fullscreen = d),
        (this._gaManager = f),
        this.init();
    }
    init() {
      const { promoModes: t } = this._mainModel.options;
      (this._isSingleCodeGame = G.isUsingSingleCodeBase(this._gin, t)),
        (this._isUsingCommonResourcesForPromoModes =
          G.isGameUsingCommonResourcesForPromoModes(this._gin, t)),
        (this._iframeLoadedTimeout = setTimeout(() => {
          this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
        }, Un.IFRAME_LOADED_TIMEOUT * 1e3)),
        (this._communicationProxy.onInitialDataReceived =
          this.onInitialDataReceived.bind(this)),
        (this._communicationProxy.onInitialDataFailed =
          this.onInitialDataFailed.bind(this)),
        (this._communicationProxy.onEndGameProcedureCompleted =
          this.onEndGameProcedureCompleted.bind(this)),
        (this._communicationProxy.onResponseReceived =
          this.onResponseReceived.bind(this)),
        (this._communicationProxy.onEventReceived =
          this.onEventReceived.bind(this)),
        (this._boundMessageHandler = this.onMessageReceived.bind(this)),
        window.addEventListener("message", this._boundMessageHandler);
    }
    postMessage(t, s = !0) {
      s && !this._isGameReady
        ? this._pendingPostMessages.push(t)
        : this._iframe.contentWindow.postMessage(t, "*");
    }
    get _hasLoadingVideoEnded() {
      return this._mainModel.hasLoadingVideoEnded;
    }
    dispose() {
      super.dispose(),
        clearTimeout(this._iframeLoadedTimeout),
        window.removeEventListener("message", this._boundMessageHandler),
        (this._pendingPostMessages.length = 0);
    }
    sendNoConnectionToGame(t) {
      (this._isNoConnection = !0),
        this.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              command: g.LOOSE_CONNECTION,
              balance: this._mainModel.balance,
              isSocketClosed: t,
              msg: "invalid_mgs",
            },
          },
          !1
        );
    }
    sendStartCommandToGame() {
      this._gameHasStarted ||
        ((this._gameHasStarted = !0),
        this.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              command: g.COMMAND_START,
              isFullscreen: this._fullscreen.isFullscreen,
            },
          },
          !1
        ));
    }
    async sendShowCommand() {
      var le, ie, Te, Be, Ae;
      this._mainModel.actions.updateGame(this._gin, {
        recovery: "no recovery",
      });
      const {
        gameNumber: t,
        settings: s,
        subscribe: l,
        eventTimestamp: d,
      } = this._initialData;
      this._gameNumber = t;
      const f = this._mainModel.gamesList[this._gin],
        M = this._isUsingCommonResourcesForPromoModes
          ? f.gameType.replace(/SEJSlot$/, "JSlot")
          : f.promoGameType || f.gameType;
      (le = this._mainModel.login).complex || (le.complex = {}),
        (ie = this._mainModel.login.complex)[M] || (ie[M] = [f]);
      const { promoModes: R } = this._mainModel.options,
        y = G.getCurrencyInfo(this._mainModel.login.currency),
        D = await this.prepareBetConfiguration(M, s),
        v = G.getAssetsPath(this._gin),
        k = G.getHistoryUrl(
          this._gin,
          this._mainModel.login.playerIdToken,
          this._mainModel.gameHistoryApi,
          this._mainModel.language
        ),
        $ = G.shouldUseMobileResolutionOnDesktop(this._gin, R),
        { balance: se } = this._mainModel;
      this._mainModel.actions.updateBalance(se),
        this.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              balance: se,
              language: this._mainModel.language,
              gameNumber: t,
              settings: s,
              complex: l,
              eventTimestamp: d,
              command: g.COMMAND_SHOW,
              isIntegratedInNewPortal: !0,
              isFullscreen: this._fullscreen.isFullscreen,
              bets: null,
              looseConnection: !1,
              iData: {
                ...D,
                ...f,
                gameType: M,
                jackpotGameType: f.mappedJackpotGameType,
                assetsPath: v,
                shouldUseOwnPaytableHTML:
                  (Te = G.getPromoConfig(this._gin, R)) == null
                    ? void 0
                    : Te.shouldUseOwnPaytableHTML,
              },
              currency: this._mainModel.login.currency,
              currencyISO: this._mainModel.login.currency,
              defaultMenuSectionId:
                this._mainModel.options.defaultMenuSectionId,
              isFunCurrency: y.isFunCurrency,
              showRtp: this._mainModel.login.showRtp,
              autoplayLimit:
                this._mainModel.options.autoplayLimit ??
                this._mainModel.login.autoplayLimit,
              minimumSpinTime: this._mainModel.login.minimumSpinTime || 0,
              sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
              playerName: this._mainModel.login.playerName,
              playerIdToken: this._mainModel.login.playerIdToken,
              shouldUseNewJackpotStatisticsLayout:
                this._mainModel.options.shouldUseNewJackpotStatisticsLayout,
              doesOperatorAddWinToBalanceDuringBonusSpins:
                this._mainModel.options
                  .doesOperatorAddWinToBalanceDuringBonusSpins,
              shouldShowPercentageInRTPSentenceInHelp:
                this._mainModel.options.shouldShowPercentageInRTPSentenceInHelp,
              doesOperatorSupportReloadFunctionality:
                this._mainModel.options.doesOperatorSupportReloadFunctionality,
              shouldShowChanceOfMaxWin:
                this._mainModel.options.shouldShowChanceOfMaxWin,
              shouldShowAdditionalWin:
                this._mainModel.options.shouldShowAdditionalWin,
              shouldShowUTCTime: this._mainModel.options.shouldShowUTCTime,
              hasBuyBonus: this._mainModel.options.hasBuyBonus,
              hasDoubleChance: this._mainModel.options.hasDoubleChance,
              hasWheel: this._mainModel.options.hasWheel,
              shouldShowGameHistory:
                this._mainModel.options.shouldShowGameHistory,
              gameHistoryUrl: this._mainModel.options.gameHistoryUrl,
              gameHistoryApi: this._mainModel.gameHistoryApi,
              shouldEnforceMaxBet: this._mainModel.options.shouldEnforceMaxBet,
              shouldHideQBets: this._mainModel.options.shouldHideQBets,
              totalBet: 0,
              totalWin: 0,
              currencyInfo: y,
              portalOptions: this._mainModel.actions.getPortalOptions(),
              login: this._mainModel.login,
              isPortalHidden: this._mainModel.isHiddenPortal(),
              shouldDisableTurbospin:
                this._mainModel.options.shouldDisableTurbospin,
              resolutionType: G.getResolutionType(
                this._gin,
                this._mainModel.promoModes
              ),
              parametersWhichDoNotAffectGameplay: {
                gameHistoryUrl: k,
                hasNewMaxCap:
                  ((Ae =
                    (Be = this._mainModel.login) == null
                      ? void 0
                      : Be.maxCap) == null
                    ? void 0
                    : Ae.maxWinAmount) > 0,
                ...(this._mainModel.options
                  .parametersWhichDoNotAffectGameplay ?? {}),
              },
              defaultBetIndex: this._mainModel.options.defaultBetIndex,
              shouldShowCentsOnMoneyLimit:
                this._mainModel.options.shouldShowCentsOnMoneyLimit,
              shouldUseMobileResolutionOnDesktop: $,
              maxAllowedBuyBonusBet:
                this._mainModel.options.maxAllowedBuyBonusBet,
              shouldHideHelpSection:
                this._mainModel.options.shouldHideHelpSection,
              shouldHideDisabledAutoplayButton:
                this._mainModel.options.shouldHideDisabledAutoplayButton,
              betButtonsMode: this._mainModel.options.betButtonsMode,
              isRemoteGame: this._isRemoteGame,
              lastWinMode: this._mainModel.options.lastWinMode,
              shouldEnableUltraSpeed:
                this._mainModel.options.shouldEnableUltraSpeed,
              shouldShowBetSettingsSection:
                this._mainModel.options.shouldShowBetSettingsSection,
              shouldBlockUIForMinimumSpinTime:
                this._mainModel.options.shouldBlockUIForMinimumSpinTime ??
                this._mainModel.options.minimumSpinTimeMode === "delayBetting",
            },
          },
          !1
        );
    }
    async prepareBetConfiguration(t, s) {
      const {
        options: l,
        betConfigurations: d,
        sharedBetIndex: f,
        sharedDenominationIndex: M,
      } = this._mainModel;
      if (d != null && d[this._gin]) return d[this._gin];
      if (l.defaultBet && f == null) {
        const R = G.getBetCalculator(this._gin),
          y = await zh.getConfig(this._gin, t, l);
        return R.calculate({ ...s, ...y }, l.defaultBet);
      }
      return { sharedBetIndex: f, sharedDenominationIndex: M };
    }
    async onInitialDataReceived(t) {
      const { promoModes: s } = this._mainModel.options;
      (this._initialData = t),
        (this._isRemoteGame = G.isRemoteGame(this._gin, s));
      const l = G.getPaytableVariant(this._gin),
        d = l === "slotRoulette" || (this._isSingleCodeGame && l !== "none");
      this._mainModel.options.shouldShowPaytableConfirmation && d
        ? this._mainModel.actions.showPaytableConfirmation(t)
        : (this._mainModel.isGameReconnect && (await this._isIframeReady),
          this.fire(p.PAYTABLE_CONFIRMED));
    }
    async onInitialDataFailed() {
      await this._communicationProxy.unsubscribe(this._gin),
        this.onActionsEndGame(null, !0),
        this._communicationProxy.dispose(),
        this.dispose();
    }
    onEndGameProcedureCompleted() {
      const {
        sharedBetIndex: t,
        sharedDenominationIndex: s,
        portalOptions: l,
      } = this._hideEventData;
      this._mainModel.options.disableSharedBetIndex
        ? (this._mainModel.betConfigurations[this._gin] = {
            sharedBetIndex: t,
            sharedDenominationIndex: s,
          })
        : Object.assign(this._mainModel, {
            sharedBetIndex: t,
            sharedDenominationIndex: s,
          }),
        (this._mainModel.hasLoadingVideoEnded = !1),
        this._communicationProxy.dispose(),
        this._mainModel.isSingleGameMode || this.dispose(),
        this.onActionsEndGame(this._hideEventData),
        this._mainModel.actions.updatePortalOptions(l);
    }
    sendPendingPostMessages() {
      this._pendingPostMessages.forEach((t) => this.postMessage(t, !1)),
        (this._pendingPostMessages.length = 0);
    }
    async onMessageReceived(t) {
      if (this.shouldIgnoreMessageEvent(t)) return;
      t.data.event == "jackpot" &&
        ((this._mainModel.skipRoundEndForJackpot = !1),
        (this._mainModel.shouldAddWinToBalanceInRoundEnd = !1)),
        t.data.event == "bet" && (this._mainModel.roundEnded = !1),
        t.data.event == "gamble" &&
          (this._mainModel.shouldAddWinToBalanceInRoundEnd = !1);
      const s = [
        g.AUDIO_TOGGLE,
        g.ROUND_START,
        g.ROUND_END,
        g.STAKE_UPDATE,
        g.WIN_UPDATE,
        g.INSUFFICIENT_BALANCE,
        g.NO_CONNECTION_ERROR,
        g.SPEED_CHANGED,
        g.MENU_TOGGLED,
        g.PAYTABLE_TOGGLED,
        g.HELP_TOGGLED,
        g.GAME_MODE_CHANGED,
      ];
      if (t.data.event == g.IFRAME_LOADED)
        clearTimeout(this._iframeLoadedTimeout),
          (this._iframe = document.getElementById(`Game${this._gin}`)),
          this._makeIframeReady(),
          this._communicationProxy.requestInitialData(this._gin);
      else if (t.data.event == g.HIDE_GAME)
        (this._hideEventData = t.data.data), this._communicationProxy.endGame();
      else if (t.data.event == g.INTEGRATED_PROGRESS)
        this.fire(p.INTEGRATED_PROGRESS, t.data),
          this._mainModel.actions.gameLoadingProgress(
            Math.floor(t.data.data.progress * 100)
          );
      else if (t.data.event == g.COMPLETE_INTEGRATION)
        (this._hasResourcesLoaded = !0),
          this._isSingleCodeGame
            ? this._hasLoadingVideoEnded && this.sendStartCommandToGame()
            : (this._mainModel.actions.gameLoadingComplete(),
              (this._isGameReady = !0),
              this.sendPendingPostMessages(),
              this.fire(p.GAME_READY),
              this.sendStartCommandToGame());
      else if (t.data.event == g.GAME_READY)
        this._mainModel.actions.gameLoadingComplete(),
          (this._isGameReady = !0),
          this.sendPendingPostMessages(),
          this._mainModel.actions.iframeLoaded(),
          this.fire(p.GAME_READY);
      else if (t.data.event == g.FAIL_INTEGRATION) this.onInitialDataFailed();
      else if (t.data.event == g.REQUEST_FULLSCREEN_WANTED)
        this.fire(p.REQUEST_FULLSCREEN_WANTED);
      else if (t.data.event == g.CANCEL_FULLSCREEN_WANTED)
        this.fire(p.CANCEL_FULLSCREEN_WANTED);
      else if (t.data.event == g.SHOW_POPUP)
        this._mainModel.actions.setPopUpType(
          t.data.data.popUpType,
          t.data.data.popUpOptions
        );
      else if (s.indexOf(t.data.event) !== -1)
        this.fire(p.ENGINE_EVENT_RECEIVED, t.data);
      else if (t.data.event == "GAEvent")
        this._gaManager.sendSlotEvent(
          t.data.data.eventName,
          t.data.data.params
        );
      else if (t.data.event == "bonusOperation")
        this.handleBonusOperation(t.data.data);
      else if (t.data.event == g.BET_INDEX_CHANGED)
        this._mainModel.sharedBetIndex = t.data.data;
      else {
        if (
          (t.data.event == "collect" && this.fire(p.COLLECT_WIN),
          t.data.bet != null)
        ) {
          (this._mainModel.balance -= t.data.bet),
            this._mainModel.actions.updateBalance(this._mainModel.balance);
          const l = this._mainModel.options.isApp ? "ios_app" : "web_app";
          this._gaManager.sendSlotEvent(l);
        }
        this._communicationProxy.requestBet(t.data.data, this._gameNumber, {
          bonusData: t.data.bonusData,
        });
      }
    }
    onResponseReceived(t) {
      this._isNoConnection ||
        (t.msg &&
          this._validMSGValues.indexOf(t.msg) == -1 &&
          this.fire(p.INVALID_GAME_RESPONSE_RECEIVED),
        t.gameIdentificationNumber == this._gin &&
          (t.command != I.COMMAND_EVENT && (this._gameNumber = t.gameNumber),
          this._communicationProxy.isMessageFromInitialData(t) ||
            (t.balance != null &&
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this.handleBonusSpins(t),
            this.handleMysteryWin(t),
            this.postMessage(
              {
                id: g.EVENT_FOR_GAME,
                data: { balance: this._mainModel.balance, ...t },
              },
              !1
            ))));
    }
    handleBonusSpins(t) {
      const { bonusSpins: s } = this._mainModel.gamesList[this._gin];
      s != null &&
        t.bonusSpins != null &&
        ((s.remainingBonusSpins = t.bonusSpins.remainingBonusSpins),
        (s.statusCode = t.bonusSpins.statusCode),
        s.statusCode == I.STATUS_BONUS_ERROR &&
          Object.values(this._mainModel.gamesWithBonusesList).forEach((l) => {
            l.bonusSpins.remainingBonusSpins = 0;
          }),
        this._mainModel.actions.updateGame(this._gin));
    }
    handleMysteryWin(t) {
      t.complex != null &&
        (t.complex.mysteryWinAmount === !1 &&
          t.complex.pendingWinAmount > 0 &&
          this._mainModel.actions.updateGame(this._gin, {
            pendingWinAmount: !0,
          }),
        t.complex.mysteryWinAmount === !0 &&
          t.complex.pendingWinAmount === 0 &&
          this._mainModel.actions.updateGame(this._gin, {
            pendingWinAmount: !1,
          }));
    }
    [p.RESPONSE_RECEIVED](t) {
      var s, l, d, f, M, R, y;
      ((s = t == null ? void 0 : t.complex) == null
        ? void 0
        : s.gameCommand) === "bet" &&
        t.complex.jackpot &&
        (this._mainModel.skipRoundEndForJackpot = !0),
        (t == null ? void 0 : t.state) == "gamble" &&
          (l = t.complex) != null &&
          l.jackpot &&
          (this._mainModel.skipRoundEndForJackpot = !0),
        ((f =
          (d = t == null ? void 0 : t.complex) == null
            ? void 0
            : d.currentState) == null
          ? void 0
          : f.state) == "gamble" &&
          (R =
            (M = t == null ? void 0 : t.complex) == null
              ? void 0
              : M.currentState) != null &&
          R.jackpot &&
          (this._mainModel.skipRoundEndForJackpot = !0),
        ((y = t == null ? void 0 : t.complex) == null
          ? void 0
          : y.gameCommand) === "bet" &&
          (t == null ? void 0 : t.state) == "idle" &&
          ((this._mainModel.shouldAddWinToBalanceInRoundEnd = !1),
          !t.complex.jackpot &&
            t.winAmount &&
            ((this._mainModel.shouldAddWinToBalanceInRoundEndByCollecting = !1),
            this.fire(p.COLLECT_WIN)));
    }
    [p.PAYTABLE_CONFIRMED]() {
      (this._isPaytableConfirmed = !0),
        (this._hasLoadingVideoEnded || this._isSingleCodeGame) &&
          this.sendShowCommand();
    }
    [p.LOADING_VIDEO_ENDED]() {
      this._isSingleCodeGame && this._hasResourcesLoaded
        ? this.sendStartCommandToGame()
        : !this._isSingleCodeGame &&
          this._initialData &&
          this._isPaytableConfirmed &&
          this.sendShowCommand();
    }
    onEventReceived(t) {
      this._isNoConnection ||
        (t.balance != null &&
          this.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: { command: "balance", balance: t.balance },
            },
            !1
          ),
        (t.gameIdentificationNumber == this._gin ||
          $e.isJackpotFeedEvent(t) ||
          t.command === g.BONUS_AWARDED) &&
          this._iframe &&
          this._iframe.contentWindow &&
          this.postMessage({ id: g.EVENT_FOR_GAME, data: t }, !1));
    }
    async handleBonusOperation({
      bonusIds: t,
      shouldDecline: s,
      shouldPlayNow: l,
    }) {
      const f = {
        command: "bonusRequestOutcome",
        isSuccessful: await this._communicationProxy.handleBonusOperation(
          t,
          s,
          l
        ),
        bonusIds: t,
        shouldDecline: s,
        shouldPlayNow: l,
      };
      this.postMessage({ id: g.EVENT_FOR_GAME, data: f }, !1);
    }
    [p.RESPONSIBLE_GAMING_STARTED]() {
      this.postMessage(
        { id: g.EVENT_FOR_GAME, data: { command: "responsibleGaming" } },
        !1
      );
    }
    [p.RESPONSIBLE_GAMING_ENDED]() {
      this.postMessage(
        {
          id: g.EVENT_FOR_GAME,
          data: { command: "responsibleGamingComplete" },
        },
        !1
      ),
        this._iframe.focus();
    }
    [p.POP_UP_OPENED]() {
      this.postMessage({
        id: g.EVENT_FOR_GAME,
        data: { command: "popUpOpened" },
      });
    }
    [p.POP_UP_CLOSED](t) {
      this.postMessage({
        id: g.EVENT_FOR_GAME,
        data: { command: g.POPUP_BUTTON_CLICKED, ...t },
      });
    }
    [p.FULLSCREEN_CHANGED](t) {
      this.postMessage({
        id: g.EVENT_FOR_GAME,
        data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
      });
    }
    [p.REQUEST_TIMED_OUT](t) {
      t.gameIdentificationNumber == this._gin &&
        (this._communicationProxy.isMessageFromInitialData(t) ||
        !this._gameHasStarted
          ? this.onInitialDataFailed()
          : (this.sendNoConnectionToGame(),
            this.fire(p.GAME_REQUEST_TIMED_OUT)));
    }
    [p.SOCKET_CLOSED]() {
      this._gameHasStarted
        ? this.sendNoConnectionToGame(!0)
        : this.onInitialDataFailed();
    }
    [p.OPERATOR_NOTIFICATION_RECEIVED](t) {
      this._iframe &&
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: t },
          "*"
        );
    }
  };
  u(Un, "IFRAME_LOADED_TIMEOUT", 30),
    u(Un, "NON_SLOT_GAMES_WITH_GAME_SELECTOR", [200, 201, 208, 703, 704]);
  let _i = Un;
  const Ei = class Ei extends sr {
    constructor(t, s, l, d) {
      super();
      u(this, "_gameNumber", -1);
      u(this, "_fullscreen");
      u(this, "_hideEventData", null);
      u(this, "_betEventDate");
      u(this, "_isNoConnection", !1);
      u(this, "_startMsg");
      u(this, "_subscribeTime");
      u(this, "_currentState");
      u(this, "_recoveryGameTickets");
      u(this, "_iframeLoadedTimeout", -1);
      u(this, "_isGameLoading", !0);
      u(this, "_validMSGValues", [
        I.MSG_SUCCESS,
        X.REALITY_CHECK,
        X.TIME_PROXYMITY_ALERT,
        X.CREDIT_LEFT_ALERT,
        X.BET_LIMIT,
        X.LOSS_LIMIT,
        X.TIME_LIMIT,
        I.MSG_INSUFFICIENT_FUNDS,
      ]);
      (this._gin = t),
        (this._communicationProxy = s),
        (this._mainModel = l),
        (this._fullscreen = d),
        this.init();
    }
    init() {
      (this._iframeLoadedTimeout = setTimeout(() => {
        this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
      }, Ei.IFRAME_LOADED_TIMEOUT * 1e3)),
        (this._communicationProxy.onInitialDataReceived = (t) =>
          this.onInitialDataReceived(t)),
        (this._communicationProxy.onInitialDataFailed =
          this.onInitialDataFailed.bind(this)),
        (this._communicationProxy.onEndGameProcedureCompleted =
          this.onEndGameProcedureCompleted.bind(this)),
        (this._boundMessageHandler = (t) => this.onMessageReceived(t)),
        window.addEventListener("message", this._boundMessageHandler);
    }
    dispose() {
      super.dispose(),
        clearTimeout(this._iframeLoadedTimeout),
        window.removeEventListener("message", this._boundMessageHandler);
    }
    sendNoConnectionToGame() {
      (this._isNoConnection = !0),
        this.postMessage({
          id: g.EVENT_FOR_GAME,
          data: { command: g.LOOSE_CONNECTION },
        });
    }
    sendStartCommandToGame() {
      if (
        ((this._gameHasStarted = !0),
        (this._startMsg.command = g.COMMAND_START),
        (this._startMsg.isFullscreen = this._fullscreen.isFullscreen),
        this._startMsg.complex.currentState.state === "BET")
      ) {
        const s = new Date().getTime() - this._betEventDate.getTime();
        this._startMsg.complex.currentState.remaining -= s;
      }
      this.postMessage({ id: g.EVENT_FOR_GAME, data: this._startMsg }),
        (this._startMsg = null);
    }
    onEndGameProcedureCompleted() {
      var t, s;
      this._mainModel.actions.updateGame(this._gin, {
        recovery: "no recovery",
      }),
        (this._mainModel.sharedBetIndex =
          (t = this._hideEventData.data) == null ? void 0 : t.sharedBetIndex),
        (this._mainModel.sharedDenominationIndex =
          (s = this._hideEventData.data) == null
            ? void 0
            : s.sharedDenominationIndex),
        this._communicationProxy.dispose(),
        this._mainModel.isSingleGameMode || this.dispose(),
        this.onActionsEndGame(this._hideEventData);
    }
    onInitialDataReceived(t) {
      (this._gameNumber = t.gameNumber),
        (this._startMsg = {}),
        (this._startMsg.complex = t.subscribe),
        (this._startMsg.gameNumber = t.gameNumber),
        (this._startMsg.iData = {
          sharedDenominationIndex: this._mainModel.sharedDenominationIndex,
          sharedBetIndex: this._mainModel.sharedBetIndex,
          ...this._mainModel.gamesList[this._gin],
        }),
        (this._startMsg.complex.currentState.gameTickets =
          this._recoveryGameTickets || this._startMsg.iData.gameTickets),
        (this._recoveryGameTickets = []),
        this._startMsg.complex.currentState.state !== void 0 &&
          this._startMsg.complex.currentState.state === "BET" &&
          (this._betEventDate = new Date());
      const { balance: s } = this._mainModel;
      this._mainModel.actions.updateBalance(s),
        this.postMessage({
          id: g.EVENT_FOR_GAME,
          data: {
            balance: s,
            language: this._mainModel.language,
            settings: t.settings,
            complex: t.subscribe,
            command: g.COMMAND_SHOW,
            isFullscreen: this._fullscreen.isFullscreen,
            isIntegratedInNewPortal: !0,
            bets: null,
            looseConnection: !1,
            iData: {
              sharedDenominationIndex: this._mainModel.sharedDenominationIndex,
              sharedBetIndex: this._mainModel.sharedBetIndex,
              ...this._mainModel.gamesList[this._gin],
              jackpotGameType:
                this._mainModel.gamesList[this._gin].mappedJackpotGameType,
            },
            currency: this._mainModel.login.currency,
            currencyISO: this._mainModel.login.currency,
            showRtp: this._mainModel.login.showRtp,
            autoplayLimit: this._mainModel.login.autoplayLimit,
            minimumSpinTime: this._mainModel.login.minimumSpinTime || 0,
            sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
            doesOperatorAddWinToBalanceDuringBonusSpins: !0,
            shouldHideQBets: this._mainModel.options.shouldHideQBets,
            totalBet: 0,
            totalWin: 0,
            currencyInfo: G.getCurrencyInfo(this._mainModel.login.currency),
            portalOptions: this._mainModel.actions.getPortalOptions(),
            login: this._mainModel.login,
            parametersWhichDoNotAffectGameplay:
              this._mainModel.options.parametersWhichDoNotAffectGameplay,
          },
        });
    }
    onInitialDataFailed() {
      this.onActionsEndGame(null, !0),
        this._communicationProxy.dispose(),
        this.dispose();
    }
    async onMessageReceived(t) {
      this.shouldIgnoreMessageEvent(t) ||
        (t.data.event == g.IFRAME_LOADED
          ? (clearTimeout(this._iframeLoadedTimeout),
            (this._iframe = document.getElementById(`Game${this._gin}`)),
            this._communicationProxy.requestInitialData(this._gin),
            (this._subscribeTime = Date.now()))
          : t.data.event == g.HIDE_GAME
          ? ((this._hideEventData = t.data.data),
            this._communicationProxy.endGame())
          : t.data.event == g.INTEGRATED_PROGRESS
          ? this._mainModel.actions.gameLoadingProgress(
              Math.floor(t.data.data.progress * 100)
            )
          : t.data.event == g.COMPLETE_INTEGRATION
          ? ((this._isGameLoading = !1),
            this.sendStartCommandToGame(),
            this._mainModel.actions.iframeLoaded(),
            this.fire(p.GAME_READY))
          : t.data.event == g.FAIL_INTEGRATION
          ? this.onInitialDataFailed()
          : t.data.event == "history"
          ? this._communicationProxy.requestHistory(t.data.gameNumber)
          : t.data.event == "statistics"
          ? this._communicationProxy.requestStatistics(t.data.gameNumber)
          : t.data.event == g.REQUEST_FULLSCREEN_WANTED
          ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
          : t.data.event == g.CANCEL_FULLSCREEN_WANTED
          ? this.fire(p.CANCEL_FULLSCREEN_WANTED)
          : t.data.event == g.SHOW_POPUP
          ? this._mainModel.actions.setPopUpType(
              t.data.data.popUpType,
              t.data.data.popUpOptions
            )
          : t.data.event == g.HIDE_LOADER
          ? this._mainModel.actions.gameLoadingComplete()
          : t.data.event == "GAEvent" ||
            (t.data.bet != null &&
              ((this._mainModel.balance -= t.data.bet),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this._communicationProxy.requestBet(
              t.data.data,
              this._gameNumber
            )));
    }
    [p.EVENT_RECEIVED](t) {
      if (
        !this._isNoConnection &&
        (this._gameHasStarted &&
          t.balance !== null &&
          t.balance !== void 0 &&
          this.postMessage({
            id: g.EVENT_FOR_GAME,
            data: { command: "balance", balance: t.balance },
          }),
        t.gameIdentificationNumber == this._gin || $e.isJackpotFeedEvent(t))
      )
        if (this._startMsg) this.updateStartMsg(t);
        else {
          t.state == "BET" &&
            ((this._betEventDate = new Date()),
            (this._gameNumber = t.gameNumber)),
            isNaN(t.balance) ||
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance));
          const { bonusSpins: s } = this._mainModel.gamesList[this._gin];
          s != null &&
            t.bonusSpins != null &&
            ((s.remainingBonusSpins = t.bonusSpins.remainingBonusSpins),
            (s.statusCode = t.bonusSpins.statusCode),
            s.statusCode == I.STATUS_BONUS_ERROR &&
              Object.values(this._mainModel.gamesWithBonusesList).forEach(
                (l) => {
                  l.bonusSpins.remainingBonusSpins = 0;
                }
              ),
            this._mainModel.actions.updateGame(this._gin)),
            this._iframe &&
              this._iframe.contentWindow &&
              this.postMessage({ id: g.EVENT_FOR_GAME, data: t });
        }
    }
    [p.RESPONSE_RECEIVED](t) {
      this._isNoConnection ||
        (t.msg &&
          this._validMSGValues.indexOf(t.msg) == -1 &&
          this.fire(p.INVALID_GAME_RESPONSE_RECEIVED),
        t.command === I.COMMAND_LOGIN &&
          t.complex &&
          t.complex.Keno &&
          (this._recoveryGameTickets = t.complex.Keno[0].gameTickets),
        t.gameIdentificationNumber == this._gin &&
          (t.command == I.COMMAND_SUBSCRIBE &&
            (this._gameNumber = t.gameNumber),
          this._communicationProxy.isMessageFromInitialData(t) ||
            (t.balance !== void 0 &&
              t.balance !== null &&
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this.postMessage({ id: g.EVENT_FOR_GAME, data: t }))));
    }
    [p.FULLSCREEN_CHANGED](t) {
      this._isGameLoading ||
        this.postMessage({
          id: g.EVENT_FOR_GAME,
          data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
        });
    }
    [p.RESPONSIBLE_GAMING_STARTED]() {
      this.postMessage({
        id: g.EVENT_FOR_GAME,
        data: { command: "responsibleGaming" },
      });
    }
    [p.RESPONSIBLE_GAMING_ENDED]() {
      this.postMessage({
        id: g.EVENT_FOR_GAME,
        data: { command: "responsibleGamingComplete" },
      }),
        this._iframe.focus();
    }
    [p.REQUEST_TIMED_OUT](t) {
      t.gameIdentificationNumber == this._gin &&
        (this._communicationProxy.isMessageFromInitialData(t) ||
        !this._gameHasStarted
          ? this.onInitialDataFailed()
          : (this.sendNoConnectionToGame(),
            this.fire(p.GAME_REQUEST_TIMED_OUT)));
    }
    [p.SOCKET_CLOSED]() {
      this._gameHasStarted
        ? this.sendNoConnectionToGame()
        : this.onInitialDataFailed();
    }
    postMessage(t) {
      this._iframe.contentWindow.postMessage(t, "*");
    }
    updateStartMsg(t) {
      const { currentState: s } = this._startMsg.complex;
      switch ((t.state && (s.state = t.state), t.state)) {
        case "BET":
          {
            const { remaining: l, gameNumber: d, eventTimestamp: f } = t;
            (this._startMsg.gameNumber = d),
              (s.remaining = l),
              (s.gameTickets = []),
              (s.eventTimestamp = f),
              (s.winNumbers = []);
          }
          this._betEventDate = new Date();
          break;
        case "NMB":
          s.remaining = 0;
          break;
        case "DRAW":
          {
            const { winNumber: l } = t;
            s.winNumbers && (s.winNumbers = [...s.winNumbers, l]);
          }
          break;
        case "WIN":
          {
            const {
              winNumber: l,
              winTicketIdsPerLevel: d,
              loseTicketIds: f,
              ticketWinPerLevel: M,
              jackpotStatisticsPerLevel: R,
              jackpotLevels: y,
              balance: D,
              winAmount: v,
            } = t;
            (this._startMsg.balance = D),
              (this._startMsg.jackpotStatisticsPerLevel = R),
              (this._startMsg.jackpotLevels = y),
              (s.winNumber = l),
              (s.loseTicketIds = f),
              (s.ticketWinPerLevel = M),
              (s.winTicketIdsPerLevel = d),
              s.winNumbers &&
                s.winNumbers.length < 20 &&
                (s.winNumbers = [...s.winNumbers, l]),
              D && (this._mainModel.balance = D),
              v && (s.winAmount = v),
              (s.remaining = -1),
              (s.jackpotLevels = y);
          }
          break;
      }
    }
  };
  u(Ei, "IFRAME_LOADED_TIMEOUT", 30);
  let ks = Ei;
  const Mi = class Mi extends q.EventHandler {
    constructor(t, s, l, d) {
      super();
      u(this, "_gin");
      u(this, "_gameNumber", -1);
      u(this, "_iframe");
      u(this, "_communicationProxy");
      u(this, "_mainModel");
      u(this, "_fullscreen");
      u(this, "_boundMessageHandler");
      u(this, "_hideEventData", null);
      u(this, "_betEventDate");
      u(this, "_gameHasStarted", !1);
      u(this, "_isNoConnection", !1);
      u(this, "_startMsg");
      u(this, "_subscribeTime");
      u(this, "_currentState");
      u(this, "_recoveryGameTickets");
      u(this, "_iframeLoadedTimeout", -1);
      u(this, "_isGameLoading", !0);
      u(this, "_validMSGValues", [
        I.MSG_SUCCESS,
        X.REALITY_CHECK,
        X.TIME_PROXYMITY_ALERT,
        X.CREDIT_LEFT_ALERT,
        X.BET_LIMIT,
        X.LOSS_LIMIT,
        X.TIME_LIMIT,
        I.MSG_INSUFFICIENT_FUNDS,
      ]);
      (this._gin = t),
        (this._communicationProxy = s),
        (this._mainModel = l),
        (this._fullscreen = d),
        this.init();
    }
    init() {
      (this._iframeLoadedTimeout = setTimeout(() => {
        this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
      }, Mi.IFRAME_LOADED_TIMEOUT * 1e3)),
        (this._communicationProxy.onInitialDataReceived = (t) =>
          this.onInitialDataReceived(t)),
        (this._communicationProxy.onInitialDataFailed =
          this.onInitialDataFailed.bind(this)),
        (this._communicationProxy.onEndGameProcedureCompleted =
          this.onEndGameProcedureCompleted.bind(this)),
        (this._boundMessageHandler = (t) => this.onMessageReceived(t)),
        window.addEventListener("message", this._boundMessageHandler);
    }
    dispose() {
      super.dispose(),
        clearTimeout(this._iframeLoadedTimeout),
        window.removeEventListener("message", this._boundMessageHandler);
      try {
        (this._iframe.src = "about:blank"),
          this._iframe.contentWindow.document.write("");
      } catch {}
    }
    sendNoConnectionToGame() {
      (this._isNoConnection = !0),
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: { command: g.LOOSE_CONNECTION } },
          "*"
        );
    }
    sendStartCommandToGame() {
      if (
        ((this._gameHasStarted = !0),
        (this._startMsg.command = g.COMMAND_START),
        (this._startMsg.isFullscreen = this._fullscreen.isFullscreen),
        this._startMsg.complex.currentState.state === "BET")
      ) {
        const s = new Date().getTime() - this._betEventDate.getTime();
        (this._gameNumber = this._startMsg.gameNumber),
          (this._startMsg.complex.currentState.remaining -= s);
      }
      this._iframe.contentWindow.postMessage(
        { id: g.EVENT_FOR_GAME, data: this._startMsg },
        "*"
      ),
        (this._startMsg = null);
    }
    onEndGameProcedureCompleted() {
      this._mainModel.actions.updateGame(this._gin, {
        recovery: "no recovery",
      }),
        (this._mainModel.sharedBetIndex =
          this._hideEventData.data.sharedBetIndex),
        this._communicationProxy.dispose(),
        this._mainModel.isSingleGameMode || this.dispose(),
        this._mainModel.actions.endGame(this._hideEventData.data);
    }
    onInitialDataReceived(t) {
      (this._gameNumber = t.gameNumber),
        (this._startMsg = {}),
        (this._startMsg.complex = t.subscribe),
        (this._startMsg.gameNumber = t.gameNumber),
        (this._startMsg.iData = {
          sharedDenominationIndex: this._mainModel.sharedDenominationIndex,
          sharedBetIndex: this._mainModel.sharedBetIndex,
          ...this._mainModel.gamesList[this._gin],
        });
      const s = this._mainModel.login;
      (this._startMsg.complex.currentState.tickets = {}),
        this._recoveryGameTickets
          ? (this._startMsg.complex.currentState.tickets =
              this._recoveryGameTickets)
          : this._gameNumber === s.complex.LottoExpress[0].gameNumber &&
            (this._startMsg.complex.currentState.tickets =
              s.complex.LottoExpress[0].tickets),
        this._startMsg.complex.currentState.state !== void 0 &&
          this._startMsg.complex.currentState.state === "BET" &&
          (this._betEventDate = new Date()),
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              balance: this._mainModel.balance,
              language: this._mainModel.language,
              settings: t.settings,
              complex: this._startMsg.complex,
              command: g.COMMAND_SHOW,
              isFullscreen: this._fullscreen.isFullscreen,
              isIntegratedInNewPortal: !0,
              bets: null,
              looseConnection: !1,
              iData: {
                sharedDenominationIndex:
                  this._mainModel.sharedDenominationIndex,
                sharedBetIndex: this._mainModel.sharedBetIndex,
                ...this._mainModel.gamesList[this._gin],
                jackpotGameType:
                  this._mainModel.gamesList[this._gin].mappedJackpotGameType,
              },
              currency: this._mainModel.login.currency,
              currencyISO: this._mainModel.login.currency,
              showRtp: this._mainModel.login.showRtp,
              autoplayLimit: this._mainModel.login.autoplayLimit,
              minimumSpinTime: this._mainModel.login.minimumSpinTime || 0,
              sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
              doesOperatorAddWinToBalanceDuringBonusSpins: !0,
              totalBet: 0,
              totalWin: 0,
              currencyInfo: G.getCurrencyInfo(this._mainModel.login.currency),
              portalOptions: this._mainModel.actions.getPortalOptions(),
              login: this._mainModel.login,
              parametersWhichDoNotAffectGameplay:
                this._mainModel.options.parametersWhichDoNotAffectGameplay,
            },
          },
          "*"
        );
    }
    onInitialDataFailed() {
      this._mainModel.actions.endGame(null, !0),
        this._communicationProxy.dispose(),
        this.dispose();
    }
    onMessageReceived(t) {
      t.data.gin != this._gin ||
        t.data.command == "com.egt-bg.launchGame" ||
        (t.data.event == g.IFRAME_LOADED
          ? (clearTimeout(this._iframeLoadedTimeout),
            (this._iframe = document.getElementById(`Game${this._gin}`)),
            this._communicationProxy.requestInitialData(this._gin),
            (this._subscribeTime = Date.now()))
          : t.data.event == g.HIDE_GAME
          ? ((this._hideEventData = t.data.data),
            this._communicationProxy.endGame())
          : t.data.event == g.INTEGRATED_PROGRESS
          ? this._mainModel.actions.gameLoadingProgress(
              Math.floor(t.data.data.progress * 100)
            )
          : t.data.event == g.COMPLETE_INTEGRATION
          ? ((this._isGameLoading = !1), this.sendStartCommandToGame())
          : t.data.event == g.FAIL_INTEGRATION
          ? this.onInitialDataFailed()
          : t.data.event == "history"
          ? this._communicationProxy.requestHistory(t.data.gameNumber)
          : t.data.event == "statistics"
          ? this._communicationProxy.requestStatistics(t.data.gameNumber)
          : t.data.event == g.REQUEST_FULLSCREEN_WANTED
          ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
          : t.data.event == g.CANCEL_FULLSCREEN_WANTED
          ? this.fire(p.CANCEL_FULLSCREEN_WANTED)
          : t.data.event == g.SHOW_POPUP
          ? this._mainModel.actions.setPopUpType(
              t.data.data.popUpType,
              t.data.data.popUpOptions
            )
          : t.data.event == g.HIDE_LOADER
          ? this._mainModel.actions.gameLoadingComplete()
          : t.data.event == "GAEvent" ||
            (t.data.bet != null &&
              ((this._mainModel.balance -= t.data.bet),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this._communicationProxy.requestBet(
              t.data.data,
              this._gameNumber
            )));
    }
    [p.FULLSCREEN_CHANGED](t) {
      this._isGameLoading ||
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
          },
          "*"
        );
    }
    [p.EVENT_RECEIVED](t) {
      if (
        !this._isNoConnection &&
        (this._gameHasStarted &&
          t.balance !== null &&
          t.balance !== void 0 &&
          this._iframe.contentWindow.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: { command: "balance", balance: t.balance },
            },
            "*"
          ),
        t.gameIdentificationNumber == this._gin || $e.isJackpotFeedEvent(t))
      )
        if (this._startMsg) this.updateStartMsg(t);
        else {
          t.state == "BET" &&
            ((this._betEventDate = new Date()),
            (this._gameNumber = t.gameNumber)),
            isNaN(t.balance) ||
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance));
          const { bonusSpins: s } = this._mainModel.gamesList[this._gin];
          s != null &&
            t.bonusSpins != null &&
            ((s.remainingBonusSpins = t.bonusSpins.remainingBonusSpins),
            (s.statusCode = t.bonusSpins.statusCode),
            s.statusCode == I.STATUS_BONUS_ERROR &&
              Object.values(this._mainModel.gamesWithBonusesList).forEach(
                (l) => {
                  l.bonusSpins.remainingBonusSpins = 0;
                }
              ),
            this._mainModel.actions.updateGame(this._gin)),
            this._iframe &&
              this._iframe.contentWindow &&
              this._iframe.contentWindow.postMessage(
                { id: g.EVENT_FOR_GAME, data: t },
                "*"
              );
        }
    }
    [p.RESPONSE_RECEIVED](t) {
      this._isNoConnection ||
        (t.msg &&
          this._validMSGValues.indexOf(t.msg) == -1 &&
          this.fire(p.INVALID_GAME_RESPONSE_RECEIVED),
        t.command === I.COMMAND_LOGIN &&
          t.complex &&
          t.complex.LottoExpress &&
          (this._recoveryGameTickets = t.complex.LottoExpress[0].tickets),
        t.gameIdentificationNumber == this._gin &&
          (t.command == I.COMMAND_SUBSCRIBE &&
            (this._gameNumber = t.gameNumber),
          this._communicationProxy.isMessageFromInitialData(t) ||
            (t.balance !== void 0 &&
              t.balance !== null &&
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this._iframe.contentWindow.postMessage(
              { id: g.EVENT_FOR_GAME, data: t },
              "*"
            ))));
    }
    [p.RESPONSIBLE_GAMING_STARTED]() {
      this._iframe.contentWindow.postMessage(
        { id: g.EVENT_FOR_GAME, data: { command: "responsibleGaming" } },
        "*"
      );
    }
    [p.RESPONSIBLE_GAMING_ENDED]() {
      this._iframe.contentWindow.postMessage(
        {
          id: g.EVENT_FOR_GAME,
          data: { command: "responsibleGamingComplete" },
        },
        "*"
      ),
        this._iframe.focus();
    }
    [p.REQUEST_TIMED_OUT](t) {
      t.gameIdentificationNumber == this._gin &&
        (this._communicationProxy.isMessageFromInitialData(t) ||
        !this._gameHasStarted
          ? this.onInitialDataFailed()
          : (this.sendNoConnectionToGame(),
            this.fire(p.GAME_REQUEST_TIMED_OUT)));
    }
    [p.SOCKET_CLOSED]() {
      this._gameHasStarted
        ? this.sendNoConnectionToGame()
        : this.onInitialDataFailed();
    }
    updateStartMsg(t) {
      const { currentState: s } = this._startMsg.complex;
      switch ((t.state && (s.state = t.state), t.state)) {
        case "BET":
          {
            const { remaining: l, gameNumber: d, eventTimestamp: f } = t;
            (this._startMsg.gameNumber = d),
              (s.remaining = l),
              (s.tickets = {}),
              (s.eventTimestamp = f);
          }
          this._betEventDate = new Date();
          break;
        case "NMB":
          s.remaining = 0;
          break;
        case "DRAW":
          {
            const { winNumber: l } = t;
            s.winNumbers && (s.winNumbers = [...s.winNumbers, l]);
          }
          break;
        case "WIN":
          {
            const {
              winNumber: l,
              winTicketIdsPerLevel: d,
              loseTicketIds: f,
              ticketWinPerLevel: M,
              jackpotStatisticsPerLevel: R,
              jackpotLevels: y,
              balance: D,
              extraBall: v,
            } = t;
            (this._startMsg.balance = D),
              (this._startMsg.jackpotStatisticsPerLevel = R),
              (this._startMsg.jackpotLevels = y),
              (s.winNumber = l),
              (s.loseTicketIds = f),
              (s.ticketWinPerLevel = M),
              (s.winTicketIdsPerLevel = d),
              s.winNumbers &&
                (this._startMsg.complex.currentState.winNumbers = [
                  ...s.winNumbers,
                  l,
                ]),
              D && (this._mainModel.balance = D),
              v && (s.extraBall = v),
              (s.remaining = -1),
              (s.jackpotLevels = y);
          }
          break;
      }
    }
  };
  u(Mi, "IFRAME_LOADED_TIMEOUT", 20);
  let Ws = Mi;
  const Si = class Si extends q.EventHandler {
    constructor(t, s, l, d, f) {
      super();
      u(this, "_gin");
      u(this, "_gameNumber", -1);
      u(this, "_iframe");
      u(this, "_communicationProxy");
      u(this, "_mainModel");
      u(this, "_fullscreen");
      u(this, "_gaManager");
      u(this, "_boundMessageHandler");
      u(this, "_hideEventData", null);
      u(this, "_betEventDate");
      u(this, "_gameHasStarted", !1);
      u(this, "_isNoConnection", !1);
      u(this, "_startMsg");
      u(this, "_subscribeTime");
      u(this, "_currentState");
      u(this, "_hasMaxCap", !1);
      u(this, "_iframeLoadedTimeout", -1);
      u(this, "_isGameLoading", !0);
      u(this, "_validMSGValues", [
        I.MSG_SUCCESS,
        I.MSG_FAILURE,
        X.REALITY_CHECK,
        X.TIME_PROXYMITY_ALERT,
        X.CREDIT_LEFT_ALERT,
        X.BET_LIMIT,
        X.LOSS_LIMIT,
        X.TIME_LIMIT,
        I.MSG_INSUFFICIENT_FUNDS,
      ]);
      (this._gin = t),
        (this._communicationProxy = s),
        (this._mainModel = l),
        (this._fullscreen = d),
        (this._gaManager = f),
        this.init();
    }
    init() {
      (this._iframeLoadedTimeout = setTimeout(() => {
        this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
      }, Si.IFRAME_LOADED_TIMEOUT * 1e3)),
        (this._communicationProxy.onInitialDataReceived = (t) =>
          this.onInitialDataReceived(t)),
        (this._communicationProxy.onInitialDataFailed =
          this.onInitialDataFailed.bind(this)),
        (this._communicationProxy.onEndGameProcedureCompleted =
          this.onEndGameProcedureCompleted.bind(this)),
        (this._boundMessageHandler = (t) => this.onMessageReceived(t)),
        window.addEventListener("message", this._boundMessageHandler),
        (this._hasMaxCap = Object.values(this._mainModel.gamesList).some(
          (t) => "pendingWinAmount" in t
        ));
    }
    dispose() {
      super.dispose(),
        clearTimeout(this._iframeLoadedTimeout),
        window.removeEventListener("message", this._boundMessageHandler);
      try {
        (this._iframe.src = "about:blank"),
          this._iframe.contentWindow.document.write("");
      } catch {}
    }
    sendNoConnectionToGame() {
      (this._isNoConnection = !0),
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: { command: g.LOOSE_CONNECTION } },
          "*"
        );
    }
    sendStartCommandToGame() {
      if (
        ((this._gameHasStarted = !0),
        (this._startMsg.command = g.COMMAND_START),
        (this._startMsg.isFullscreen = this._fullscreen.isFullscreen),
        this._startMsg.complex.currentState.state === "BET")
      ) {
        const s = new Date().getTime() - this._betEventDate.getTime();
        this._startMsg.complex.currentState.remaining -= s;
      }
      this._iframe.contentWindow.postMessage(
        { id: g.EVENT_FOR_GAME, data: this._startMsg },
        "*"
      ),
        (this._startMsg = null);
    }
    onEndGameProcedureCompleted() {
      this._mainModel.actions.updateGame(this._gin, {
        recovery: "no recovery",
      }),
        (this._mainModel.sharedBetIndex =
          this._hideEventData.data.sharedBetIndex),
        (this._mainModel.sharedDenominationIndex =
          this._hideEventData.data.sharedDenominationIndex),
        this._communicationProxy.dispose(),
        this._mainModel.isSingleGameMode || this.dispose(),
        this._mainModel.actions.endGame(this._hideEventData.data);
    }
    onInitialDataReceived(t) {
      const s = this._mainModel.promoModes.includes(
        this._mainModel.gamesList[this._gin].promoGameType
      )
        ? this._mainModel.gamesList[this._gin].promoGameType
        : null;
      (this._gameNumber = t.subscribe.gameNumber),
        (this._startMsg = {}),
        (this._startMsg.complex = t.subscribe),
        (this._startMsg.gameNumber = t.gameNumber),
        (this._startMsg.settings = t.settings),
        (this._startMsg.iData = {
          sharedDenominationIndex: this._mainModel.sharedDenominationIndex,
          sharedBetIndex: this._mainModel.sharedBetIndex,
          ...this._mainModel.gamesList[this._gin],
        }),
        this._startMsg.complex.currentState.state !== void 0 &&
          this._startMsg.complex.currentState.state === "BET" &&
          (this._betEventDate = new Date()),
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: {
              balance: this._mainModel.balance,
              language: this._mainModel.language,
              settings: t.settings,
              complex: t.subscribe,
              command: g.COMMAND_SHOW,
              isFullscreen: this._fullscreen.isFullscreen,
              isIntegratedInNewPortal: !0,
              bets: null,
              looseConnection: !1,
              iData: {
                sharedDenominationIndex:
                  this._mainModel.sharedDenominationIndex,
                sharedBetIndex: this._mainModel.sharedBetIndex,
                ...this._mainModel.gamesList[this._gin],
                jackpotGameType:
                  this._mainModel.gamesList[this._gin].mappedJackpotGameType,
              },
              currency: this._mainModel.login.currency,
              currencyISO: this._mainModel.login.currency,
              showRtp: this._mainModel.login.showRtp,
              autoplayLimit: this._mainModel.login.autoplayLimit,
              minimumSpinTime: this._mainModel.login.minimumSpinTime || 0,
              sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
              doesOperatorAddWinToBalanceDuringBonusSpins: !0,
              shouldHideQBets: this._mainModel.options.shouldHideQBets,
              totalBet: 0,
              totalWin: 0,
              currencyInfo: G.getCurrencyInfo(this._mainModel.login.currency),
              portalOptions: this._mainModel.actions.getPortalOptions(),
              login: this._mainModel.login,
              parametersWhichDoNotAffectGameplay:
                this._mainModel.options.parametersWhichDoNotAffectGameplay,
              shouldShowPercentageInRTPSentenceInHelp:
                this._mainModel.options.shouldShowPercentageInRTPSentenceInHelp,
              shouldShowUTCTime: this._mainModel.options.shouldShowUTCTime,
              shouldShowAdditionalWin: this._hasMaxCap,
              promoMode: s,
            },
          },
          "*"
        );
    }
    onInitialDataFailed() {
      this._mainModel.actions.endGame(null, !0),
        this._communicationProxy.dispose(),
        this.dispose();
    }
    onMessageReceived(t) {
      t.data.gin != this._gin ||
        t.data.command == "com.egt-bg.launchGame" ||
        (t.data.event == g.IFRAME_LOADED
          ? (clearTimeout(this._iframeLoadedTimeout),
            (this._iframe = document.getElementById(`Game${this._gin}`)),
            this._communicationProxy.requestInitialData(this._gin),
            (this._subscribeTime = Date.now()))
          : t.data.event == g.HIDE_GAME
          ? ((this._hideEventData = t.data.data),
            this._communicationProxy.endGame())
          : t.data.event == g.INTEGRATED_PROGRESS
          ? this._mainModel.actions.gameLoadingProgress(
              Math.floor(t.data.data.progress * 100)
            )
          : t.data.event == g.COMPLETE_INTEGRATION
          ? ((this._isGameLoading = !1), this.sendStartCommandToGame())
          : t.data.event == g.FAIL_INTEGRATION
          ? this.onInitialDataFailed()
          : t.data.event == "avatar"
          ? this._communicationProxy.requestAvatar(t.data.data)
          : t.data.event == "history"
          ? this._communicationProxy.requestHistory(t.data.data)
          : t.data.event == "statistics"
          ? this._communicationProxy.requestStatistics(
              t.data.gameNumber,
              t.data.data
            )
          : t.data.event == g.REQUEST_FULLSCREEN_WANTED
          ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
          : t.data.event == g.CANCEL_FULLSCREEN_WANTED
          ? this.fire(p.CANCEL_FULLSCREEN_WANTED)
          : t.data.event == g.HIDE_LOADER
          ? this._mainModel.actions.gameLoadingComplete()
          : t.data.event == "GAEvent"
          ? this._gaManager.sendNonSlotEvent(t.data.data.eventName)
          : (t.data.event === "bet" || t.data.event === "jackpotBet") &&
            (t.data.bet != null &&
              ((this._mainModel.balance -= t.data.bet),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this._communicationProxy.requestBet(
              t.data.data,
              this._gameNumber
            )));
    }
    [p.EVENT_RECEIVED](t) {
      if (
        !this._isNoConnection &&
        (this._gameHasStarted &&
          t.balance !== null &&
          t.balance !== void 0 &&
          this._iframe.contentWindow.postMessage(
            {
              id: g.EVENT_FOR_GAME,
              data: { command: "balance", balance: t.balance },
            },
            "*"
          ),
        t.gameIdentificationNumber == this._gin || $e.isJackpotFeedEvent(t))
      )
        if (this._startMsg) this.updateStartMsg(t);
        else {
          t.state == "BET" &&
            ((this._betEventDate = new Date()),
            (this._gameNumber = t.gameNumber)),
            isNaN(t.balance) ||
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance));
          const { bonusSpins: s } = this._mainModel.gamesList[this._gin];
          s != null &&
            t.bonusSpins != null &&
            ((s.remainingBonusSpins = t.bonusSpins.remainingBonusSpins),
            (s.statusCode = t.bonusSpins.statusCode),
            s.statusCode == I.STATUS_BONUS_ERROR &&
              Object.values(this._mainModel.gamesWithBonusesList).forEach(
                (l) => {
                  l.bonusSpins.remainingBonusSpins = 0;
                }
              ),
            this._mainModel.actions.updateGame(this._gin)),
            this._iframe &&
              this._iframe.contentWindow &&
              this._iframe.contentWindow.postMessage(
                { id: g.EVENT_FOR_GAME, data: t },
                "*"
              );
        }
    }
    [p.RESPONSE_RECEIVED](t) {
      this._isNoConnection ||
        (t.msg &&
          this._validMSGValues.indexOf(t.msg) === -1 &&
          ((t.msg === I.MSG_FAILURE && t.command === I.COMMAND_BET) ||
            this.fire(p.INVALID_GAME_RESPONSE_RECEIVED)),
        t.gameIdentificationNumber == this._gin &&
          (t.command == I.COMMAND_SUBSCRIBE &&
            (this._gameNumber = t.gameNumber),
          this._communicationProxy.isMessageFromInitialData(t) ||
            (t.balance !== void 0 &&
              t.balance !== null &&
              ((this._mainModel.balance = t.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this._iframe.contentWindow.postMessage(
              { id: g.EVENT_FOR_GAME, data: t },
              "*"
            ))));
    }
    [p.FULLSCREEN_CHANGED](t) {
      this._isGameLoading ||
        this._iframe.contentWindow.postMessage(
          {
            id: g.EVENT_FOR_GAME,
            data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
          },
          "*"
        );
    }
    [p.RESPONSIBLE_GAMING_STARTED]() {
      this._iframe.contentWindow.postMessage(
        { id: g.EVENT_FOR_GAME, data: { command: "responsibleGaming" } },
        "*"
      );
    }
    [p.RESPONSIBLE_GAMING_ENDED]() {
      this._iframe.contentWindow.postMessage(
        {
          id: g.EVENT_FOR_GAME,
          data: { command: "responsibleGamingComplete" },
        },
        "*"
      ),
        this._iframe.focus();
    }
    [p.REQUEST_TIMED_OUT](t) {
      t.gameIdentificationNumber == this._gin &&
        (this._communicationProxy.isMessageFromInitialData(t) ||
        !this._gameHasStarted
          ? this.onInitialDataFailed()
          : (this.sendNoConnectionToGame(),
            this.fire(p.GAME_REQUEST_TIMED_OUT)));
    }
    [p.SOCKET_CLOSED]() {
      this._gameHasStarted
        ? this.sendNoConnectionToGame()
        : this.onInitialDataFailed();
    }
    updateStartMsg(t) {
      const { currentState: s } = this._startMsg.complex,
        { betInterval: l } = this._startMsg.settings;
      if (t.state === "BET") {
        const {
          remaining: d,
          gameNumber: f,
          eventTimestamp: M,
          sideBetCoefs: R,
        } = t;
        (this._gameNumber = f),
          (this._startMsg.gameNumber = f),
          (s.remaining = l),
          (s.sideBetCoefs = R),
          (s.eventTimestamp = M),
          (this._betEventDate = new Date()),
          (s.state = t.state);
      } else if (t.state === "NMB") (s.remaining = 0), (s.state = t.state);
      else if (t.state === "END") {
        const {
          winningSideBetId: d,
          hash: f,
          winAmount: M,
          wins: R,
          coefficient: y,
        } = t;
        (s.winningSideBetId = d),
          (s.hash = f),
          (s.coefficient = y),
          (s.winAmount = M),
          (s.wins = R),
          (s.state = t.state);
      } else if (t.state === "IDLE") {
        const { remaining: d } = t;
        (s.remaining = d), (s.state = t.state);
      }
    }
  };
  u(Si, "IFRAME_LOADED_TIMEOUT", 30);
  let Hs = Si;
  const ln = class ln extends _i {
    async onMessageReceived(a) {
      if (a.data.gin != this._gin || a.data.command == "com.egt-bg.launchGame")
        return;
      const t = [
        g.AUDIO_TOGGLE,
        g.ROUND_START,
        g.ROUND_END,
        g.STAKE_UPDATE,
        g.WIN_UPDATE,
        g.INSUFFICIENT_BALANCE,
        g.NO_CONNECTION_ERROR,
      ];
      a.data.event == g.IFRAME_LOADED
        ? (clearTimeout(this._iframeLoadedTimeout),
          (this._iframe = document.getElementById(`Game${this._gin}`)),
          this._communicationProxy.requestInitialData(this._gin))
        : a.data.event == g.HIDE_GAME
        ? ((this._hideEventData = a.data.data),
          this._communicationProxy.endGame())
        : a.data.event == g.INTEGRATED_PROGRESS
        ? (this.fire(p.INTEGRATED_PROGRESS, a.data),
          this._mainModel.actions.gameLoadingProgress(
            Math.floor(a.data.data.progress * 100)
          ))
        : a.data.event == g.COMPLETE_INTEGRATION
        ? ((this._hasResourcesLoaded = !0),
          this._isSingleCodeGame
            ? this._hasLoadingVideoEnded && this.sendStartCommandToGame()
            : (this._mainModel.actions.gameLoadingComplete(),
              (this._isGameReady = !0),
              (this._gameHasStarted = !0),
              this.sendPendingPostMessages(),
              this.sendStartCommandToGame()))
        : a.data.event == g.GAME_READY
        ? (this._mainModel.actions.gameLoadingComplete(),
          (this._isGameReady = !0),
          this.sendPendingPostMessages(),
          this.fire(p.GAME_READY))
        : a.data.event == g.FAIL_INTEGRATION
        ? this.onInitialDataFailed()
        : a.data.event == g.REQUEST_FULLSCREEN_WANTED
        ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
        : a.data.event == g.CANCEL_FULLSCREEN_WANTED
        ? this.fire(p.CANCEL_FULLSCREEN_WANTED)
        : a.data.event == g.SHOW_POPUP
        ? this._mainModel.actions.setPopUpType(
            a.data.data.popUpType,
            a.data.data.popUpOptions
          )
        : t.indexOf(a.data.event) !== -1
        ? this.fire(p.ENGINE_EVENT_RECEIVED, a.data)
        : a.data.event == "GAEvent"
        ? this._gaManager.sendSlotEvent(
            a.data.data.eventName,
            a.data.data.params
          )
        : a.data.event === "collect"
        ? this._communicationProxy.requestCollect(this._gameNumber)
        : a.data.event === "gamble"
        ? this._communicationProxy.requestGamble(a.data.data, this._gameNumber)
        : a.data.event === "bonusBet"
        ? this._communicationProxy.requestBonusBet(
            a.data.data,
            this._gameNumber
          )
        : a.data.event === "ticket"
        ? this._communicationProxy.requestTickets(a.data.data, this._gameNumber)
        : a.data.event === "refuse"
        ? this._communicationProxy.requestRefuse(this._gameNumber)
        : a.data.event === "wild"
        ? this._communicationProxy.requestWildBall(
            a.data.data,
            this._gameNumber
          )
        : a.data.event === "extra"
        ? this._communicationProxy.requestExtraBall(
            a.data.data,
            this._gameNumber
          )
        : a.data.event === "bet"
        ? (a.data.bet != null &&
            ((this._mainModel.balance -= a.data.bet),
            this._mainModel.actions.updateBalance(this._mainModel.balance)),
          this._communicationProxy.requestBet(a.data.data, this._gameNumber))
        : a.data.event === "jackpotBet"
        ? this._communicationProxy.requestJackpotCardsBet(
            a.data.data,
            this._gameNumber
          )
        : a.data.event === "betCustomResult"
        ? this._communicationProxy.requestBetSetResult(a.data.data)
        : a.data.event === "extraBallCustomResult"
        ? this._communicationProxy.requestExtraBallSetResult(a.data.data)
        : a.data.event === "bonusGameCustomResult" &&
          this._communicationProxy.requestBonusGameSetResult(a.data.data);
    }
    [p.RESPONSE_RECEIVED](a) {
      this._isNoConnection ||
        (a.msg &&
          this._validMSGValues.indexOf(a.msg) == -1 &&
          this.fire(p.INVALID_GAME_RESPONSE_RECEIVED),
        a.gameIdentificationNumber == this._gin &&
          (a.command != I.COMMAND_EVENT &&
            a.complex.gameCommand !== ln.EXTRA_BALL_SET_RESULT_COMMAND &&
            a.complex.gameCommand !== ln.BONUS_GAME_SET_RESULT_COMMAND &&
            (this._gameNumber = a.gameNumber),
          this._communicationProxy.isMessageFromInitialData(a) ||
            (a.balance != null &&
              ((this._mainModel.balance = a.balance),
              this._mainModel.actions.updateBalance(this._mainModel.balance)),
            this.handleBonusSpins(a),
            this.handleMysteryWin(a),
            this.postMessage(
              {
                id: g.EVENT_FOR_GAME,
                data: { balance: this._mainModel.balance, ...a },
              },
              !1
            ))));
    }
  };
  u(ln, "EXTRA_BALL_SET_RESULT_COMMAND", "extraBallSetResult"),
    u(ln, "BONUS_GAME_SET_RESULT_COMMAND", "setBonusChoice");
  let Vs = ln;
  class Yh {
    constructor() {
      u(this, "_events");
      this._events = [];
    }
    reset() {
      this._events = [];
    }
    enqueue(a) {
      this._events.push(a);
    }
    dequeue() {
      return this._events.shift();
    }
    size() {
      return this._events.length;
    }
  }
  const cn = class cn extends q.EventHandler {
    constructor(t, s, l, d, f) {
      super();
      u(this, "_gin");
      u(this, "_iframe");
      u(this, "_mainModel");
      u(this, "_fullscreen");
      u(this, "_hideEventData", null);
      u(this, "_boundMessageHandler");
      u(this, "_communicationProxy");
      u(this, "_gameHasStarted");
      u(this, "_showIsSent");
      u(this, "_eventQueue");
      u(this, "_isNoConnection");
      u(this, "_sessionManager");
      u(this, "_iframeLoadedTimeout");
      (this._gin = t),
        (this._mainModel = s),
        (this._fullscreen = l),
        (this._sessionManager = d),
        (this._communicationProxy = f),
        (this._gameHasStarted = !1),
        (this._showIsSent = !1),
        (this._eventQueue = new Yh()),
        this.init();
    }
    [p.EVENT_RECEIVED](t) {
      if (!this._showIsSent && !this.isRemoteJackpotStatsEvent(t)) {
        (t.enqueueTimestamp = Date.now()), this._eventQueue.enqueue(t);
        return;
      }
      if (t.command === "event" && t.complex) this.sendMessageToGame(t);
      else if (t.command === "forward") {
        const s = {
          command: I.COMMAND_EVENT,
          msg: t.msg,
          eventTimestamp: t.eventTimestamp,
          messageId: t.messageId,
          ...t.payload,
        };
        t.dequeueDelay && (s.dequeueDelay = t.dequeueDelay),
          this.sendMessageToGame(s);
      } else t.balance && t.msg === "success" && this.sendMessageToGame(t);
    }
    [p.RESPONSE_RECEIVED](t) {
      if (t.command == "forward") this.sendMessageToGame(t.payload);
      else if (t.command == "play_jackpot") {
        const s = {
          ...t,
          command: I.COMMAND_BET,
          state: t.state,
          gin: t.gin,
          complex: {
            ...t.complex,
            gameCommand: "PLAY_JACKPOT",
            card: this._mainModel.hasRemoteJackpots
              ? 11 + t.complex.card * 13
              : t.complex.card,
          },
          winAmount: t.complex.winAmount,
        };
        this.sendMessageToGame(s);
      }
    }
    [p.REQUEST_TIMED_OUT](t) {
      this._communicationProxy.isMessageFromInitialData(t) ||
      this._gameHasStarted
        ? this.onInitialDataFailed()
        : (this.sendNoConnectionToGame(), this.fire(p.GAME_REQUEST_TIMED_OUT));
    }
    [p.SOCKET_CLOSED]() {
      this._gameHasStarted
        ? this.sendNoConnectionToGame()
        : this.onInitialDataFailed();
    }
    sendNoConnectionToGame() {
      (this._isNoConnection = !0),
        this._iframe &&
          this._iframe.contentWindow &&
          this._iframe.contentWindow.postMessage(
            { id: g.EVENT_FOR_GAME, data: { command: g.LOOSE_CONNECTION } },
            "*"
          ),
        this.sendMessageToGame({ command: g.LOOSE_CONNECTION });
    }
    init() {
      (this._communicationProxy.onInitialDataReceived =
        this.onInitialDataReceived.bind(this)),
        (this._communicationProxy.onInitialDataFailed =
          this.onInitialDataFailed.bind(this)),
        (this._communicationProxy.onEndGameProcedureCompleted =
          this.onEndGameProcedureCompleted.bind(this)),
        (this._iframeLoadedTimeout = setTimeout(() => {
          this.fire(p.IFRAME_LOADING_TIMED_OUT), this.onInitialDataFailed();
        }, cn.IFRAME_LOADED_TIMEOUT * 1e3)),
        (this._boundMessageHandler = this.onMessageReceived.bind(this)),
        window.addEventListener("message", this._boundMessageHandler);
    }
    onMessageReceived(t) {
      t.data.gin != this._gin ||
        t.data.command == "com.egt-bg.launchGame" ||
        (console.warn("[THIRD PARTY GAME PROXY] onMessageReceived", t.data),
        t.data.event == g.IFRAME_LOADED
          ? (clearTimeout(this._iframeLoadedTimeout),
            (this._iframe = document.getElementById(`Game${this._gin}`)),
            this._communicationProxy.requestInitialData(this._gin))
          : t.data.event == g.HIDE_GAME
          ? ((this._hideEventData = t.data.data),
            this._communicationProxy.endGame())
          : t.data.event == g.INTEGRATED_PROGRESS
          ? this._mainModel.actions.gameLoadingProgress(
              Math.floor(t.data.data.progress * 100)
            )
          : t.data.event == g.COMPLETE_INTEGRATION
          ? this.sendStartCommandToGame()
          : t.data.event == g.HIDE_LOADER
          ? this._mainModel.actions.gameLoadingComplete()
          : t.data.event == g.FAIL_INTEGRATION
          ? this.onInitialDataFailed()
          : t.data.event == g.REQUEST_FULLSCREEN_WANTED
          ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
          : t.data.event == g.CANCEL_FULLSCREEN_WANTED
          ? this.fire(p.CANCEL_FULLSCREEN_WANTED)
          : t.data.event == "requestJackpotCard"
          ? this._communicationProxy.handleJackpotCardRequest(t.data.data)
          : t.data.event == cn.SEND_TO_SERVER_COMMAND
          ? this._communicationProxy.handleSendToServer(t.data.data)
          : t.data.event == "bonusOperation" &&
            this.handleBonusOperation(t.data.data));
    }
    async handleBonusOperation({
      bonusIds: t,
      shouldDecline: s,
      shouldPlayNow: l,
    }) {
      const f = {
        command: "bonusRequestOutcome",
        isSuccessful: await this._communicationProxy.handleBonusOperation(
          t,
          s,
          l
        ),
        bonusIds: t,
        shouldDecline: s,
        shouldPlayNow: l,
      };
      this._iframe.contentWindow.postMessage(
        { id: g.EVENT_FOR_GAME, data: f },
        "*"
      );
    }
    dispose() {
      super.dispose(),
        clearTimeout(this._iframeLoadedTimeout),
        window.removeEventListener("message", this._boundMessageHandler);
      try {
        (this._iframe.src = "about:blank"),
          this._iframe.contentWindow.document.write("");
      } catch {}
    }
    sendMessageToGame(t) {
      this._iframe &&
        this._iframe.contentWindow &&
        this._iframe.contentWindow.postMessage(
          { data: t, id: g.EVENT_FOR_GAME },
          "*"
        );
    }
    onInitialDataFailed() {
      this._mainModel.actions.endGame(null, !0), this.dispose();
    }
    onInitialDataReceived(t) {
      const s = this.getShowEvent(t);
      for (
        this.sendMessageToGame(s), this._showIsSent = !0;
        this._eventQueue.size() > 0;

      ) {
        const l = this._eventQueue.dequeue();
        (l.dequeueDelay = Date.now() - l.enqueueTimestamp),
          this.fire(p.EVENT_RECEIVED, l);
      }
    }
    isRemoteJackpotStatsEvent(t) {
      return !!(
        this._mainModel.hasRemoteJackpots &&
        t.command === "event" &&
        t.complex &&
        t.complex.jackpotId
      );
    }
    sendStartCommandToGame() {
      (this._gameHasStarted = !0),
        this._iframe.contentWindow.postMessage(
          { id: g.EVENT_FOR_GAME, data: { command: g.COMMAND_START } },
          "*"
        );
    }
    onEndGameProcedureCompleted() {
      (this._mainModel.sharedBetIndex = this._hideEventData.sharedBetIndex),
        (this._mainModel.sharedDenominationIndex =
          this._hideEventData.sharedDenominationIndex),
        (this._mainModel.balance = this._hideEventData.balance),
        this._mainModel.actions.updateBalance(this._mainModel.balance),
        this._mainModel.actions.endGame(this._hideEventData),
        this._communicationProxy.dispose(),
        this._mainModel.isSingleGameMode || this.dispose();
    }
    [p.FULLSCREEN_CHANGED](t) {
      this._iframe.contentWindow.postMessage(
        {
          id: g.EVENT_FOR_GAME,
          data: { command: g.FULLSCREEN_CHANGED, isFullscreen: t },
        },
        "*"
      );
    }
    adaptJackpotSettings(t, s) {
      const l = t[s];
      return (l.jackpot = t.jackpot), l;
    }
    adaptJackpotState(t) {
      return (
        Array.isArray(t) && (t = t.reduce((l, d) => Object.assign(l, d))),
        Object.entries(t)
          .map(([l, d]) => ({ jackpotId: l, ...d }))
          .find(
            (l) => l.jackpotType === "MLM" || l.jackpotId === "jackpotCards"
          )
      );
    }
    adaptJackpotGameState(t, s) {
      const l = t[s],
        d = {};
      return (
        Object.entries(l).forEach(([f, M]) => {
          const R = 11 + Number(M) * 13;
          d[f] = R;
        }),
        d
      );
    }
    getShowEvent(t) {
      var D, v, k, $, se;
      const s = G.getCurrencyInfo(this._mainModel.login.currency),
        l =
          t.command === I.COMMAND_SUBSCRIBE_REMOTE_GAME
            ? this._mainModel.balance
            : t.balance,
        { tcpProtocol: d, tcpPort: f } = this._mainModel.options,
        M = this._mainModel.apiRoot;
      if (this._mainModel.hasRemoteJackpots) {
        const le =
          (D = t.states.jackpotState) == null ? void 0 : D.jackpotState;
        le &&
          ((t.states.jackpotState.jackpotState = this.adaptJackpotState(le)),
          delete t.states.jackpotState.jackpotState.winLevel,
          delete t.states.jackpotState.jackpotState.screenName,
          delete t.states.jackpotState.jackpotState.winAmount);
        const ie =
          (k = (v = t.states.jackpotState) == null ? void 0 : v.jackpotState) ==
          null
            ? void 0
            : k.jackpotId;
        ($ = t.states.jackpotState) != null &&
          $.jackpotGameState &&
          ie &&
          (t.states.jackpotState.jackpotGameState = this.adaptJackpotGameState(
            t.states.jackpotState.jackpotGameState,
            ie
          )),
          (se = t.settings) != null &&
            se.jackpotSettings &&
            ie &&
            (t.settings.jackpotSettings = this.adaptJackpotSettings(
              t.settings.jackpotSettings,
              ie
            ));
      }
      t.states.jackpotState.gameNumber &&
        (t.states.jackpotState.jackpotTriggered = !0);
      const R = this._mainModel.gamesList[this._gin];
      return {
        command: g.COMMAND_SHOW,
        sessionKey: t.sessionKey,
        maxAllowedBuyBonusBet: this._mainModel.options.maxAllowedBuyBonusBet,
        shouldEnforceMaxBet: this._mainModel.options.shouldEnforceMaxBet,
        sharedBetIndex: this._mainModel.sharedBetIndex,
        sharedDenominationIndex: this._mainModel.sharedDenominationIndex,
        balance: l,
        language: this._mainModel.language,
        screenName:
          this._mainModel.login.screenName || this._mainModel.login.playerName,
        portalCode:
          this._mainModel.login.portalCode ||
          this._mainModel.options.portalCode,
        gin: this._mainModel.login.gin,
        nsPlayerId:
          this._mainModel.login.nsPlayerId ||
          this._mainModel.options.nsPlayerId,
        jackpotGameType: R.jackpotGameType,
        gameName: R.gameName,
        portalOptions: {
          ...this._mainModel.actions.getPortalOptions(),
          fullscreen: this._fullscreen.isFullscreen,
        },
        promoGameType: R.promoGameType,
        currency: this._mainModel.login.currency,
        currencyInfo: s,
        showRtp: this._mainModel.login.showRtp,
        sendTotalsInfo: this._mainModel.login.sendTotalsInfo,
        doesOperatorAddWinToBalanceDuringBonusSpins:
          this._mainModel.options.doesOperatorAddWinToBalanceDuringBonusSpins,
        shouldShowPercentageInRTPSentenceInHelp:
          this._mainModel.options.shouldShowPercentageInRTPSentenceInHelp,
        doesOperatorSupportReloadFunctionality:
          this._mainModel.options.doesOperatorSupportReloadFunctionality,
        shouldShowChanceOfMaxWin:
          this._mainModel.options.shouldShowChanceOfMaxWin,
        shouldShowAdditionalWin:
          this._mainModel.options.shouldShowAdditionalWin,
        shouldShowUTCTime: this._mainModel.options.shouldShowUTCTime,
        eventTimestamp: t.eventTimestamp,
        isFunCurrency: s.isFunCurrency,
        parametersWhichDoNotAffectGameplay:
          this._mainModel.options.parametersWhichDoNotAffectGameplay,
        settings: t.settings.gameSettings,
        subscribe: t.states.gameState,
        jackpotSettings: t.settings.jackpotSettings,
        jackpotState: t.states.jackpotState,
        bonuses: t.states.bonuses,
        tcpHost: M,
        tcpPort: f,
        tcpProtocol: d,
        playerIdToken: this._mainModel.login.playerIdToken || t.playerIdToken,
        shouldShowGameHistory: this._mainModel.options.shouldShowGameHistory,
        gameHistoryApi: this._mainModel.gameHistoryApi,
        gameHistoryUrl: this._mainModel.options.gameHistoryUrl,
        activePlayersEnabled: this._mainModel.options.activePlayersEnabled,
        liveStatisticsEnabled: this._mainModel.options.liveStatisticsEnabled,
        autoplayLimit:
          this._mainModel.options.autoplayLimit ??
          this._mainModel.login.autoplayLimit,
        canBetOnBothSides: this._mainModel.options.canBetOnBothSides,
        chatEnabled: this._mainModel.options.chatEnabled,
        winnersListEnabled: this._mainModel.options.winnersListEnabled,
      };
    }
  };
  u(cn, "IFRAME_LOADED_TIMEOUT", 20),
    u(cn, "SEND_TO_SERVER_COMMAND", "sendToServer");
  let gi = cn;
  const Xh = {
    ...{
      SlotProxy: _i,
      AutomaticRouletteProxy: qh,
      BurningKenoProxy: ks,
      LotteryProxy: Ws,
      HotRacingProxy: Hs,
      BingoProxy: Vs,
    },
    ThirdPartyGameProxy: gi,
  };
  window.bottle = new Le("gamePlatform");
  const { bottle: B } = window;
  typeof egtGlobal > "u" && (window.egtGlobal = {});
  class Zh extends q.EventEmitter {
    constructor(a, t) {
      super(), this.setupBottle(a), this.init(a, t);
    }
    startGame(a, t) {
      const s = B.container.MainModel;
      (s.language = t.toLowerCase() === "sr" ? "en" : t),
        (s.options.gameIdentificationNumber = a),
        s.actions.restoreIframe(),
        B.container.GameSelector.addToLastPlayed(a);
      const { isMobile: l, promoModes: d } = s.options,
        f = G.isThirdPartyConfiguredGame(a),
        M = G.getGameProxyName(a, d),
        R = G.getEngineName(a, d);
      if (
        ((s.proxyType = f ? "ThirdParty" : M.replace("Proxy", "")),
        (s.isGameAuthorizedForReconnect =
          G.isProxyAuthorizedForReconnect(M) &&
          G.isEngineSupportReconnect(a, d)),
        s.options.shouldUseReconnectForKeno &&
          R === "BurningKenoEngine" &&
          (s.isGameAuthorizedForReconnect = !0),
        s.options.shouldUseReconnectForJackpotLink &&
          R.startsWith("JackpotLink") &&
          (s.isGameAuthorizedForReconnect = !0),
        M === "ThirdPartyGameProxy" || f)
      )
        new gi(
          a,
          s,
          B.container.Fullscreen,
          B.container.SessionManager,
          G.getCommunicationProxy(a, d)
        );
      else {
        const D = Xh[M];
        new D(
          a,
          G.getCommunicationProxy(a, d),
          s,
          B.container.Fullscreen,
          B.container.GAManager
        );
      }
      return f
        ? { isThirdPartyConfiguredGame: f, ...G.getThirdPartyGameConfig(a) }
        : {
            promoConfig: G.getPromoConfig(a, d),
            engine: R,
            platform: G.getPlatform(a, l, d),
            assetsPath: G.getAssetsPath(a),
            fullHD: G.isFullHD(a, l, d),
            shouldNotUsePixiResolution: G.shouldNotUsePixiResolution(a, d),
            shouldUseOwnSpineJS: G.shouldUseOwnSpineJS(a, d),
            shouldRoundPixels: G.shouldRoundPixels(a, d),
            shouldUseCacheTimestamp: G.shouldUseCacheTimestamp(a, d),
            shouldUseMobileResolutionOnDesktop:
              G.shouldUseMobileResolutionOnDesktop(a, d),
            isUsingSingleCodeBase: G.isUsingSingleCodeBase(a, d),
            supportTallDevice: G.isSupportingTallDevice(a, d),
            pixiVersion: G.getPixiVersion(a, l, d),
            isUnavailableInPortrait: G.isEngineUnavailableInPortrait(a),
            gameType: G.getGameType(a),
            paytableVariant: G.getPaytableVariant(a),
            resolutionType: G.getResolutionType(a, d),
            isNonSlotEngine: G.isNonSlotEngine(a, d),
            hasExternalUI: G.getHasExternalUI(a, d),
            hasBombJackpot: this.hasBomb(a),
          };
    }
    getEngineConfig(a) {
      return G.getEngineConfig(a, []);
    }
    postMessage(a) {
      B.container.MessageHandler.sendMessage(a);
    }
    toggleFavGame(a) {
      this.fire(p.TOGGLE_FAV_GAME, a);
    }
    sendGAEvent(a, t) {
      B.container.GAManager.sendPortalEvent(a, t);
    }
    handlePopUpOpened(a) {
      this.fire(p.POP_UP_OPENED, a);
    }
    handlePopUpClosed(a) {
      this.fire(p.POP_UP_CLOSED, a);
    }
    handleLoadingVideoEnded() {
      (B.container.MainModel.hasLoadingVideoEnded = !0),
        B.container.MainModel.isGameReconnect ||
          this.fire(p.LOADING_VIDEO_ENDED);
    }
    handlePaytableConfirmed() {
      this.fire(p.PAYTABLE_CONFIRMED);
    }
    setFullscreenClientButton(a) {
      a
        ? this.fire(p.REQUEST_FULLSCREEN_WANTED)
        : this.fire(p.CANCEL_FULLSCREEN_WANTED);
    }
    fetchJackpots() {
      return B.container.JackpotManager.fetchJackpots();
    }
    hasBomb(a) {
      return B.container.JackpotManager.hasBomb(a);
    }
    toggleSound(a) {
      this.fire(p.SOUND_TOGGLED, { data: a });
    }
    dispose() {
      Le.clear("gamePlatform"), delete window.bottle;
    }
    getMessageMapper(a = void 0) {
      switch (a) {
        case "Sisal":
          return B.container.SisalMessageMapper;
        default:
          return B.container.BasicMessageMapper;
      }
    }
    setupBottle(a) {
      this.setupBottleClasses(a);
    }
    setupBottleClasses(a) {
      const t = (!a.isSeamlessPerGame && a.login == null) || !!a.testServer;
      console.log("LEGACY", t),
        t
          ? (B.factory(
              "SocketManager",
              (s) => new zc(s.MainModel, s.RequestTimeoutHandler)
            ),
            B.factory(
              "PlatformInitializer",
              (s) =>
                new tu(
                  s.SocketManager,
                  s.MainModel,
                  s.GameSelector,
                  s.FavoritesManager,
                  s.JackpotManager
                )
            ))
          : (B.factory("SessionManager", (s) => new cu(s.MainModel)),
            B.factory(
              "SocketManager",
              (s) =>
                new Ss(s.MainModel, s.RequestTimeoutHandler, s.SessionManager)
            ),
            B.factory(
              "GameListManager",
              (s) => new ou(s.MainModel, s.GameSelector, s.FavoritesManager)
            ),
            B.factory(
              "PlatformInitializer",
              (s) => new su(s.MainModel, s.SocketManager, s.JackpotManager)
            )),
        Object.entries(Mu).forEach(([s, l]) => {
          B.instanceFactory(s, (d) => new l(d.SocketManager, d.MainModel));
        }),
        B.factory("RequestTimeoutHandler", () => new nu()),
        B.factory("BasicMessageMapper", () => new Tu()),
        B.factory("SisalMessageMapper", () => new Iu()),
        B.factory(
          "MessageHandler",
          () => new Su(this.getMessageMapper(a.messageMapperType))
        ),
        B.factory("MainModel", () => new Yc()),
        Object.entries(Kh).forEach(([s, l]) => {
          B.factory(s, () => new l());
        }),
        B.factory("BalanceEventHandler", (s) => new iu(s.MainModel)),
        B.factory("ResponsibleGaming", (s) => new X(s.MainModel)),
        B.factory(
          "ErrorMessagesHandler",
          (s) => new au(s.MainModel, s.SocketManager)
        ),
        B.factory("Fullscreen", (s) => new lu(s.MainModel)),
        B.factory("OperatorNotificationsManager", (s) => new uu(s.MainModel)),
        B.factory("GAManager", () => new du()),
        B.factory("GameSelector", (s) => new Ts(s.MainModel)),
        B.factory("FavoritesManager", (s) => new ru(s.MainModel)),
        B.factory(
          "JackpotManager",
          (s) => new $e(s.MainModel, s.SocketManager)
        );
    }
    init(a, t) {
      (a.gameIdentificationNumber = parseInt(a.gameIdentificationNumber)),
        a.promoModes || (a.promoModes = []),
        a.gameHistoryUrl ||
          (a.gameHistoryUrl = new URL(
            "Mobile/game-history",
            document.baseURI
          ).href),
        a.isGAEnabled ?? (a.isGAEnabled = !0),
        (a.currencyInfo = this.calculatePortalCodeValue(
          a.portalCode,
          a.currencyInfo
        )),
        (a.defaultBet = this.calculatePortalCodeValue(
          a.portalCode,
          a.defaultBet
        )),
        (a.maxAllowedBuyBonusBet = this.calculatePortalCodeValue(
          a.portalCode,
          a.maxAllowedBuyBonusBet
        ));
      const s = a.parametersWhichDoNotAffectGameplay;
      (s.helpVersion = s.shouldUseAlternativeVersionInHelp),
        (a.disabledMobileGames = []),
        (a.hasTournament = !window.location.search.includes(
          "hasTournament=false"
        ));
      const l = window.location.hostname.match(/\b(demo|dev)\b/),
        d = [8080, 8088].includes(+window.location.port),
        f = new URL(document.baseURI).pathname !== "/";
      a.shouldUseCloudflareImageOptimization ??
        (a.shouldUseCloudflareImageOptimization = !l && !d && !f),
        (a.shouldUseNewJackpotStatisticsLayout = !0);
      const M = B.container.MainModel;
      (M.options = a),
        (M.actions = t),
        (M.login = a.login),
        (M.promoModes = a.promoModes),
        (M.isHybrid = a.isSeamlessPerGame),
        !M.isHybrid &&
          a.preventAutoStartGame &&
          (a.gameIdentificationNumber = -1),
        M.actions.setShouldShowGameName(M.options.shouldShowGameName),
        M.actions.setShouldShowGin(M.options.shouldShowGin),
        M.actions.setSoundState(M.options.shouldMuteSound),
        a.disableSharedBetIndex && (M.betConfigurations = {}),
        (G.priorityCurrencyInfo = M.options.currencyInfo),
        G.updateConfigs(),
        B.container.GAManager,
        B.container.SessionManager,
        B.container.GameSelector,
        B.container.GameListManager,
        B.container.PlatformInitializer,
        B.container.SessionKeeper,
        B.container.ResponsibleGaming,
        B.container.BalanceEventHandler,
        B.container.ErrorMessagesHandler,
        B.container.FavoritesManager,
        B.container.Fullscreen,
        B.container.OperatorNotificationsManager,
        window.addEventListener("message", this.handleMessage);
    }
    handleMessage(a) {
      a.data.event === "webglcontextlost" &&
        B.container.SocketManager.forceReconnect();
    }
    calculatePortalCodeValue(a, t) {
      return typeof t == "object" && t && "default" in t && "overrides" in t
        ? a in t.overrides
          ? t.overrides[a]
          : t.default
        : t;
    }
  }
  (me.Main = Zh),
    Object.defineProperty(me, Symbol.toStringTag, { value: "Module" });
});
