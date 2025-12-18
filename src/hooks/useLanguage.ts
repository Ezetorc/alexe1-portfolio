import { useContext } from 'react'
import { LanguageContext } from '../context/LanguageContext'
import { dictionaries } from '../constants/dictionaries'

export function useLanguage () {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  const { language } = context
  const texts = dictionaries[language]

  return {
    ...context,
    texts
  }
}
