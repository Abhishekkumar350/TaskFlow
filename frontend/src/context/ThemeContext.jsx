import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

// Global dark-mode state, persisted to localStorage. We keep the app's existing
// prop-drilled `dark` boolean pattern — pages/layout read `dark` here and pass it
// down to leaf components — rather than toggling a global `.dark` class.
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleDark = () => setDark((value) => !value);

  return (
    <ThemeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }

  return context;
}

export default ThemeContext;
