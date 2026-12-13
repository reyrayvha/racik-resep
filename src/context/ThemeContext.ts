import { createContext } from 'react';

export type Theme = 'terang' | 'gelap';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
