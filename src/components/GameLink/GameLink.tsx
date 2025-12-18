import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import { images } from '../../constants/images'
import './GameLink.css'
import { GameLinkType } from '../../types/GameLinkType'

interface GameLinkProps {
  type: GameLinkType
  link: string
}

export function GameLink ({ type, link }: GameLinkProps) {
  const backgroundImage = type != 'privacy' ? images[type] : ''
  const { texts } = useLanguage()

  if (type === 'privacy') {
    return (
      <Link
        className={`game-link ${type}`}
        to={link}
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {texts.privacy}
      </Link>
    )
  } else {
    return (
      <a
        className={`game-link ${type}`}
        href={link}
        target='_blank'
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></a>
    )
  }
}
