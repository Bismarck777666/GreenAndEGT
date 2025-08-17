import { memo } from 'react'
import { Spin } from '../gameTypes'
import LiveSlotEngine from './LiveSlotEngine'
import style from './Reels.module.scss'

const Reels = ({ gin, spin, timestamp }: { gin: number; spin: Spin; timestamp: number }) => {
    if (!spin) {
        return null
    }

    return (
        <div className={`${style.Reels} ${style.CascadeReels}`}>
            <LiveSlotEngine gin={gin} spin={spin} timestamp={timestamp} />
        </div>
    )
}

export default memo(Reels, (prevProps, nextProps) => prevProps.timestamp === nextProps.timestamp)
