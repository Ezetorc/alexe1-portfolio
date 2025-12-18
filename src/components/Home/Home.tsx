import { useLanguage } from '../../hooks/useLanguage'
import { images } from '../../constants/images'
import { SectionLink } from '../SectionLink/SectionLink'
import './Home.css'

export function Home () {
  const { texts } = useLanguage()
  const contactImage = typeof images.contact === 'string' ? images.contact : ''
  const gamesImage = typeof images.games === 'string' ? images.games : ''
  const aboutImage = typeof images.about === 'string' ? images.about : ''

  return (
    <section id='home'>
      <SectionLink
        elementId='contact'
        text={texts.sections.contact}
        image={contactImage}
        title={texts.sections.contact}
      />
      <SectionLink
        elementId='games'
        text={texts.sections.games}
        image={gamesImage}
        title={texts.sections.games}
      />
      <SectionLink
        elementId='about'
        text={texts.sections.about}
        image={aboutImage}
        title={texts.sections.about}
      />
    </section>
  )
}
