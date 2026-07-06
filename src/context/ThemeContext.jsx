import { createContext, useContext, useEffect, useState } from 'react';

// Create a Context object. Any component wrapped in <ThemeProvider>
// can read/update the theme without passing props down manually
// (this is called "prop drilling", and Context helps us avoid it).
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Initialize theme from localStorage if the user has visited before,
  // otherwise default to 'dark'.
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved || 'dark';
  });

  // Whenever `theme` changes, update the <html> element's class list.
  // Tailwind's `darkMode: 'class'` looks for a "dark"/"light" class here,
  // which is how our CSS knows which color palette to show.
  useEffect(() => {
    const root = document.documentElement; // this is the <html> tag
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Flip between 'dark' and 'light'
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook so components just call useTheme() instead of
// importing useContext + ThemeContext everywhere.
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
