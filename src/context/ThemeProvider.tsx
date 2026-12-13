import { useCallback, useEffect, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ThemeContext, type Theme } from './ThemeContext';

const isTheme = (value: unknown): value is Theme => value === 'terang' || value === 'gelap';

function initialTheme(): Theme {
  // index.html sudah menulis data-theme sebelum React dimuat.
  return document.documentElement.dataset.theme === 'gelap' ? 'gelap' : 'terang';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>('racik:tema', initialTheme(), isTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'gelap' ? '#111D18' : '#1F4D3A');
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'gelap' ? 'terang' : 'gelap')),
    [setTheme],
  );

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
