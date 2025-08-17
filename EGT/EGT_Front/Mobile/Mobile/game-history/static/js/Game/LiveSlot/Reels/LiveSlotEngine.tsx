import { useEffect, useRef, useState } from 'react'
import pageParams from 'common/pageParams'
import { GameManager } from '../GameManager/GameManager'
import style from './Reels.module.scss'
import { Spin } from '../gameTypes'

const LiveSlotEngine = ({ gin, spin, timestamp }: { gin: number; spin: Spin; timestamp: number }) => {
    const [isLoading, setLoading] = useState(true)
    const [iframeSrc, setIframeSrc] = useState('')
    const iframeRef = useRef<HTMLIFrameElement>(null)
    const previousTimestamp = useRef<number | null>(null)

    if (!spin || !('outcome' in spin)) {
        return null
    }

    useEffect(() => {
        if (timestamp !== previousTimestamp.current) {
            setLoading(true)

            previousTimestamp.current = timestamp
        }
    }, [spin, timestamp])

    const handleMessage = (event: any) => {
        if (event.source !== iframeRef.current?.contentWindow) {
            return
        }

        if (event.data.event === 'IframeLoaded') {
            GameManager.sendShowCommand(event.source, spin, gin)
        }

        if (event.data.event === 'CompleteIntegration') {
            GameManager.sendStartCommand(event.source)
            setLoading(false)
        }
    }

    const prepareIframeSrc = async () => {
        const gameParameters = await GameManager.getEngineParameters(gin, timestamp)

        const generatedSrc = `${gameParameters.gameUrl}?${new URLSearchParams(
            gameParameters as unknown as Record<string, string>
        )}`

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
            <iframe
                ref={iframeRef}
                src={iframeSrc}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen; screen-wake-lock"
                className={`${style.SlotEngine} ${pageParams.isGamePreview ? style.fullscreen : ''}`}
            />
            <div className="loader"></div>
        </div>
    )
}

export default LiveSlotEngine
