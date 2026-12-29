import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react';
import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { languages } from '../../i18n/languages';
import { useLanguage } from '../../i18n/useLanguage';

const LanguageMenu = () => {
  const { language, t, setLanguage } = useLanguage();

  return (
    <Listbox value={language} onChange={setLanguage}>
      <div className="relative">
        <ListboxButton
          aria-label={`${t.nav.language}: ${language.name}`}
          className="block cursor-pointer transition-colors rounded-md p-2 text-muted hover:bg-page-elevated hover:text-highlighted focus:outline-hidden focus-visible:ring-2 focus-visible:ring-highlighted focus-visible:ring-inset"
        >
          <GlobeAltIcon className="h-6 w-6 sm:h-5 sm:w-5" aria-hidden="true" />
        </ListboxButton>
        <ListboxOptions className="animate-drop absolute end-0 top-full z-20 mt-2 w-36 rounded-md border border-line bg-page p-1 shadow-lg focus:outline-hidden">
          {languages.map((option) => (
            <ListboxOption
              key={option.code}
              value={option}
              lang={option.code}
              className="cursor-pointer rounded-md px-3 py-2 text-sm font-medium text-muted data-focus:bg-page-elevated data-focus:text-highlighted data-selected:text-highlighted"
            >
              {option.name}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
};

export default LanguageMenu;
