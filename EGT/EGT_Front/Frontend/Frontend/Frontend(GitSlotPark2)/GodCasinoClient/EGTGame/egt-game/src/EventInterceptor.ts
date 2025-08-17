import { Notification } from './types'

export class EventInterceptor {
    private _gin: number
    private _engine: string
    private _shouldShowInsufficientBalancePopUp: boolean

    constructor(gin: number, engine: string) {
        this._gin = gin
        this._engine = engine
        this._shouldShowInsufficientBalancePopUp =
            EventInterceptor.getParameter('shouldShowInsufficientBalancePopUp').indexOf('true') !== -1

        if (window.Pluck?.ViewController) this.createPluckEventHandler()
        else this.createModernEventHandler()
    }

    private createPluckEventHandler() {
        const { showInsufficientBalancePopUp } = this

        class Handler extends window.Pluck.ViewController {
            override getInterests() {
                return ['insufficientBalance', 'showInsufficientBalance', 'insufficientServerBalance']
            }

            override handleNotification(notification: Notification) {
                if (this.getInterests().includes(notification.name)) {
                    showInsufficientBalancePopUp()
                }
            }
        }

        window.Pluck.ViewController.notificationMap.register(new Handler())
    }

    private createModernEventHandler() {
        const { showInsufficientBalancePopUp } = this

        const prefix = window.egtLibrary.EventEmitter.handlerPrefix

        class Handler extends window.egtLibrary.EventHandler {
            [`${prefix}InsufficientBalance`]() {
                showInsufficientBalancePopUp()
            }

            [`${prefix}insufficientBalance`]() {
                showInsufficientBalancePopUp()
            }

            [`${prefix}InsufficientServerBalance`]() {
                showInsufficientBalancePopUp()
            }
        }

        new Handler()
    }

    private showInsufficientBalancePopUp = () => {
        if (this._engine !== 'SlotRoulette' && this._shouldShowInsufficientBalancePopUp) {
            this.postMessage('ShowPopUp', { data: { popUpType: 'insufficientBalance' } })
        }
    }

    private postMessage(event: string, metadata = {}) {
        window.parent.postMessage({ event, gin: this._gin, ...metadata }, '*')
    }

    private static getParameter(name: string): string {
        const url = window.location.href

        // eslint-disable-next-line no-param-reassign
        name = name.replace(/[[\]]/g, '\\$&')

        const regex = new RegExp(`[?&]${name}(=([^&#]*)|&|#|$)`)
        const results = regex.exec(url)

        if (!results || !results[2]) {
            return ''
        }

        return decodeURIComponent(results[2].replace(/\+/g, ' '))
    }
}
