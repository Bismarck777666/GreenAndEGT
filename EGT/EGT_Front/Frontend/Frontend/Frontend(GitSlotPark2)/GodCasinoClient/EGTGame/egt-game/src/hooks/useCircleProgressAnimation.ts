import gsap from 'gsap'
import React, { useEffect } from 'react'

interface UseCircleProgressAnimationProps {
    ref: React.RefObject<SVGCircleElement>
    duration: number
    isRunning: boolean
    onComplete?: () => void
}

const useCircleProgressAnimation = ({ ref, duration, isRunning, onComplete }: UseCircleProgressAnimationProps) => {
    useEffect(() => {
        if (!ref.current || !isRunning) return

        const circle = ref.current

        const circleLength = circle.getTotalLength() || 0

        if (isRunning) {
            gsap.killTweensOf(circle)

            gsap.fromTo(
                ref.current,
                { strokeDasharray: circleLength, strokeDashoffset: 0 },
                {
                    strokeDashoffset: -circleLength,
                    duration,
                    ease: 'linear',
                    onComplete: () => {
                        gsap.set(circle, { strokeDashoffset: 0 })

                        onComplete?.()
                    },
                }
            )
        }
    }, [isRunning])
}

export default useCircleProgressAnimation
