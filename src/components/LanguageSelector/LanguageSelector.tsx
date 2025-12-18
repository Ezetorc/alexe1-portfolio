import { useEffect, useRef } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { Language } from '../../types/Language'
import './LanguageSelector.css'

export function LanguageSelector () {
  const { setLanguage, languageSelectorVisible, setLanguageSelectorVisible } =
    useLanguage()
  const languageSelectorRef = useRef<HTMLElement | null>(null)

  const selectLanguage = (languageSelected: Language) => {
    setLanguage(languageSelected)
    setLanguageSelectorVisible(false)
  }

  useEffect(() => {
    const languageSelector = languageSelectorRef.current
    if (!languageSelector) return

    if (languageSelectorVisible) {
      languageSelector.classList.add('show')
      languageSelector.classList.remove('hide')
    } else {
      languageSelector.classList.add('hide')
      languageSelector.classList.remove('show')
    }
  }, [languageSelectorVisible])

  return (
    <aside className='language-selector' ref={languageSelectorRef}>
      <button onClick={() => selectLanguage('en')}>English</button>
      <button onClick={() => selectLanguage('es')}>Español</button>
    </aside>
  )
}
