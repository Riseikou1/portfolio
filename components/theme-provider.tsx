"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const themeChange = "portfolio-theme-change";
const ThemeContext = createContext<{ theme: Theme | null; toggleTheme: () => void }>({
  theme: null,
  toggleTheme: () => {},
});

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function readServerTheme() {
  return null;
}

function subscribe(onThemeChange: () => void) {
  window.addEventListener(themeChange, onThemeChange);
  return () => window.removeEventListener(themeChange, onThemeChange);
}

function toggleTheme() {
  const theme = readTheme() === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem("portfolio-theme", theme);
  } catch {
    // The theme still applies when the browser blocks storage.
  }

  window.dispatchEvent(new Event(themeChange));
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, readServerTheme);

  useEffect(() => {
    if (!theme) return;
    const paper = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
    if (paper) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", paper);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
