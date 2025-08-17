import { useEffect, useRef, useState } from 'react'
import pageParams from 'common/pageParams'
import { GameManager } from '../GameManager/GameManager'
import { FootballThrill } from '../gameTypes'
import style from '../GameManager/Engine.module.scss'

const FootballThrillEngine = ({ football }: { football: FootballThrill }) => {
    const [isLoading, setLoading] = useState(true)
    const [iframeSrc, setIframeSrc] = useState('')
    const iframeRef = useRef<HTMLIFrameElement>(null)

    const handleMessage = (event: any) => {
        if (event.source !== iframeRef.current?.contentWindow) {
            return
        }

        if (event.data.event === 'IframeLoaded') {
            const round = football.rounds[0]

            if (pageParams.playerUid) {
                round.playerBets = round.playerBets.filter((x) => x.playerUid === pageParams.playerUid)
            }

            GameManager.sendShowCommand(event.source, round, football.gin, football.gameNumber)
        }

        if (event.data.event === 'CompleteIntegration') {
            GameManager.sendStartCommand(event.source)
            setLoading(false)
        }
    }

    const prepareIframeSrc = async () => {
        const gameParameters = await GameManager.getEngineParameters(football.gin)

        const generatedSrc = `${gameParameters.gameUrl}?${new URLSearchParams(
            gameParameters as unknown as Record<string, string>
        )}`

        setIframeSrc(generatedSrc)
    }

    useEffect(() => {
        prepareIframeSrc()
        window.addEventListener('message', handleMessage)

        return () => window.removeEventListener('message', handleMessage)
    }, [])

    return (
        <div className={`${style.FootballEngineContainer}${isLoading ? ' loading' : ''}`}>
            <div className={`${style.EngineMask}`}></div>
            <iframe
                ref={iframeRef}
                src={iframeSrc}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen; screen-wake-lock"
                className={`${style.EngineIframe} ${pageParams.isGamePreview ? style.fullscreen : ''}`}
            />
            <div className="loader"></div>
        </div>
    )
}

export default FootballThrillEngine
