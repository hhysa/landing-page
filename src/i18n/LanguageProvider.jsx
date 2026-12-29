import { useLayoutEffect, useState } from 'react';
import { site } from '../site';
import { readSaved, save } from '../storage';
import { findLanguage, languages } from './languages';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'language';

// The saved choice, then the browser's languages, then English.
function initialLanguage() {
  const codes = [
    readSaved(STORAGE_KEY),
    ...navigator.languages.map((tag) => tag.split('-')[0]),
  ];
  return codes.map(findLanguage).find(Boolean) ?? languages[0];
}

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(initialLanguage);
  const { code, dir, text } = language;

  useLayoutEffect(() => {
    document.documentElement.lang = code;
    document.documentElement.dir = dir;
    document.title = `${site.name} | ${text.meta.title}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', text.meta.description);
  }, [code, dir, text]);

  const changeLanguage = (next) => {
    setLanguage(next);
    save(STORAGE_KEY, next.code);
  };

  return (
    <LanguageContext value={{ language, t: text, setLanguage: changeLanguage }}>
      {children}
    </LanguageContext>
  );
};

export default LanguageProvider;
