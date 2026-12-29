import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import LanguageProvider from '../i18n/LanguageProvider';
import { languages } from '../i18n/languages';
import { sectionIds } from '../site';

const renderApp = () =>
  render(
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );

beforeEach(() => localStorage.clear());

test.each(sectionIds)('nav link to #%s points to a section', (id) => {
  const { container } = renderApp();
  expect(screen.getByRole('link', { name: languages[0].text.nav[id] })).toHaveAttribute('href', `#${id}`);
  expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
});

test('opens and closes the mobile menu', async () => {
  const user = userEvent.setup();
  renderApp();
  expect(screen.getAllByRole('link', { name: 'Services' })).toHaveLength(1);
  await user.click(screen.getByRole('button', { name: 'Open main menu' }));
  expect(screen.getAllByRole('link', { name: 'Services' })).toHaveLength(2);
  await user.click(screen.getByRole('button', { name: 'Close main menu' }));
  expect(screen.getAllByRole('link', { name: 'Services' })).toHaveLength(1);
});

test('switches the theme and remembers it', async () => {
  const user = userEvent.setup();
  renderApp();
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('theme')).toBe('dark');
  await user.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(localStorage.getItem('theme')).toBe('light');
});

const keys = (value, path = '') =>
  typeof value === 'string'
    ? [path]
    : Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`));

test.each(languages)('$name has every translation', ({ text }) => {
  expect(keys(text).sort()).toEqual(keys(languages[0].text).sort());
});

test('switches the language, sets the direction and remembers it', async () => {
  const user = userEvent.setup();
  const { unmount } = renderApp();
  await user.click(screen.getByRole('button', { name: /change language/i }));
  await user.click(screen.getByRole('option', { name: 'العربية' }));
  expect(screen.getByRole('link', { name: 'الخدمات' })).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute('lang', 'ar');
  expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  unmount();
  renderApp();
  expect(screen.getByRole('link', { name: 'الخدمات' })).toBeInTheDocument();
});

test('shows working contact links', () => {
  renderApp();
  const href = (name) => screen.getByRole('link', { name }).getAttribute('href');
  expect(href(/^email/i)).toMatch(/^mailto:\S+@\S+$/);
  expect(href(/^whatsapp/i)).toMatch(/^https:\/\/wa\.me\/\d+$/);
  expect(href(/^phone/i)).toMatch(/^tel:\+\d+$/);
  expect(href(/^linkedin/i)).toMatch(/^https:\/\/www\.linkedin\.com\/in\/\S+$/);
});
