import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../../i18n/useLanguage';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle = () => {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  // The icon shows the current mode, like nuxt.com: moon for dark, sun for light.
  const Icon = theme === 'dark' ? MoonIcon : SunIcon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
      className="cursor-pointer transition-colors rounded-md p-2 text-muted hover:bg-page-elevated hover:text-highlighted focus:outline-hidden focus-visible:ring-2 focus-visible:ring-highlighted focus-visible:ring-inset"
    >
      <Icon key={theme} className="animate-turn h-6 w-6 sm:h-5 sm:w-5" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
