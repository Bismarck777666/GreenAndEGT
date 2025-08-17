import pageParams from 'common/pageParams'
import { formatDate } from 'i18n'
import { useTranslation } from 'react-i18next'
import Section from 'common/Section/Section'
import Navigation from 'Game/Navigation'
import JackpotSection from 'common/JackpotSection/JackpotSection'
import FootballThrillEngine from './Components/FootballThrillEngine'
import { FootballThrill } from './gameTypes'
import style from './FootballThrill.module.scss'

export const GameSummary = ({ game }: { game: FootballThrill | null }) => {
    const { t } = useTranslation('home')

    if (!game) {
        return null
    }

    const date = formatDate(new Date(game.time ?? new Date()))
    const playerBets =
        game.rounds[0].playerBets.filter((x) => x.playerUid === pageParams.playerUid)[0] ?? game.rounds[0].playerBets[0]

    return (
        <>
            {!pageParams.isGamePreview && <Navigation />}
            <FootballThrillEngine football={game} />
            {!pageParams.isGamePreview && (
                <>
                    <Section
                        className={style.TableSection}
                        fields={['totalBet', 'winAmount']}
                        data={[
                            {
                                totalBet: playerBets.betAmount ?? 0,
                                winAmount: playerBets.winAmount ?? 0,
                            },
                        ]}
                    />
                    {playerBets?.jackpotWin && (
                        <JackpotSection
                            jackpotType={playerBets.jackpotWin.jackpotType}
                            level={playerBets.jackpotWin.level}
                            winAmount={playerBets.jackpotWin.winAmount}
                            currency={playerBets.currency}
                        />
                    )}
                    <div className={style.Container}>
                        <span>{t('timeKeno')}</span>
                        <span className={style.WhiteFont}>
                            <b>{date}</b>
                        </span>
                    </div>
                    <Section
                        className={style.Section}
                        fields={['gameNumber', 'status']}
                        data={[
                            {
                                gameNumber: game.gameNumber ?? '',
                                status: game.status === 'COMPLETED' ? t('finished') : t('pending'),
                            },
                        ]}
                    />
                </>
            )}
        </>
    )
}

export default GameSummary
