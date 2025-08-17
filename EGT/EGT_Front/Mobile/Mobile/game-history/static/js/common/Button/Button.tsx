import { DetailedHTMLProps, ButtonHTMLAttributes, createElement } from 'react'
import { useTranslation } from 'react-i18next'
import { ReactComponent as left } from './caret-left.svg'
import { ReactComponent as right } from './caret-right.svg'
import { ReactComponent as collapse } from './collapse.svg'
import { ReactComponent as expand } from './expand.svg'
import style from './Button.module.scss'

const icons = { left, right, collapse, expand }

type ButtonProps = {
    arrow?: 'left' | 'right'
    icon?: 'collapse' | 'expand'
    name?: string
} & DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>

const Button = ({ arrow, icon, name, className, ...props }: ButtonProps) => {
    const { t } = useTranslation()

    return (
        <button className={`${style.Button} ${className ?? ''}`} {...props}>
            {arrow === 'left' && <icons.left />}
            {icon && createElement(icons[icon])}
            {name && t(name)}
            {arrow === 'right' && <icons.right />}
        </button>
    )
}

export default Button
