import { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '../Button/Navigation'
import Field from '../Field/Field'
import style from './Section.module.scss'

type SectionProps<T> = {
    name?: string
    header?: ReactNode
    data?: T[]
    fields?: readonly (keyof T & string)[]
    important?: readonly (keyof T & string)[]
    fieldsFirst?: boolean
    alwaysShowNavigation?: boolean
    className?: string
    children?: ReactNode | ((page: T) => ReactNode)
    navigationRefreshId?: string
}

const Section = <T,>({ name, header, data = [], fields = [], important = [], ...props }: SectionProps<T>) => {
    const [navigation, index] = useNavigation(data, '', props.alwaysShowNavigation, props.navigationRefreshId)
    const { t } = useTranslation(name)
    const page = data[index]
    const rows = fields.map((field) => (
        <Field key={field} row={page} field={field} group={name} important={important.includes(field)} />
    ))

    if (!data.length) {
        return null
    }

    return (
        <section className={`${style.Section} ${props.className ?? ''}`}>
            {name && (
                <header>
                    <h2>{t('title')}</h2>
                    {header}
                    {navigation}
                </header>
            )}
            {props.fieldsFirst && rows}
            {typeof props.children === 'function' ? props.children?.(page) : props.children}
            {!props.fieldsFirst && rows}
        </section>
    )
}

export default Section
