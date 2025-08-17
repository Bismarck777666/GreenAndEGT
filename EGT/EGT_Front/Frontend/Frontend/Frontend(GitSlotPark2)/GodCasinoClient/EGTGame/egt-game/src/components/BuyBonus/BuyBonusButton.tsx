import React, { useRef } from 'react'
import { useOpacityToggle, useShrinkTextToFit } from '@hooks'
import { useBuyBonusStore, useConfigurationStore, useSpinButtonSectionStore } from '@stores'
import { getBuyBonusDoubleXPositions } from '@utils/misc'
import buyBonusImage from '@assets/buy-bonus/button-buybonus-default-enabled.svg'
import buyBonusActiveImage from '@assets/buy-bonus/button-buybonus-active-enabled.svg'
import buyBonusDefaultImage from '@assets/buy-bonus/button-buybonus-default-enabled-multi.svg'
// import wildCountLabelBackground from '@assets/buy-bonus/button-label-buybonus-active-hovered.svg'
import { buildAtlasImageStyles } from '@utils/buildAtlasImageStyles'

import { ChangeOpacityComponents, ViewportType } from 'game-ui-types'

interface BuyBonusButtonProps {
    onClick: () => void
}

const SELECTED_FEATURE_IMAGE_NAME = 'buy-bonus-button-image-card-01.png'

// TODO: move this function in misc.ts
export const renderMultilineText = (
    text: string,
    firstWordStyle?: React.CSSProperties,
    restWordStyle?: React.CSSProperties
): React.JSX.Element[] => {
    const [firstWord, ...restWords] = text.split(' ')

    return [
        <div key="first" style={firstWordStyle}>
            {firstWord}
        </div>,
        ...restWords.map((word, index) => (
            <div key={index} style={restWordStyle}>
                {word}
            </div>
        )),
    ]
}

const BuyBonusButton: React.FC<BuyBonusButtonProps> = ({ onClick }) => {
    const {
        viewport,
        getComponentConfig,
        computedReelSizes,
        gameType,
        localization,
        hasDoubleChance,
        buyBonusConfig: { shouldTheFeatureStayActive },
    } = useConfigurationStore()
    const { isAutoplaySectionOpened, isBetSectionOpened, isLeftHandMode, isLongPress, isSpaceKeyPressed } =
        useSpinButtonSectionStore()
    const { isMultiChoiceToggled, selectedFeature, findElementByImageName, selectedFeatureIndex, showModal } =
        useBuyBonusStore()
    const buyBonusButtonConfig = getComponentConfig('BuyBonusButton')
    const doubleChanceButtonConfig = getComponentConfig('DoubleChanceButton')

    const buyBonusComponent = useRef<HTMLButtonElement | null>(null)
    const buyBonusLabelRef = useRef<HTMLDivElement | null>(null)
    const activeLabelRef = useRef<HTMLDivElement | null>(null)
    const buyBonusButtonPosition = { ...buyBonusButtonConfig.position }
    const buyBonusText = localization.bonusSystem.buyBonus
    const [firstWord, ...restWords] = buyBonusText.split(' ')

    const { isComponentInteractive } = useOpacityToggle(ChangeOpacityComponents.BUY_BONUS_BUTTON, buyBonusComponent, 0)
    const activeConditions = isComponentInteractive && !showModal && (isLongPress || isSpaceKeyPressed)
    const buyBonusTextStyle = shouldTheFeatureStayActive ? 'mt-[10px]' : '' // TODO: this will be removed when the design is finalized

    useShrinkTextToFit({
        refresh: [isMultiChoiceToggled, selectedFeature, firstWord, restWords],
        designFontSize: 31,
        bounds: { width: 116, height: 130 }, // TODO: use the actual dimensions from the config
        textRef: buyBonusLabelRef,
    })

    useShrinkTextToFit({
        refresh: [isMultiChoiceToggled, selectedFeature, localization.bonusSystem.active],
        designFontSize: 26,
        bounds: { width: 108, height: 130 }, // TODO: use the actual dimensions from the config
        textRef: activeLabelRef,
    })

    if (viewport === ViewportType.DESKTOP || viewport === ViewportType.MOBILE_LANDSCAPE) {
        const reelSizes = computedReelSizes()[viewport]

        const positions = getBuyBonusDoubleXPositions(
            gameType,
            isLeftHandMode,
            buyBonusButtonConfig,
            doubleChanceButtonConfig,
            reelSizes,
            true,
            hasDoubleChance
        )

        buyBonusButtonPosition!.left = positions.buyBonusX.left
        buyBonusButtonPosition!.right = positions.buyBonusX.right
    }

    // const backgroundImage = isMultiChoiceToggled ? buyBonusActiveImage : buyBonusImage

    const renderBackgroundImage = () => {
        if (shouldTheFeatureStayActive) {
            return isMultiChoiceToggled ? buyBonusActiveImage : buyBonusDefaultImage
        }

        return buyBonusImage
    }

    const renderMainText = () => {
        return (
            <div ref={buyBonusLabelRef} className={buyBonusTextStyle}>
                {renderMultilineText(buyBonusText, { fontSize: '1.4em' }, { fontSize: '1.1em' })}
            </div>
        )
    }

    const renderToggledFeature = () => {
        // TODO: uncomment when it is decided if the active label should be displayed
        // const { active } = localization.bonusSystem

        const imageData =
            findElementByImageName(`buy-bonus-button-image-card-0${selectedFeatureIndex + 1}.png`) ||
            findElementByImageName(SELECTED_FEATURE_IMAGE_NAME)

        return (
            <div className="relative flex flex-col items-center w-full h-full mt-[-10px]">
                {/* <div className="absolute top-[-1px] left-[-5px]">
                    <img
                        src={wildCountLabelBackground}
                        alt="Wild Count Label Background"
                        className="w-full h-full object-cover rounded-t-[8px]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-[44px] w-[47px] h-[47px] font-black bg-gradient-to-b from-[#A8A8A8] via-white to-[#A8A8A8] bg-clip-text text-transparent">
                        {selectedFeatureIndex + 1}
                    </div>
                </div> */}
                <div
                    style={{
                        ...buildAtlasImageStyles(imageData!.atlasName, imageData!.value),
                    }}
                    className="w-full h-full object-cover rounded-t-[8px]"
                />
                {/* <div
                    ref={activeLabelRef}
                    className="text-[26px] mt-[-3px] font-black bg-gradient-to-b from-[#A8A8A8] via-white to-[#A8A8A8] bg-clip-text text-transparent"
                >
                    {active}
                </div> */}
            </div>
        )
    }

    return (
        <button
            ref={buyBonusComponent}
            className="absolute focus:outline-none"
            onClick={onClick}
            style={{
                ...buyBonusButtonConfig.dimensions,
                ...buyBonusButtonPosition,
                zIndex: isAutoplaySectionOpened || isBetSectionOpened ? 10 : 11,
                backgroundImage: `url(${renderBackgroundImage()})`,
                backgroundSize: 'cover',
                display: 'flex',
                justifyContent: 'center',
                padding: '17px 10px',
                opacity: activeConditions ? 0.5 : 1,
                pointerEvents: activeConditions ? 'none' : 'auto',
            }}
        >
            <div className="text-white font-bold leading-none flex flex-col items-center justify-between w-full h-full [text-shadow:0px_2px_0px_black]">
                {isMultiChoiceToggled ? renderToggledFeature() : renderMainText()}
            </div>
        </button>
    )
}

export default BuyBonusButton
