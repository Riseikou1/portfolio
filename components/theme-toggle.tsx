"use client";

import { useTheme } from "./theme-provider";
import { MoonIcon, SunIcon } from "./ui-icons";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme !== "light";

  return (
    <button
      className="theme-toggle"
      type="button"
      disabled={theme === null}
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={toggleTheme}
    >
      <SunIcon className="theme-icon-sun" />
      <MoonIcon className="theme-icon-moon" />
    </button>
  );
}
