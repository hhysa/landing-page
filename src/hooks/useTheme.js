import { useEffect, useState } from 'react';
import { readSaved, save } from '../storage';

const STORAGE_KEY = 'theme';
const PAGE_COLORS = { light: '#ffffff', dark: '#0a0a0a' };

function savedTheme() {
  const theme = readSaved(STORAGE_KEY);
  return theme === 'light' || theme === 'dark' ? theme : null;
}

// The script in index.html sets the first theme before the page is painted.
// It follows the system setting until the visitor picks one.
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', PAGE_COLORS[theme]);
  }, [theme]);

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      if (!savedTheme()) setTheme(system.matches ? 'dark' : 'light');
    };
    system.addEventListener('change', followSystem);
    return () => system.removeEventListener('change', followSystem);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    save(STORAGE_KEY, next);
  };

  return { theme, toggleTheme };
}
