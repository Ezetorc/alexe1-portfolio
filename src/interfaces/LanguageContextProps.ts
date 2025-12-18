import { Language } from "../types/Language";

export default interface LanguageContextProps {
  language: Language;
  setLanguage: (language: Language) => void;
  languageSelectorVisible: boolean;
  setLanguageSelectorVisible: (languageSelectorVisible: boolean) => void;
}
