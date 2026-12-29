import ar from './ar';
import en from './en';
import sq from './sq';
import tr from './tr';

// Every language file must have the same keys as en.js.
export const languages = [
  { code: 'en', name: 'English', dir: 'ltr', text: en },
  { code: 'sq', name: 'Shqip', dir: 'ltr', text: sq },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', text: tr },
  { code: 'ar', name: 'العربية', dir: 'rtl', text: ar },
];

export const findLanguage = (code) =>
  languages.find((language) => language.code === code);
