import { createContext, useState, ReactNode, useEffect } from 'react'
import { Language } from '../types/Language'
import LanguageContextProps from '../interfaces/LanguageContextProps'

export const LanguageContext = createContext<LanguageContextProps | undefined>(
  undefined
)

export function LanguageProvider ({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')
  const [languageSelectorVisible, setLanguageSelectorVisible] = useState(false)

  useEffect(() => {
    const lastLanguage = window.localStorage.getItem('language')
    if (lastLanguage) {
      setLanguage(lastLanguage as Language)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem('language', language)
  }, [language])

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        languageSelectorVisible,
        setLanguageSelectorVisible
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
