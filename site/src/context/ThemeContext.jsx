import { createContext, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../data/config';

const ThemeContext = createContext(null);

const readTheme = () => {
  try {
    return localStorage.getItem(siteConfig.theme.storageKey) || siteConfig.theme.defaultTheme;
  } catch {
    return siteConfig.theme.defaultTheme;
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(siteConfig.theme.storageKey, theme);
    } catch {
      // stockage indisponible : le thème reste appliqué pour la session
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
