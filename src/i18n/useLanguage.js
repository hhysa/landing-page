import { createContext, useContext } from 'react';

export const LanguageContext = createContext(null);

// Returns { language, t, setLanguage }, where t holds the translated text.
export const useLanguage = () => useContext(LanguageContext);
