import React, { useEffect, useRef, useState } from 'react'
import ComplianceLabel from './ComplianceLabel'
import ComplianceTimer from './ComplianceTimer'

import { useConfigurationStore } from '@stores'

import { useOpacityToggle } from '@hooks'
import { formatMoney } from '@utils/money'
import {
    BetMessage,
    ChangeOpacityComponents,
    GameUIMessageCommand,
    GameUIMessageScope,
    GameUIMessageType,
    SetTotalSessionBetMessage,
    SetTotalSessionWinMessage,
    ShowMessage,
} from 'game-ui-types'

const Compliance: React.FC = () => {
    const [totalBet, setTotalBet] = useState(0)
    const [totalWin, setTotalWin] = useState(0)
    const [gameNumber, setGameNumber] = useState('-1')
    const [shouldShowChanceOfMaxWin, setShouldShowChanceOfMaxWin] = useState(false)
    const [rtp, setRtp] = useState(0)
    const { localization, chanceOfMaxWinProbability, getComponentConfig, sendTotalsInfo } = useConfigurationStore()
    const complianceConfig = getComponentConfig('Compliance')
    const complianceColLeftConfig = getComponentConfig('ComplianceColLeft')
    const complianceColCenterConfig = getComponentConfig('ComplianceColCenter')
    const complianceColRightConfig = getComponentConfig('ComplianceColRight')
    const shouldUseUTCTime = useConfigurationStore((state) => state.shouldShowUTCTime)
    const complianceComponent = useRef<HTMLDivElement | null>(null)

    useOpacityToggle(ChangeOpacityComponents.COMPLIANCE, complianceComponent)

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            const { data: rawData, type, scope } = event.data

            if (rawData?.command === GameUIMessageCommand.SHOW) {
                const data = rawData as ShowMessage
                // for local and remote games
                const initGameNumber = data.gameNumber || data?.complex?.currentState?.gameNumber || ''

                setShouldShowChanceOfMaxWin(data.shouldShowChanceOfMaxWin ?? false)
                setRtp(data.settings.rtp)
                setGameNumber(initGameNumber)
            } else if (rawData?.command === GameUIMessageCommand.BET) {
                const data = rawData as BetMessage

                setGameNumber(data.gameNumber)
            }

            if (scope === GameUIMessageScope.COMPLIANCE) {
                switch (type) {
                    case GameUIMessageType.SET_TOTAL_SESSION_BET: {
                        const data = event.data as SetTotalSessionBetMessage

                        setTotalBet(data.value)
                        break
                    }
                    case GameUIMessageType.SET_TOTAL_SESSION_WIN: {
                        const data = event.data as SetTotalSessionWinMessage

                        setTotalWin(data.value)
                        break
                    }
                }
            }
        }

        window.addEventListener('message', handleMessage, false)

        return () => {
            window.removeEventListener('message', handleMessage, false)
        }
    }, [])

    return (
        <div
            ref={complianceComponent}
            className={`bottom-0 absolute left-0 w-full bg-[#000] ${complianceConfig.styles}`}
        >
            <div className={complianceColLeftConfig.styles}>
                {sendTotalsInfo && (
                    <ComplianceLabel
                        id="compliance-total-bet"
                        label={`${localization.totalBet.toUpperCase()}:`}
                        value={formatMoney(totalBet)}
                        isMoneyLabel={true}
                    />
                )}
                <ComplianceLabel id="compliance-game-number" value={gameNumber} />
            </div>

            {shouldShowChanceOfMaxWin && (
                <div className={complianceColCenterConfig.styles}>
                    <ComplianceLabel id="compliance-rtp" label="RTP:" value={`${rtp}%`} className="justify-center" />
                    <ComplianceLabel
                        id="compliance-max-win"
                        label={`${localization.chanceOfMaxWin.toUpperCase()}:`}
                        value={chanceOfMaxWinProbability}
                        className="justify-center"
                    />
                </div>
            )}

            <div className={complianceColRightConfig.styles}>
                {sendTotalsInfo && (
                    <ComplianceLabel
                        id="compliance-total-win"
                        label={`${localization.totalWin.toUpperCase()}:`}
                        value={formatMoney(totalWin)}
                        isMoneyLabel={true}
                        className="justify-end"
                    />
                )}
                <ComplianceTimer isUTC={shouldUseUTCTime} />
            </div>
        </div>
    )
}

export default Compliance
