import { HTMLAttributes, useEffect, useRef, useState } from 'react'
import { DateRange, Range, RangeFocus } from 'react-date-range'
import es from 'date-fns/locale/es'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import { formatDate } from 'i18n'
import { Actions } from 'common/state'
import pageParams from 'common/pageParams'
import Button from 'common/Button/Button'
import { ReactComponent as Icon } from './calendar-icon.svg'
import style from './Calendar.module.scss'

const locales = { es }

const CalendarToggle = ({ range, ...props }: { range: Range } & HTMLAttributes<HTMLDivElement>) => {
    const start = formatDate(range.startDate, 'date')
    const end = formatDate(range.endDate, 'date')
    const content = start === end ? start : `${start} – ${end}`

    return (
        <div className={style.CalendarToggle} {...props}>
            <Icon />
            {content}
        </div>
    )
}

type CalendarProps = {
    range: { startDate: Date; endDate: Date }
    setRange: Actions['setRange']
}

const getMonthTS = (date: Date) => +new Date(`${date.getFullYear()}-${date.getMonth().toString().padStart(2, '0')}`)

export const useCalendar = ({ range, setRange }: CalendarProps) => {
    const [isOpen, setOpen] = useState(false)
    const [preview, setPreview] = useState(range)
    const [focusedRange, setFocusedRange] = useState<RangeFocus>([0, 0])
    const ref = useRef<any>(null)
    const { startDate, endDate } = preview
    const maxDate = new Date()
    const minDate = new Date(new Date().setDate(maxDate.getDate() - 30))
    const onMonthChange = (date: Date) => {
        const month = getMonthTS(date)

        ;(document.querySelector('.rdrPprevButton') as HTMLButtonElement).disabled = month <= getMonthTS(minDate)
        ;(document.querySelector('.rdrNextButton') as HTMLButtonElement).disabled = month >= getMonthTS(maxDate)
    }
    const cancel = () => {
        setOpen(false)
        setFocusedRange([0, 0])
        setPreview(range)
    }
    const save = () => {
        setOpen(false)
        setFocusedRange([0, 0])
        setRange(preview)
    }

    useEffect(() => {
        cancel()
    }, [range])

    useEffect(() => {
        // current implementation scrolls to targetRange.startDate when range changes
        // resulting in jumping if you select endDate (after selecting start) on different month
        if (ref.current?.calendar) {
            // eslint-disable-next-line @typescript-eslint/no-empty-function
            ref.current.calendar.componentDidUpdate = () => {}
        }
    }, [ref.current])

    useEffect(() => onMonthChange(ref.current.calendar.state.focusedDate ?? new Date()))

    const element = (
        <div className={`${style.Wrapper} ${isOpen ? style.Active : ''}`}>
            <CalendarToggle range={range} onClick={() => setOpen(!isOpen)} />

            <div className={`${style.Calendar} ${isOpen ? style.Active : ''}`}>
                <DateRange
                    locale={locales[pageParams.lang as keyof typeof locales]}
                    ref={ref}
                    showDateDisplay={false}
                    showMonthAndYearPickers={false}
                    onChange={({ selection }) => setPreview(selection as any)}
                    ranges={[{ startDate, endDate, key: 'selection' }]}
                    minDate={minDate}
                    maxDate={maxDate}
                    onShownDateChange={onMonthChange}
                    onRangeFocusChange={setFocusedRange}
                    focusedRange={focusedRange}
                    preventSnapRefocus
                />
                <div className={style.FooterActions}>
                    <Button name="cancel" onClick={cancel} />
                    <Button name="ok" onClick={save} />
                </div>
            </div>
        </div>
    )

    return { range, isOpen, element }
}
