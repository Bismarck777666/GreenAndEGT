import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Button from './Button'
import style from './Button.module.scss'

const lastPages: Record<string, number> = {}

export const useNavigation = (data: any[], title = '', alwaysShow = false, refreshId = '') => {
    const [_page, _setPage] = useState(lastPages[refreshId] || 0)
    const lastData = useRef(data)
    const setPage = (page: number) => {
        _setPage(page)

        if (refreshId) {
            lastPages[refreshId] = page
        }
    }

    useLayoutEffect(() => {
        lastData.current = data

        if (!refreshId) {
            setPage(0)
        }
    }, [data])

    useEffect(() => {
        if (refreshId) {
            setPage(0)
        }
    }, [refreshId])

    if (data.length <= 1 && !alwaysShow) {
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        return [null, 0, () => {}] as const
    }

    const page = data === lastData.current ? _page : lastPages[refreshId] || 0

    const element = (
        <div className={style.Navigation}>
            {title}
            <Button arrow="left" disabled={page === 0} onClick={() => setPage(page - 1)} />
            <span>
                {page + 1}/{data.length}
            </span>
            <Button arrow="right" disabled={page >= data.length - 1} onClick={() => setPage(page + 1)} />
        </div>
    )

    return [element, page, setPage] as const
}
