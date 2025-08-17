import style from './Poker.module.scss'

const cards = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'Q', 'K'] as const
const suits = ['clubs', 'diamonds', 'hearts', 'spades', 'joker'] as const
const images = {
    A: 'aceImage.png',
    J: 'jackImage.png',
    Q: 'queenImage.png',
    K: 'kingImage.png',
}

// images are not provided by BE, using prod ones so they're always available, all 3 pokers share the same images
const imagePrefix = 'https://prod.cdn.amusnet.io/resources/protected/images/game_images/903'

const Card = ({ card, win, held }: { card: number; win?: boolean; held?: boolean }) => {
    const suit = suits[Math.floor(card / 13)]
    const name = cards[card % 13]
    const color = suit === 'clubs' || suit === 'spades' ? 'black' : 'red'

    return (
        <div className={style.Card}>
            {held && <span className={style.held}>HELD</span>}
            <img className={style.CardBack} src={`${imagePrefix}/${suit}.png`} />
            <div className={style.CardValue} style={{ color }}>
                {suit !== 'joker' && name}
            </div>
            {suit !== 'joker' && name in images && (
                <img className={style.CardImage} src={`${imagePrefix}/${images[name as keyof typeof images]}`} />
            )}
            {win && <span className={style.win}>WIN</span>}
        </div>
    )
}

export default Card
