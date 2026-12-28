import { useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const ThemeProvider = ({ children }) => {
  const AppThemeName = "skymart-theme";

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(AppThemeName);

    const isTheme = ["light", "dark"].includes(savedTheme);

    if (isTheme) {
      return savedTheme;
    }

    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(AppThemeName, theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
