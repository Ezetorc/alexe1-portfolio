import { images } from '../../constants/images'
import { Game } from '../Game/Game'
import { paths } from '../../constants/paths'
import { useLanguage } from '../../hooks/useLanguage'
import './Games.css'

export function Games () {
  const { texts } = useLanguage()
  const kryptoImage =
    typeof images.krypto === 'object' && 'thumbnail' in images.krypto
      ? images.krypto.thumbnail
      : ''
  const theNorisProjectImage =
    typeof images.theNorisProject === 'object' &&
    'thumbnail' in images.theNorisProject
      ? images.theNorisProject.thumbnail
      : ''

  return (
    <section id='games'>
      <div className='games-container'>
        <Game
          to={paths.krypto}
          imagePath={kryptoImage}
          gameName={texts.games.krypto.name}
        />

        <Game
          to={paths.theNorisProject}
          imagePath={theNorisProjectImage}
          gameName={texts.games.theNorisProject.name}
        />
      </div>
    </section>
  )
}
