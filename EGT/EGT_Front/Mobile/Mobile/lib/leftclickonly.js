; (() => {
    const preventNoLeftClickEvents = ['mousedown', 'pointerdown']
    const gpts = document.getElementById('gpts')
    const canvasContainer = document.getElementById('canvas-container')
    const canvasContainers = [gpts, canvasContainer]

    preventNoLeftClickEvents.forEach((eventName) => {
        canvasContainers.forEach(container => {
            container.addEventListener(
                eventName,
                (event) => {
                    if (event.button > 0) {
                        event.preventDefault()
                        event.stopPropagation()

                        return false
                    }
                },
                {
                    passive: false,
                    capture: true,
                }
            )
        })
    })
})()
