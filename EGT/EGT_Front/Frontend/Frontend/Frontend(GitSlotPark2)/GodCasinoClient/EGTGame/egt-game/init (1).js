var gptsInit = {
    loadScript: function (src, onComplete, query) {
        // with script injection, async is true by default
        var script = document.createElement('script')
        script.onload = onComplete
        if (src.match(/main.*\.js/)) {
            script.setAttribute('type', 'module')
        }
        script.setAttribute('src', src + this.getQueryString(query))
        var head = document.getElementsByTagName('head')[0]
        head.appendChild(script)
    },
    loadJSON: function (src, onComplete) {
        fetch(src).then((response) => {
            if (response.ok) {
                response.json().then((json) => {
                    onComplete(json)
                })
            }
        })
    },
    loadQueue: function (srcs, onComplete) {
        var length = srcs.length
        var loadedCount = 0
        for (var i = 0; i < length; i++) {
            if (typeof srcs[i] == 'string') srcs[i] = { src: srcs[i] }
            gptsInit.loadScript(
                srcs[i].src,
                function () {
                    loadedCount++
                    if (loadedCount == length) onComplete()
                },
                srcs[i].query
            )
        }
    },
    getParameterBy: function (name, url) {
        if (!url) {
            url = window.location.href
        }
        name = name.replace(/[\[\]]/g, '\\$&')
        var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
            results = regex.exec(url)
        if (!results) return ''
        if (!results[2]) return ''
        return decodeURIComponent(results[2].replace(/\+/g, ' '))
    },
    loadCSS: function (src, onComplete, query) {
        var css = document.createElement('link')
        css.onload = onComplete
        css.setAttribute('href', src + this.getQueryString(query))
        css.setAttribute('rel', 'stylesheet')
        css.setAttribute('type', 'text/css')
        var head = document.getElementsByTagName('head')[0]
        head.appendChild(css)
    },
    getQueryString: function (query) {
        if (query == undefined) return ''
        var queryString = '?'
        for (var name in query) queryString += name + '=' + query[name] + '&'
        return queryString.substr(0, queryString.length - 1)
    },
    loadQueues: function (srcs, onComplete) {
        var length = srcs.length
        var counter = 0
        var that = this

        function onCompleteLoadingQueue() {
            if (counter == length) {
                if (onComplete) {
                    onComplete()
                }
            } else {
                that.loadQueue(srcs[counter], onCompleteLoadingQueue)
            }
            counter++
        }

        onCompleteLoadingQueue()
    },
}

function closePopup() {
    window.focus()

    window.parent.postMessage({ command: 'com.egt-bg.exit' }, '*')

    top.window.close()

    var closeUrl = gptsInit.getParameterBy('closeurl')
    if (closeUrl == 'com.egt-bg.postMessage') window.parent.postMessage({ command: 'com.egt-bg.exit' }, '*')
    else if (closeUrl == '') window.close()
    else document.location.href = closeUrl
}

function reloadGame() {
    window.parent.postMessage({ command: 'com.egt-bg.reload' }, '*')
}

function initDesktopHtml(params) {
    // TODO: the schema should be provided by the server
    params.tcpProtocol = params.tcpProtocol || `wss`
    params.tcpPort = params.tcpPort || '8095'

    gptsInit.loadJSON('asset-manifest.json?' + new Date().getTime(), function (json) {
        params.chunkMainJs = json.files['main.js']
        params.chunkMainCss = json.files['main.css']
        params.buildTimestamp = json.buildTimestamp

        startPortal(params)
    })
}

function startPortal(params) {
    if (params.isGAEnabled === undefined || params.isGAEnabled === true) {
        const analyticsScript = document.createElement('script')
        analyticsScript.async = true
        analyticsScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-BMFEVRYYFM'
        document.head.appendChild(analyticsScript)

        window.dataLayer = window.dataLayer || []
        function gtag() {
            window.dataLayer.push(arguments)
        }
        gtag('js', new Date())

        window.gtag = gtag
    }

    $('body').append($('<div id="root"></div>'))

    // we need to ignore hasExternalUI coming from the backoffice
    delete params.hasExternalUI

    window.reactBridge = {
        options: params,
    }

    // Sentry.init({
    //     dsn: 'https://58bc1701431d43da9d198f4dc4be96a3@o914003.ingest.sentry.io/6049237',
    //     integrations: [new Sentry.Integrations.BrowserTracing()],
    //     tracesSampleRate: 0.01,
    // })

    gptsInit.loadCSS(params.chunkMainCss, function () {
        gptsInit.loadCSS('./style.css?' + params.buildTimestamp, function () {
            gptsInit.loadQueues([
                ['lib/pixi.min.js?' + params.buildTimestamp],
                ['lib/pixi-layers.js?' + params.buildTimestamp],
                ['lib/pixi-spine.js?' + params.buildTimestamp],
                ['lib/bottle.min.js?' + params.buildTimestamp],
                ['lib/egt-library.min.js?' + params.buildTimestamp],
                ['lib/sha1.min.js?' + params.buildTimestamp],
                ['lib/game-platform.js?' + params.buildTimestamp],
                ['lib/jquery.min.js?' + params.buildTimestamp],
                ['lib/IOSFullscreenHandler.js?' + params.buildTimestamp],
                ['lib/sentry.min.js?' + params.buildTimestamp],
                [params.chunkMainJs],
            ])
        })
    })
}
