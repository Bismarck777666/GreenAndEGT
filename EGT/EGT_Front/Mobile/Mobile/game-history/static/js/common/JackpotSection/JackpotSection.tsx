import { Jackpot } from 'common/Jackpot'
import { useTranslation } from 'react-i18next'
import { format } from 'common/Value'
import style from './JackpotSection.module.scss'

type JackpotProps = {
    jackpotType: string
    level: number
    winAmount: number
    currency: string
}

const JackpotSection = ({ jackpotType, level, winAmount, currency }: JackpotProps) => {
    const { t } = useTranslation('summary')

    return (
        <div className={style.Container}>
            <span>{t('jackpot')}</span>
            <Jackpot jackpot={{ name: jackpotType, level }} />
            <span className={style.WhiteFont}>{format.money(winAmount, currency)}</span>
        </div>
    )
}

export default JackpotSection
