import style from './WinNumberPanel.module.scss'
import { NumberData } from './gameTypes'

export const WinNumberPanel = ({
    numbersData,
    multiplier,
    invalid,
}: {
    numbersData: NumberData[]
    multiplier: number
    invalid: boolean
}) => {
    return (
        <div className={style.WinNumberPanelContainer}>
            <div className={style.NumbersContainer}>
                {numbersData.map((numberData, index) => (
                    <div
                        key={index}
                        className={`${!invalid && numberData.color && style[numberData.color]} ${
                            numberData.isWin ? style.WinNumber : style.NeighbourNumber
                        }`}
                    >
                        {numberData.value}
                    </div>
                ))}
            </div>

            {multiplier ? <div className={style.Multiplier}>{`${multiplier}x`}</div> : null}
        </div>
    )
}

export default WinNumberPanel
