import React, { useEffect, useRef } from 'react'

import { SpinButtonSectionStore, useConfigurationStore, useNavigationStore, useSpinButtonSectionStore } from '@stores'

import NavButton from '@components/Navigation/NavButton'

import fullscreenDisabled from '@assets/button-fullscreen-enabled.svg'
import fullscreenEnabled from '@assets/button-fullscreenexit-enabled.svg'
import musicIconDisabled from '@assets/button-musicoff-enabled.svg'
import volumeIconDisabled from '@assets/button-volumeoff-enabled.svg'
import menuIconClosed from '@assets/close-button.svg'
import homeIcon from '@assets/home-button.svg'
import menuIcon from '@assets/menu-button.svg'
import musicIcon from '@assets/music-button.svg'
import volumeIcon from '@assets/volume-button.svg'
import { useOpacityToggle } from '@hooks'
import {
    BackgroundMusicClickedMessage,
    ChangeOpacityComponents,
    EndTurboMessage,
    FullscreenChangedMessage,
    FullscreenClickedMessage,
    GameUIMessageType,
    HasBackgroundMusicMessage,
    HomeButtonClickedMessage,
    MenuClickedMessage,
    MusicButtonToggledMessage,
    SendHideStateMessage,
    SendStopStateMessage,
    SendStopStateWithWinMessage,
    SetIsHomeButtonDisabledMessage,
    SetIsMenuButtonDisabledMessage,
    SetIsMenuOpenMessage,
    SoundClickedMessage,
    SpinButtonSendBeforeGambleStateMessage,
    SpinButtonSendIdleMessage,
    SpinButtonSendIdleWithoutGambleStateMessage,
    StartTurboMessage,
    ViewportType,
} from 'game-ui-types'

const Navigation: React.FC = () => {
    const {
        viewport,
        getComponentConfig,
        isSoundMuted,
        isBackgroundMusicMuted,
        isFullscreen,
        setIsSoundMuted,
        setIsBackgroundMusicMuted,
        setIsFullscreen,
    } = useConfigurationStore()
    const { isMenuOpen, setIsMenuOpen } = useNavigationStore()

    const isMenuButtonDisabled = useNavigationStore((state) => state.isMenuDisabled)
    const setIsMenuButtonDisabled = useNavigationStore((state) => state.setIsMenuDisabled)
    const isHomeButtonDisabled = useNavigationStore((state) => state.isHomeDisabled)
    const setIsHomeButtonDisabled = useNavigationStore((state) => state.setIsHomeDisabled)
    const hasBackgroundMusic = useNavigationStore((state) => state.hasBackgroundMusic)
    const setHasBackgroundMusic = useNavigationStore((state) => state.setHasBackgroundMusic)
    const isMusicButtonDisabled = useNavigationStore((state) => state.isMusicButtonDisabled)
    const setIsMusicButtonDisabled = useNavigationStore((state) => state.setIsMusicButtonDisabled)

    const navigationLeftWrapperConfig = getComponentConfig('NavigationLeftWrapper')
    const navigationRightWrapperConfig = getComponentConfig('NavigationRightWrapper')
    const navigationComponent = useRef<HTMLDivElement | null>(null)
    const navigationConfig = getComponentConfig('Navigation')

    useOpacityToggle(ChangeOpacityComponents.NAVIGATION, navigationComponent)

    const isLongPress = useSpinButtonSectionStore((state) => state.isLongPress)
    const spinButtonState = useSpinButtonSectionStore((state: SpinButtonSectionStore) => state.state)

    const isLongPressRef = useRef(isLongPress)
    const spinButtonStateRef = useRef(spinButtonState)
    const isBetInProgress = useSpinButtonSectionStore((state) => state.isBetInProgress)
    const isBetInProgressRef = useRef(isBetInProgress)

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            const rawData = event.data
            const { type } = rawData

            switch (type) {
                case GameUIMessageType.HAS_BACKGROUND_MUSIC: {
                    const data = rawData as HasBackgroundMusicMessage

                    setHasBackgroundMusic(data.hasBackgroundMusic)
                    break
                }
                case GameUIMessageType.SPIN_BUTTON_SEND_HIDE_STATE:
                case GameUIMessageType.SPIN_BUTTON_SEND_STOP_STATE:
                case GameUIMessageType.SPIN_BUTTON_SEND_STOP_STATE_WITH_WIN:
                case GameUIMessageType.START_TURBO: {
                    const data = rawData as
                        | SendHideStateMessage
                        | SendStopStateMessage
                        | SendStopStateWithWinMessage
                        | StartTurboMessage

                    setIsMenuButtonDisabled(data.isMenuButtonDisabled ?? true)
                    setIsHomeButtonDisabled(data.isHomeButtonDisabled ?? true)
                    break
                }

                case GameUIMessageType.SPIN_BUTTON_SEND_GAMBLE_STATE:
                case GameUIMessageType.SPIN_BUTTON_SEND_WAITING_FOR_FREESPIN_ANIMATION_START_STATE: {
                    setIsMenuButtonDisabled(true)
                    setIsHomeButtonDisabled(true)
                    setIsMusicButtonDisabled(true)
                    break
                }

                case GameUIMessageType.SPIN_BUTTON_SEND_IDLE_STATE:
                case GameUIMessageType.SPIN_BUTTON_SEND_IDLE_WITHOUT_GAMBLE_STATE:
                case GameUIMessageType.SPIN_BUTTON_SEND_BEFORE_GAMBLE_STATE:
                case GameUIMessageType.END_TURBO: {
                    const data = rawData as
                        | SpinButtonSendIdleMessage
                        | SpinButtonSendIdleWithoutGambleStateMessage
                        | SpinButtonSendBeforeGambleStateMessage
                        | EndTurboMessage

                    setIsMenuButtonDisabled(data.isMenuButtonDisabled ?? false)
                    setIsHomeButtonDisabled(data.isHomeButtonDisabled ?? false)
                    setIsMusicButtonDisabled(isMusicButtonDisabled ?? true)
                    break
                }
                case GameUIMessageType.FULLSCREEN_CHANGED: {
                    const data = rawData as FullscreenChangedMessage

                    setIsFullscreen(data.isFullscreen)
                    break
                }
                case GameUIMessageType.SET_IS_MENU_OPEN: {
                    const data = rawData as SetIsMenuOpenMessage

                    setIsMenuOpen(data.isMenuOpen)
                    break
                }
                case GameUIMessageType.SET_IS_HOME_BUTTON_DISABLED: {
                    const data = rawData as SetIsHomeButtonDisabledMessage

                    setIsHomeButtonDisabled(data.isDisabled)
                    break
                }
                case GameUIMessageType.SET_IS_MENU_BUTTON_DISABLED: {
                    const data = rawData as SetIsMenuButtonDisabledMessage

                    setIsMenuButtonDisabled(data.isDisabled)
                    break
                }
                case GameUIMessageType.MUSIC_BUTTON_TOGGLED: {
                    const data = rawData as MusicButtonToggledMessage

                    setIsBackgroundMusicMuted(data.isMuted)
                    break
                }
            }
        }

        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    }, [])

    useEffect(() => {
        isLongPressRef.current = isLongPress
    }, [isLongPress])

    useEffect(() => {
        isBetInProgressRef.current = isBetInProgress
    }, [isBetInProgress])

    useEffect(() => {
        spinButtonStateRef.current = spinButtonState
    }, [spinButtonState])

    const handleFullscreenClick = () => {
        setIsFullscreen(!isFullscreen)

        const fullscreenClickedMessage: FullscreenClickedMessage = { type: GameUIMessageType.FULLSCREEN_CLICKED }

        window.postMessage(fullscreenClickedMessage)
    }
    const handleMusicClick = () => {
        if (isLongPressRef.current) return

        setIsBackgroundMusicMuted(!isBackgroundMusicMuted)

        const backgroundMusicMutedMessage: BackgroundMusicClickedMessage = {
            type: GameUIMessageType.BACKGROUND_MUSIC_CLICKED,
        }

        window.postMessage(backgroundMusicMutedMessage)
    }
    const handleSoundClick = () => {
        setIsSoundMuted(!isSoundMuted)

        const soundClickedMessage: SoundClickedMessage = { type: GameUIMessageType.SOUND_CLICKED }

        window.postMessage(soundClickedMessage)
    }
    const handleMenuClick = () => {
        if (isLongPressRef.current) return

        setIsMenuOpen(!isMenuOpen)

        const menuClickedMessage: MenuClickedMessage = { type: GameUIMessageType.MENU_CLICKED }

        window.postMessage(menuClickedMessage)
    }
    const handleHomeClick = () => {
        if (isLongPressRef.current) return

        const homeButtonClickedMessage: HomeButtonClickedMessage = { type: GameUIMessageType.HOME_BUTTON_CLICKED }

        window.postMessage(homeButtonClickedMessage)
    }

    return (
        // Set pointer events none on the parents of the buttons so only the button children areas are clickable
        <div
            ref={navigationComponent}
            className={`absolute left-0 w-full z-[10] pointer-events-none ${navigationConfig.styles}`}
            style={{
                ...navigationConfig.position,
            }}
        >
            <div className={`${navigationLeftWrapperConfig.styles} pointer-events-none`}>
                <NavButton
                    componentName={ChangeOpacityComponents.HOME_BUTTON}
                    icon={homeIcon}
                    showBorder={isMenuOpen}
                    onClick={handleHomeClick}
                    disabled={isHomeButtonDisabled}
                />
                {viewport === ViewportType.DESKTOP && (
                    <NavButton
                        icon={isFullscreen ? fullscreenEnabled : fullscreenDisabled}
                        showBorder={isMenuOpen}
                        onClick={handleFullscreenClick}
                    />
                )}
            </div>
            <div
                className={`${navigationRightWrapperConfig.styles} pointer-events-none ${!hasBackgroundMusic && viewport === ViewportType.MOBILE_LANDSCAPE ? 'flex-col' : ''}`}
            >
                {hasBackgroundMusic && (
                    <NavButton
                        icon={isBackgroundMusicMuted ? musicIconDisabled : musicIcon}
                        showBorder={isMenuOpen}
                        onClick={handleMusicClick}
                        disabled={isMusicButtonDisabled}
                    />
                )}
                <NavButton
                    icon={isSoundMuted ? volumeIconDisabled : volumeIcon}
                    showBorder={isMenuOpen}
                    onClick={handleSoundClick}
                />
                <NavButton
                    componentName={ChangeOpacityComponents.MENU_BUTTON}
                    icon={!isMenuOpen ? menuIcon : menuIconClosed}
                    showBorder={isMenuOpen}
                    onClick={handleMenuClick}
                    disabled={isMenuButtonDisabled || isLongPress}
                />
            </div>
        </div>
    )
}

export default Navigation
