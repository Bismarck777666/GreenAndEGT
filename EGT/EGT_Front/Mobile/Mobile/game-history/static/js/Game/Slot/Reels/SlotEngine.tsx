import { useEffect, useRef, useState } from 'react'
import pageParams from 'common/pageParams'
import { ModeType, SlotGameUrlParameters } from '../GameManager/types'
import { GameManager } from '../GameManager/GameManager'
import { Spin, CascadeSpin, CoinsSpin, SpartaSpin } from '../spins'
import style from './Reels.module.scss'

type SlotEngineProps = {
    gin: number
    spin: Spin | CascadeSpin | CoinsSpin | SpartaSpin
    promoGameType: string
}

const SlotEngine = ({ gin, spin, promoGameType }: SlotEngineProps) => {
    const [isLoading, setLoading] = useState(true)
    const [iframeSrc, setIframeSrc] = useState('')
    const iframeRef = useRef<HTMLIFrameElement>(null)
    const gameParametersRef = useRef<SlotGameUrlParameters>()

    const modeType = {
        gameType: '',
        promoGameType,
    } as ModeType

    useEffect(() => setLoading(true), [spin])

    if (!spin || !('reels' in spin)) {
        return null
    }

    const handleMessage = (event: any) => {
        if (event.source !== iframeRef.current?.contentWindow) {
            return
        }

        if (event.data.event === 'IframeLoaded') {
            GameManager.sendShowCommand(event.source, spin, gin, modeType, gameParametersRef.current?.assetsPath ?? '')
        }

        if (event.data.event === 'CompleteIntegration') {
            GameManager.sendStartCommand(event.source)
            setLoading(false)
        }
    }

    const prepareIframeSrc = async () => {
        const gameParameters = await GameManager.getEngineParameters(gin)
        const hasExternalUI = gameParameters?.hasExternalUI

        gameParametersRef.current = gameParameters
        modeType.gameType = gameParameters?.gameType || ''

        const htmlPath = hasExternalUI ? '../../game-ui/index.html' : '../../Mobile/game.html'

        const generatedSrc = `${htmlPath}?${new URLSearchParams(gameParameters as unknown as Record<string, string>)}`

        setIframeSrc(generatedSrc)
    }

    useEffect(() => {
        prepareIframeSrc()
        window.addEventListener('message', handleMessage)

        return () => window.removeEventListener('message', handleMessage)
    }, [spin])

    return (
        <div className={`${style.SlotEngineContainer}${isLoading ? ' loading' : ''}`}>
            <div className={`${style.SlotEngineMask}`}></div>
            {isLoading && (
                <div className={style.LoadingOverlay}>
                    <div className="loader" />
                </div>
            )}
            <iframe
                ref={iframeRef}
                src={iframeSrc}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen; screen-wake-lock"
                className={`${style.SlotEngine} ${pageParams.isGamePreview ? style.fullscreen : ''}`}
            />
        </div>
    )
}

export default SlotEngine
