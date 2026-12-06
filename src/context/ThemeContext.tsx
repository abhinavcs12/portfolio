import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemeId = "ivory" | "dark" | "sage";

export const THEMES: { id: ThemeId; label: string; swatch: string }[] = [
  { id: "ivory", label: "Warm Ivory", swatch: "#F3F0E9" },
  { id: "dark", label: "Immersive Dark", swatch: "#20251F" },
  { id: "sage", label: "Forest Sage", swatch: "#DFE5DA" },
];

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem("portfolio-theme-v3") as ThemeId | null;
    if (saved && ["ivory", "dark", "sage"].includes(saved)) {
      return saved;
    }
    return "ivory";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-ivory", "theme-dark", "theme-sage");
    root.classList.add(`theme-${theme}`);
    localStorage.setItem("portfolio-theme-v3", theme);
  }, [theme]);

  const setTheme = (nextTheme: ThemeId) => {
    const apply = () => setThemeState(nextTheme);
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (
      doc.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
