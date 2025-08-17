import useAppContext from 'common/state'
import Button from 'common/Button/Button'
import style from './Game.module.scss'

const Navigation = () => {
    const [{ index, loaded, games }, actions] = useAppContext()
    const noPrevious = loaded.range && index === games.length - 1

    return (
        <header className={style.Actions}>
            <Button arrow="left" name="previous" onClick={actions.prev} disabled={!loaded.game || noPrevious} />
            <Button arrow="right" name="next" onClick={actions.next} disabled={!loaded.game || index === 0} />
        </header>
    )
}

export default Navigation
