import { ViewportType } from 'game-ui-types'

export const betSliderConfig = {
    [ViewportType.MOBILE_PORTRAIT]: {
        sideExtraSpaceNoGap: 29,
        itemWidth: 136,
        gap: 12,
    },
    [ViewportType.MOBILE_LANDSCAPE]: {
        sideExtraSpaceNoGap: 35,
        itemWidth: 136,
        gap: 8,
    },
    [ViewportType.DESKTOP]: {
        sideExtraSpaceNoGap: 36,
        itemWidth: 136,
        gap: 8,
    },
}
