import { games } from '../../constants/games'
import { useLanguage } from '../../hooks/useLanguage'
import { GameIdentifier } from '../../types/GameIdentifier'
import { Header } from '../Header/Header'
import './Privacy.css'

interface PrivacyProps {
  identifier: GameIdentifier
}

export function Privacy ({ identifier }: PrivacyProps) {
  const { texts } = useLanguage()
  const { privacyText } = games[identifier]
  const { name } = texts.games[identifier]

  return (
    <div className='privacy-page-wrapper'>
      <div className='privacy-page'>
        <Header />
        <h2>{name} Privacy Policy</h2>
        <pre>{privacyText}</pre>
      </div>
    </div>
  )
}
