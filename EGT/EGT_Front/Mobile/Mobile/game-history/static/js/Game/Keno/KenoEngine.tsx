import { useEffect, useRef, useState } from 'react'
import pageParams from 'common/pageParams'
import { BaseRound } from './round'
import { KenoGameUrlParameters } from './types'
import { GameManager } from './GameManager/GameManager'

import style from './Engine.module.scss'

type KenoEngineProps = {
    gin: number
    round: BaseRound
}

const KenoEngine = ({ gin, round }: KenoEngineProps) => {
    const [isLoading, setLoading] = useState(true)
    const [iframeSrc, setIframeSrc] = useState('')
    const iframeRef = useRef<HTMLIFrameElement>(null)
    const gameParametersRef = useRef<KenoGameUrlParameters>()

    useEffect(() => setLoading(true), [round])

    if (!round || !('allNumbers' in round)) {
        return null
    }

    const handleMessage = (event: any) => {
        if (event.source !== iframeRef.current?.contentWindow) {
            return
        }

        if (event.data.event === 'IframeLoaded') {
            GameManager.sendShowCommand(event.source, round, gin, gameParametersRef.current?.gameType || '')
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

        const htmlPath = hasExternalUI ? '../../game-ui/index.html' : '../../Mobile/game.html'

        const generatedSrc = `${htmlPath}?${new URLSearchParams(gameParameters as unknown as Record<string, string>)}`

        setIframeSrc(generatedSrc)
    }

    useEffect(() => {
        prepareIframeSrc()
        window.addEventListener('message', handleMessage)

        return () => window.removeEventListener('message', handleMessage)
    }, [round])

    return (
        <div className={`${style.KenoEngineContainer}${isLoading ? ' loading' : ''}`}>
            <div className={`${style.EngineMask}`}></div>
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
                className={`${style.EngineIframe} ${pageParams.isGamePreview ? style.fullscreen : ''}`}
            />
        </div>
    )
}

export default KenoEngine
