import React, { useEffect, useState } from "react";

const THEME_KEY = "todo-theme";

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const fromLs = localStorage.getItem(THEME_KEY) as "light" | "dark" | null;
    if (fromLs) return fromLs;

    const preferDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark").matches;
    return preferDark ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      arta-label="toggle theme"
    >
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
};
