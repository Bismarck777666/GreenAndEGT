import clubs from './clubs.svg'
import diamonds from './diamonds.svg'
import hearts from './hearts.svg'
import spades from './spades.svg'

const urls = { clubs, diamonds, hearts, spades }

const Icon = ({ name }: { name: keyof typeof urls }) => <img src={urls[name]} />

export default Icon
