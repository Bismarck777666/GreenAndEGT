import { useEffect, useRef, useState } from 'react'
import pageParams from 'common/pageParams'
import { useGame } from 'common/state'
import style from './RemoteRoulette.module.scss'
import { RemoteRouletteType } from './types/backendTypes'

const sendMessageToGame = (contentWindow: Window, id: string, data: any) => {
    contentWindow.postMessage({ id, data }, '*')
}

const RemoteRouletteEngine = () => {
    const game = useGame<RemoteRouletteType>()

    const [iframeSrc, setIframeSrc] = useState('')
    const iframeRef = useRef<HTMLIFrameElement>(null)

    const handleMessage = (event: any) => {
        if (event.source !== iframeRef.current?.contentWindow) {
            return
        }

        if (event.data.event === 'Loaded') {
            sendMessageToGame(event.source, 'roundData', game.rounds[0])
        }
    }

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search)

        searchParams.set('gin', `${game.gin}`)

        const generatedSrc = `/games/live-casino-games/game-history/Roulette/index.html?${searchParams}`

        setIframeSrc(generatedSrc)
        window.addEventListener('message', handleMessage)

        return () => window.removeEventListener('message', handleMessage)
    }, [game])

    return (
        <div className={`${style.RouletteEngineContainer}`}>
            <div className={`${style.RouletteEngineMask}`}></div>
            <iframe
                ref={iframeRef}
                src={iframeSrc}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen; screen-wake-lock"
                className={`${style.RouletteEngine} ${pageParams.isGamePreview ? style.fullscreen : ''}`}
            />
            <div className="loader"></div>
        </div>
    )
}

export default RemoteRouletteEngine
