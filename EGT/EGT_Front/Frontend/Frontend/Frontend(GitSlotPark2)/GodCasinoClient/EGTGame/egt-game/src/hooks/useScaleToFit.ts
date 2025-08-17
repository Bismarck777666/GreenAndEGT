import React, { DependencyList, useEffect, useState } from 'react'

const useScaleToFit = (
    containerRef: React.RefObject<HTMLElement>,
    contentRef: React.RefObject<HTMLElement>,
    dependencies: DependencyList = []
) => {
    const [scale, setScale] = useState(1)

    const updateScale = () => {
        const container = containerRef.current
        const content = contentRef.current

        if (!container || !content) return

        const containerWidth = container.offsetWidth
        const contentWidth = content.scrollWidth

        const newScale =
            contentWidth > containerWidth
                ? (containerWidth * 0.95) / contentWidth // for padding
                : 1

        setScale(newScale)
    }

    useEffect(() => {
        updateScale()
    }, dependencies)

    useEffect(() => {
        const container = containerRef.current
        const content = contentRef.current

        if (!container || !content) return

        const observer = new ResizeObserver(updateScale)

        observer.observe(container)
        observer.observe(content)

        return () => observer.disconnect()
    }, [])

    return scale
}

export default useScaleToFit
