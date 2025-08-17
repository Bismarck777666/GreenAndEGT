import { useTranslation } from 'react-i18next'
import Value from 'common/Value'
import style from './Field.module.scss'

type FieldProps = {
    row: any
    field: string
    important?: boolean
    group?: string
}

const Field = ({ row, field, important, group = 'summary' }: FieldProps) => {
    const { t } = useTranslation(group)

    if (row[field] === undefined) {
        return null
    }

    return (
        <div className={`${style.Field} ${important ? style.Important : ''}`} data-field={field}>
            <div className={style.FieldName}>{t(field).toLowerCase()}:</div>
            <div className={style.FieldValue}>
                <Value data={row} name={field} />
            </div>
        </div>
    )
}

export default Field
