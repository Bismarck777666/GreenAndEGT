import { EventInterceptor } from './EventInterceptor'
import { ResolutionType, Stage, StageConfig } from './stage/Stage'
import { EgtLibrary } from './types'

export class Main {
    private _egtLib: EgtLibrary
    private _game!: PIXI.DisplayObject & {
        data: unknown
        addEventListener: Function
        events: string[]
    }

    private _stage!: Stage
    private _gin: number
    private _engine: string
    private _isMobile: boolean
    private _stageOptions: StageConfig
    private _isUsingSingleCodeBase: boolean
    private _isUsingLegacyPixi: boolean

    constructor(
        gin: string,
        engine: string,
        isMobile = true,
        stageOptions: StageConfig,
        isUsingSingleCodeBase = false,
        shouldNotUsePixiResolution = false,
        shouldRoundPixels = false,
        isUsingLegacyPixi = true,
        resolutionType: ResolutionType = 'S',
        shouldUseMobileResolutionOnDesktop = false,
        isNonSlotEngine = false,
        shouldForceMobileMode = false
    ) {
        this._gin = +gin
        this._engine = engine
        this._isMobile = isMobile
        this._stageOptions = stageOptions
        this._isUsingSingleCodeBase = isUsingSingleCodeBase
        this._isUsingLegacyPixi = isUsingLegacyPixi

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this._egtLib = (window as any).egtLibrary || (window as any).com.egt.library

        if (!this._engine) {
            this.abort('No Engine')

            return
        }

        const mainTag = document.getElementById('gpts')!

        mainTag.addEventListener('click', () => {
            window.focus()
        })
        window.focus()

        const baseHref = new URLSearchParams(window.location.search).get('gamesRootUrl')

        if (baseHref) {
            const base = Object.assign(document.createElement('base'), { href: baseHref })

            document.querySelector('head')?.appendChild(base)
        }

        const autoRouletteGins = [3, 6, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 20201]

        const additionalHeightOnSmallDevices =
            autoRouletteGins.includes(this._gin) && this._egtLib.Device.isiOS ? 50 : 0

        this._stage = new Stage(
            this._egtLib,
            this._isMobile,
            this._stageOptions,
            this._isUsingSingleCodeBase,
            shouldNotUsePixiResolution,
            shouldRoundPixels,
            additionalHeightOnSmallDevices,
            this._isUsingLegacyPixi,
            resolutionType,
            shouldUseMobileResolutionOnDesktop,
            isNonSlotEngine,
            shouldForceMobileMode
        )

        new EventInterceptor(this._gin, this._engine)

        window.addEventListener('message', async ({ data }) => {
            if (typeof data === 'object' && data.id === 'EventForGame' && this._game != null) {
                this._game.data = data.data
            }

            if (data.from === 'game-platform' && data.to === 'game-init') {
                if (data.type === 'getScreenShot') {
                    const img = this._stage.generatedImageFromCanvas()

                    this.postMessage('getScreenShot', { type: 'screenShot', img })

                    return
                }

                return
            }

            if (data?.from && data?.to) {
                const target =
                    data.to === 'game-history'
                        ? document.querySelector<HTMLIFrameElement>('#gameHistoryIframe iframe')?.contentWindow
                        : window.parent

                target?.postMessage(data, '*')
            }
        })

        if (PIXI.TextStyle) {
            const original = PIXI.TextStyle.prototype.reset

            PIXI.TextStyle.prototype.reset = function reset() {
                original.call(this)
                this.padding ||= 2
            }
        }
    }

    createEngine() {
        try {
            const engine =
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (window as any)[(this._isMobile ? 'Mobile' : 'Desktop') + this._engine] ||
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (window as any).com.egt[this._engine.toLowerCase()]

            this._game = new engine.Main()

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            if ((!this._isUsingSingleCodeBase && !this._isMobile) || !(window as any).egtLibrary) {
                this._stage.stage.addChild(this._game)
            }
        } catch (e) {
            this.abort(e)

            return
        }

        const events = [
            ...this._game.events,
            'CompleteIntegration',
            'IntegratedProgress',
            'FailIntegration',
            'GameReady',
            'audioToggle',
            'backgroundMusicToggle',
            'autoplaySettingsChanged',
            'speedChanged',
            'menuToggled',
            'paytableToggled',
            'helpToggled',
            'gameModeChanged',
            'roundStart',
            'roundEnd',
            'stakeUpdate',
            'winUpdate',
            'insufficientBalance',
            'noConnectionError',
            'betIndexChanged',
        ]

        events.forEach((eventName) => {
            this._game.addEventListener(
                eventName,
                ({ bet, type, data, bonusData }: { bet: number; type: string; data: unknown; bonusData?: unknown }) => {
                    this.postMessage(type, { bet, data, bonusData })
                }
            )
        })

        this.postMessage('GAEvent', { data: { eventName: `renderer_type_${this._stage.rendererType}` } })
        this.postMessage('IframeLoaded')
    }

    private abort(error: unknown) {
        console.error('GAME_INIT_ERROR: ', error)
        this.postMessage('FailIntegration', { data: {} })
    }

    private postMessage(event: string, metadata = {}) {
        window.parent.postMessage({ event, gin: this._gin, ...metadata }, '*')
    }
}
