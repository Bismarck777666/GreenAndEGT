import { useTranslation } from 'react-i18next'
import pageParams from 'common/pageParams'
import useAppContext from 'common/state'
import Home from './Home/Home'
import Game from './Game/Game'
import './App.scss'

document.documentElement.classList.toggle('AndroidChrome', /Android.*Chrome/.test(navigator.userAgent))
document.documentElement.classList.add(pageParams.design)

if (pageParams.relayTouchEvents) {
    const relayTouchEvent = ({ type, touches }: TouchEvent) => {
        const touchEvent = new CustomEvent('iframeTouchEvent', {
            detail: {
                type,
                touches: Array.from(touches, ({ clientX, clientY }) => ({ clientX, clientY })),
            },
        })

        window.parent.dispatchEvent(touchEvent)
    }

    document.addEventListener('touchstart', relayTouchEvent)
    document.addEventListener('touchmove', relayTouchEvent)
    document.addEventListener('touchend', relayTouchEvent)
}

const App = () => {
    const [state, actions] = useAppContext()
    const { t } = useTranslation()

    return (
        <div className={`App${state.loading ? ' loading' : ''}`}>
            {pageParams.isGamePreview ? (
                state.game && <Game />
            ) : (
                <>
                    {state.game && <div className="BackArrow" onClick={actions.home}></div>}
                    <h1> {t('title')}</h1>
                    {state.game ? <Game /> : <Home />}
                </>
            )}
            <div className="loader" />
        </div>
    )
}

export default App
