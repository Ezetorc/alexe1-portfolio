import { githubAuthor } from '../../constants/general'
import { links } from '../../constants/links'
import { useLanguage } from '../../hooks/useLanguage'
import { TikTokIcon, YoutubeIcon, XIcon, PlayStoreIcon } from '../Icons/Icons'
import { MediaLink } from '../MediaLink/MediaLink'
import './Footer.css'

export function Footer () {
  const { texts } = useLanguage()

  return (
    <footer>
      <MediaLink href={links.tiktok} icon={<TikTokIcon />} />
      <MediaLink href={links.youtube} icon={<YoutubeIcon />} />
      <MediaLink href={links.x} icon={<XIcon />} />
      <MediaLink href={links.playstore} icon={<PlayStoreIcon />} />

      <a className='footer__page-credits' href={githubAuthor} target='_blank'>
        {texts.credits}
      </a>
    </footer>
  )
}
