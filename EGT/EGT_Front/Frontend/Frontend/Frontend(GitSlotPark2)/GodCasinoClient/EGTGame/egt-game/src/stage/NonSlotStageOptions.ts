import { ResolutionType, StageConfig } from './Stage'

// TD-TallDevice -> used by old non-slot games
export type NonSlotResolutionType = Exclude<ResolutionType, '810p'> | 'TD'

export class NonSlotStageOptions {
    static getDimensions() {
        return {
            S: { desktop: [1920, 1080], mobile: [960, 540] },
            Ms: { desktop: [1920, 1080], mobile: [1440, 810] },
            M: { desktop: [1440, 810], mobile: [1440, 810] },
            TD: { desktop: [1920, 1080], mobile: [1170, 540] },
        }
    }

    static getStageConfig(
        isMobile: boolean,
        resolutionType: NonSlotResolutionType,
        isTallDeviceMode?: boolean
    ): StageConfig {
        const deviceType = isMobile ? 'mobile' : 'desktop'

        const [width, height] = this.getDimensions()[isTallDeviceMode ? 'TD' : resolutionType][deviceType]

        const isUpscale = resolutionType.includes('Ms')
        const config: StageConfig = {
            canvasWidth: width,
            canvasHeight: height,
            stageWidth: width,
            stageHeight: height,
            visibleWidth: width,
            visibleHeight: height,
        }

        if (isUpscale) {
            config.contentBaseWidth = width
            config.contentBaseHeight = height
        }

        return config
    }
}
