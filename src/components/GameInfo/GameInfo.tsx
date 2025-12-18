import { games } from '../../constants/games'
import { GameLink } from '../GameLink/GameLink'
import { ImageSlider } from '../ImageSlider/ImageSlider'
import { Header } from '../Header/Header'
import { useLanguage } from '../../hooks/useLanguage'
import { GameIdentifier } from '../../types/GameIdentifier'
import './GameInfo.css'

interface GameInfoProps {
  identifier: GameIdentifier
  description: string
}

export default function GameInfo ({ identifier }: GameInfoProps) {
  const { texts } = useLanguage()
  const game = games[identifier]
  if (!game) return

  const { playstore, itchio, gamejolt, privacy } = game.links
  const gameTexts = texts.games[identifier]

  return (
    <div className='game-info-wrapper'>
      <div className='game-info'>
        <Header />
        <h2>{gameTexts.name}</h2>
        <p>{gameTexts.description}</p>
        <ImageSlider identifier={identifier} />
        <div className='game-links'>
          {playstore && <GameLink type='playstore' link={playstore} />}
          {itchio && <GameLink type='itchio' link={itchio} />}
          {gamejolt && <GameLink type='gamejolt' link={gamejolt} />}
          {privacy && <GameLink type='privacy' link={privacy} />}
        </div>
      </div>
    </div>
  )
}
