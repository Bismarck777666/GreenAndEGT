import { useTranslation } from 'react-i18next'
import Icon from './Icon/Icon'

export const Card = ({ name }: { name: string }) => {
    const { t } = useTranslation('jackpot')

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3em' }}>
            <Icon name={name as any} />
            {t(name)}
        </div>
    )
}
