import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLanguage } from '../../i18n/useLanguage';
import { sectionIds, site } from '../../site';
import Logo from '../Logo';
import LanguageMenu from './LanguageMenu';
import ThemeToggle from './ThemeToggle';

const linkColors = (current) =>
  current
    ? 'bg-page-elevated text-highlighted'
    : 'text-muted hover:text-highlighted';

const Header = () => {
  const { t } = useLanguage();
  const activeId = useActiveSection(sectionIds);

  return (
    <Disclosure as="header" className="sticky top-0 z-10 border-b border-line bg-page/75 backdrop-blur-lg">
      {({ open }) => (
        <nav aria-label={t.nav.label}>
          <div className="relative mx-auto flex h-16 max-w-page items-center justify-center px-4 md:justify-start sm:px-6 lg:px-8">
            <DisclosureButton className="absolute start-2 inline-flex items-center justify-center rounded-md p-2 text-muted hover:bg-page-elevated hover:text-highlighted focus:outline-hidden focus:ring-2 focus:ring-inset focus:ring-highlighted md:hidden">
              <span className="sr-only">
                {open ? t.nav.closeMenu : t.nav.openMenu}
              </span>
              {open ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </DisclosureButton>
            <Logo className="h-8 w-auto shrink-0" title={site.name} />
            <div className="hidden gap-4 md:ms-6 md:flex">
              {sectionIds.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`rounded-md transition-colors px-3 py-2 text-sm font-medium ${linkColors(id === activeId)}`}
                  aria-current={id === activeId ? 'location' : undefined}
                >
                  {t.nav[id]}
                </a>
              ))}
            </div>
            <div className="absolute end-2 flex md:static md:ms-auto">
              <LanguageMenu />
              <ThemeToggle />
            </div>
          </div>

          <DisclosurePanel className="animate-drop absolute inset-x-0 top-full space-y-1 border-b border-line bg-page px-2 pt-2 pb-3 md:hidden">
            {sectionIds.map((id) => (
              <DisclosureButton
                key={id}
                as="a"
                href={`#${id}`}
                className={`block rounded-md px-3 py-2 text-base font-medium ${linkColors(id === activeId)}`}
                aria-current={id === activeId ? 'location' : undefined}
              >
                {t.nav[id]}
              </DisclosureButton>
            ))}
          </DisclosurePanel>
        </nav>
      )}
    </Disclosure>
  );
};

export default Header;
