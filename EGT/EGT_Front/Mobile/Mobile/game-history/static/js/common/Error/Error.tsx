import { useTranslation } from 'react-i18next'
import style from './Error.module.scss'
import { ReactComponent as Warning } from './warning.svg'

const Error = () => {
    const { t } = useTranslation()

    return (
        <div className={style.Error}>
            <div className={style.ErrorMessage}>
                <Warning />
                {t('error')}
            </div>
        </div>
    )
}

export default Error
