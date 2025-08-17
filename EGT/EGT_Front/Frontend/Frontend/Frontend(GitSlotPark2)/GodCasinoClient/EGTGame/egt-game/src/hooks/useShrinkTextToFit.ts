import { DependencyList, RefObject, useEffect, useState } from 'react'

interface UseShrinkTextToFitProps {
    refresh: DependencyList
    designFontSize: number
    bounds: { width: number; height?: number }
    textRef: RefObject<HTMLElement | null>
    useOnce?: boolean
    disabled?: boolean
}

const minimumFontSizeAllowed = 6

const useShrinkTextToFit = ({
    refresh,
    designFontSize,
    bounds,
    textRef,
    useOnce,
    disabled = false,
}: UseShrinkTextToFitProps) => {
    const [usedOnce, setUsedOnce] = useState(false)
    const adjustFontSize = (currentFontSize: number) => {
        if (disabled) return

        textRef.current!.style.fontSize = `${currentFontSize}px`

        const textWidth = textRef.current!.offsetWidth
        const textHeight = textRef.current!.offsetHeight

        if (
            currentFontSize > minimumFontSizeAllowed &&
            (textWidth > (bounds.width || Infinity) || textHeight > (bounds.height || Infinity))
        ) {
            return adjustFontSize(currentFontSize - 2)
        }

        // Only if actually was able to calculate should we not try to calculate again
        if (textWidth > 0) setUsedOnce(true)

        return
    }

    useEffect(() => {
        if (!textRef.current || (useOnce && usedOnce)) {
            return
        }

        if (disabled) {
            textRef.current.style.fontSize = ''

            return
        }

        adjustFontSize(designFontSize)
    }, refresh)
}

export default useShrinkTextToFit
