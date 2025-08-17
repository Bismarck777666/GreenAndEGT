import { Camera, EgtLibrary } from '../types'
import { Aspect } from './Aspect'
import { NonSlotResolutionType, NonSlotStageOptions } from './NonSlotStageOptions'

export type StageConfig = {
    canvasWidth: number
    canvasHeight: number
    stageWidth: number
    stageHeight: number
    visibleWidth: number
    visibleHeight: number
    contentBaseWidth?: number
    contentBaseHeight?: number
}

export type ResolutionType = 'S' | 'Ms' | 'M'

export class Stage {
    protected static isMobile: boolean
    protected static TALL_DEVICE_BOTTOM_OFFSET = 91

    protected _stage: PIXI.display.Stage | PIXI.Container
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    protected _renderer: any
    protected _canvasContainer: HTMLElement
    protected _content: HTMLElement
    protected _options: StageConfig
    protected _additionalHeightOnSmallDevices: number
    protected _egtLib: EgtLibrary
    protected _stageAspect: Aspect
    protected _isUsingLegacyPixi = true
    protected _handleViewportInterval = -1
    protected _handleViewportCountdown = 5
    protected _shouldUseHiResResize: boolean
    protected _camera: Camera
    protected _resolutionType: ResolutionType = 'S'
    protected _originalStageSize: [width: number, height: number]
    protected _shouldForceMobileMode: boolean

    constructor(
        egtLib: EgtLibrary,
        isMobile: boolean,
        stageOptions?: StageConfig,
        isUsingSingleCodeBase?: boolean,
        shouldNotUsePixiResolution?: boolean,
        shouldRoundPixels?: boolean,
        additionalHeightOnSmallDevices = 0,
        isUsingLegacyPixi = false,
        originalResolutionType: ResolutionType = 'S',
        shouldUseMobileResolutionOnDesktop = false,
        isNonSlotEngine = false,
        shouldForceMobileMode = false
    ) {
        Stage.isMobile = isMobile

        const resolutionType = !isUsingSingleCodeBase ? 'S' : originalResolutionType

        this._resolutionType = resolutionType
        this._shouldForceMobileMode = shouldForceMobileMode

        const shouldUseMobileResolution = egtLib.Device.isMobile || shouldUseMobileResolutionOnDesktop
        const deviceType = shouldUseMobileResolution ? 'mobile' : 'desktop'
        const m = JSON.parse(localStorage.resolutionMultiplier ?? '1')
        const sizes = {
            S: { desktop: [1280 * m, 720 * m], mobile: [960 * m, 540 * m] },
            Ms: { desktop: [1920, 1080], mobile: [1440, 810] },
            M: { desktop: [1440, 810], mobile: [1440, 810] },
        }

        const scales = {
            S: { desktop: 1.3334, mobile: 1 },
            Ms: { desktop: 2, mobile: 1.5 },
            M: { desktop: 1, mobile: 1 },
        }
        const [width, height] = sizes[resolutionType][deviceType]
        const scale = scales[resolutionType][deviceType]

        this._egtLib = egtLib

        if (egtLib.VariantConfig) {
            egtLib.VariantConfig.desiredResolution = 960 * m
        }

        this._options = {
            canvasWidth: isUsingSingleCodeBase || egtLib.Device.isMobile ? 960 * m : 1280 * m,
            canvasHeight: isUsingSingleCodeBase || egtLib.Device.isMobile ? 540 * m : 720 * m,
            stageWidth: width,
            stageHeight: height,
            visibleWidth: width,
            visibleHeight: height,
            contentBaseWidth: egtLib.Device.isMobile ? 960 * m : 1280 * m,
            contentBaseHeight: egtLib.Device.isMobile ? 540 * m : 720 * m,
        }

        if (isNonSlotEngine) {
            // eslint-disable-next-line no-param-reassign
            stageOptions = NonSlotStageOptions.getStageConfig(
                egtLib.Device.isMobile,
                resolutionType as NonSlotResolutionType,
                this.isTallDeviceMode()
            )
        }

        if (resolutionType === 'M') {
            Object.assign(this._options, {
                canvasWidth: width,
                canvasHeight: height,
                contentBaseWidth: width,
                contentBaseHeight: height,
            })

            egtLib.VariantConfig.desiredResolution = width
        }

        if (stageOptions) {
            this._options = stageOptions
        }

        this._isUsingLegacyPixi = isUsingLegacyPixi

        this._originalStageSize = [this._options.stageWidth, this._options.stageHeight]

        this._stageAspect = new Aspect(this._options.stageWidth, this._options.stageHeight)

        const shouldNotChangeResolution = shouldNotUsePixiResolution || !isUsingSingleCodeBase

        this._shouldUseHiResResize = !shouldNotChangeResolution && resolutionType !== 'S'

        this._content = document.getElementById(this._shouldUseHiResResize ? 'gpts' : 'content')!
        this._canvasContainer = document.getElementById(this._shouldUseHiResResize ? 'canvas-container' : 'gpts')!

        this._content.style.width = `${this.stageWidth}px`
        this._content.style.height = `${this.stageHeight}px`

        this._additionalHeightOnSmallDevices = additionalHeightOnSmallDevices

        // Starts rendering canvas.
        if (isMobile && !isNonSlotEngine) {
            if (PIXI.PRECISION) {
                // not available in 3.0.11 which is used in mobile slot roulette
                PIXI.settings.PRECISION_FRAGMENT = PIXI.PRECISION.HIGH
            }
        }

        const isStandardResolution = resolutionType === 'S'

        if (this._isUsingLegacyPixi) {
            // for pixi v3 and v4
            this._renderer = PIXI.autoDetectRenderer(this._options.canvasWidth, this._options.canvasHeight, {
                antialias: false,
                roundPixels: shouldRoundPixels,
                transparent: true,
                preserveDrawingBuffer: true,
                resolution: shouldNotChangeResolution ? 1 : scale,
            })
        } else {
            // for pixi v5 and above
            this._renderer = PIXI.autoDetectRenderer({
                antialias: isStandardResolution,
                roundPixels: shouldRoundPixels && isStandardResolution,
                transparent: isStandardResolution,
                width: this._options.canvasWidth,
                height: this._options.canvasHeight,
                preserveDrawingBuffer: true,
                resolution: shouldNotChangeResolution ? 1 : scale,
            })
        }

        this._canvasContainer.append(this._renderer.view)
        this._renderer.backgroundColor = 0x000000

        this._renderer.view.addEventListener('webglcontextlost', () => {
            const gin = new URLSearchParams(window.location.search).get('gin')

            window.parent.postMessage({ event: 'webglcontextlost', gin })
        })

        // mobile slotroulette egtLib doesn't have LayerManager while mobile roulette may overwrite the instance
        const layerManager = this._egtLib.LayerManagerClass?.Instance || this._egtLib.LayerManager
        const isOldDesktop = !isMobile && !isUsingSingleCodeBase

        if (isOldDesktop || !layerManager) {
            this._stage = new PIXI.Container()
        } else {
            this._stage = new PIXI.display.Stage()

            layerManager.stage = this._stage as PIXI.display.Stage
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(PIXI as any).renderer = this._renderer

        // See https://github.com/bfanger/pixi-inspector/issues/98
        window.__PIXI_STAGE__ = this._stage
        window.__PIXI_RENDERER__ = this._renderer

        this._camera = this._egtLib.Camera?.getInstance(this._stage)

        this.animate()

        if (egtLib.Device.isMobile) {
            Stage.disableZoom()
        }

        window.addEventListener('resize', () => {
            this.onResize()

            this.retryResize()
        })

        this.onResize()

        if (egtLib.Device.isMobile) {
            this.onOrientationChange()

            egtLib.Device.onOrientationChange?.(() => this.onOrientationChange())
        }
    }

    protected isTallDeviceMode(): boolean | undefined {
        return window.isTallDeviceGame && window.gpts.StageInfo?.isTallDevice && this._resolutionType === 'S'
    }

    get stage(): PIXI.display.Stage | PIXI.Container {
        return this._stage
    }

    get stageWidth(): number {
        return this._options.stageWidth
    }

    get stageHeight(): number {
        return this._options.stageHeight
    }

    get rendererType() {
        const rendererTypeKeys = Object.keys(PIXI.RENDERER_TYPE) as Array<keyof typeof PIXI.RENDERER_TYPE>

        return rendererTypeKeys.find((key) => PIXI.RENDERER_TYPE[key] === this._renderer.type)
    }

    generatedImageFromCanvas() {
        const generatedImageFromCanvasImage = this._renderer.view.toDataURL('image/jpeg', 0.95)

        return generatedImageFromCanvasImage
    }

    protected retryResize() {
        if (this._egtLib.Device.isMobile) {
            clearInterval(this._handleViewportInterval)
            this._handleViewportCountdown = 5

            this._handleViewportInterval = window.setInterval(() => {
                this.onResize()

                this._handleViewportCountdown -= 1

                if (this._handleViewportCountdown === 0) {
                    clearInterval(this._handleViewportInterval)
                }
            }, 100)
        }
    }

    protected onResize(): void {
        if (this._shouldForceMobileMode) {
            this.handleForcedMobileOrientation()
        }

        this._stageAspect.constrain(window.innerWidth, window.innerHeight)

        if (this._shouldUseHiResResize) {
            this.applyHiResResize()
        } else {
            this.applyLegacyResize()
        }
    }

    protected handleForcedMobileOrientation() {
        const newOrientation =
            window.innerWidth > window.innerHeight
                ? this._egtLib.DeviceOrientation.Landscape
                : this._egtLib.DeviceOrientation.Portrait

        if (newOrientation !== this._egtLib.Device.currentOrientation) {
            Object.defineProperty(this._egtLib.Device, 'isLandscape', {
                value: newOrientation === this._egtLib.DeviceOrientation.Landscape,
            })

            const { orientation } = window.screen

            if (orientation?.type) {
                orientation.dispatchEvent(new Event('change'))
            } else {
                window.dispatchEvent(new Event('orientationchange'))
            }
        }
    }

    protected setContainerScale(container: HTMLElement, scale: number) {
        this._egtLib.Device.scale = scale
        Object.assign(container.style, {
            // transform: `scale(${scale})`,
            // marginTop: `${(window.innerHeight - this._stageAspect.height) / 2}px`,
            // marginLeft: `${(window.innerWidth - this._stageAspect.width) / 2}px`,
        })
    }

    protected applyLegacyResize() {
        const scale = this._stageAspect.width / this._options.stageWidth

        this.setContainerScale(this._content, scale)
    }

    // protected getContentScale(width: number) {
    //     if (this._egtLib.MobileView.deviceOrientation === this._egtLib.DeviceOrientation.Landscape) {
    //         return width / this._options.contentBaseWidth!
    //     }

    //     return width / this._options.contentBaseHeight!
    // }

    protected applyHiResResize() {
        this._camera?.completeActiveAnimations()

        const { innerWidth, innerHeight } = window

        const availableWidth = innerWidth
        const availableHeight = innerHeight
        const { canvasWidth, canvasHeight } = this._options
        const aspectRatio = canvasWidth / canvasHeight
        const { resolution } = this._renderer

        let maximumCanvasWidth = 0
        let maximumCanvasHeight = 0
        let canvasWidthByOrientation = 0

        if (this._egtLib.MobileView.deviceOrientation === this._egtLib.DeviceOrientation.Landscape) {
            maximumCanvasWidth = Math.max(canvasWidth * resolution, availableHeight * aspectRatio)
            maximumCanvasHeight = Math.max(canvasHeight * resolution, availableHeight)
            canvasWidthByOrientation = canvasWidth
        } else {
            maximumCanvasWidth = Math.max(canvasHeight * resolution, availableWidth)
            maximumCanvasHeight = Math.max(canvasWidth * resolution, availableWidth * aspectRatio)
            canvasWidthByOrientation = canvasHeight
        }

        const stageScale = maximumCanvasWidth / (canvasWidthByOrientation * resolution)

        this._stage.scale.set(stageScale)
        this._renderer.resize(maximumCanvasWidth / resolution, maximumCanvasHeight / resolution)

        const scaleByWidth = innerWidth / maximumCanvasWidth
        const scaleByHeight = innerHeight / maximumCanvasHeight
        const canvasScale = Math.min(scaleByWidth, scaleByHeight)

        this.setContainerScale(this._canvasContainer, canvasScale)

        const contentScale = !this._egtLib.Device.isMobile ? 1.3334 : 1

        this._content.style.transform = `scale(${contentScale}`
        // this._content.style.transform = `scale(${this.getContentScale(this._stageAspect.width)})`
        // this._content.style.marginLeft = `${(innerWidth - this._stageAspect.width) / 2}px`
    }

    protected onOrientationChange() {
        const isLandscape = this._egtLib.MobileView.deviceOrientation === this._egtLib.DeviceOrientation.Landscape
        const [originalStageWidth, originalStageHeight] = this._originalStageSize

        const canvasWidth = isLandscape ? this._options.canvasWidth : this._options.canvasHeight
        const stageWidth = isLandscape ? originalStageWidth : originalStageHeight
        let canvasHeight = isLandscape ? this._options.canvasHeight : this._options.canvasWidth
        let stageHeight = isLandscape ? originalStageHeight : originalStageWidth

        if (!isLandscape && this.isTallDeviceMode()) {
            stageHeight -= Stage.TALL_DEVICE_BOTTOM_OFFSET
            canvasHeight -= Stage.TALL_DEVICE_BOTTOM_OFFSET
        }

        this._camera?.completeActiveAnimations()

        this.overrideAspect(canvasWidth, canvasHeight, stageWidth, stageHeight + this._additionalHeightOnSmallDevices)
    }

    protected overrideAspect(canvasWidth: number, canvasHeight: number, stageWidth: number, stageHeight: number) {
        this._stageAspect = new Aspect(stageWidth, stageHeight)

        this._options.stageWidth = stageWidth
        this._options.stageHeight = stageHeight

        if (!this._shouldUseHiResResize) {
            this._renderer.resize(canvasWidth, canvasHeight)
        }

        this._content.style.width = `${stageWidth}px`
        this._content.style.height = `${stageHeight}px`

        this.onResize()

        this.retryResize()
    }

    protected static disableZoom() {
        const disableZoom = Object.assign(document.createElement('div'), { id: 'disableZoom' })
        const touchEvents = ['touchstart', 'gesturestart', 'gesturechange', 'gestureend']

        document.body.prepend(disableZoom)

        touchEvents.forEach((eventName) => {
            document.addEventListener(eventName, (event) => {
                event.preventDefault()
                event.stopPropagation()
            })
        })
    }

    protected animate(): void {
        this._renderer.render(this._stage)
        window.requestAnimationFrame(() => {
            this.animate()
        })
    }
}
