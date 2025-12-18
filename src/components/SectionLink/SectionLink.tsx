import { scrollToSection } from '../../utils/scrollToSection'
import { name } from '../../constants/general'
import './SectionLink.css'

interface SectionLinkProps {
  elementId: string
  text: string
  image: string
  title: string
}

export function SectionLink ({
  elementId,
  text,
  image,
  title
}: SectionLinkProps) {
  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    const pageTitle = `${name}: ${title}`
    scrollToSection(elementId, event, pageTitle)
  }

  return (
    <a href='#' onClick={handleClick} className='link-section'>
      <span>{text}</span>
      <img src={image} alt='Icon' />
    </a>
  )
}
