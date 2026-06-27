"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export interface ThemeToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

/**
 * Round icon button that flips between light and dark. Must be rendered
 * inside a {@link ThemeProvider}.
 */
export const ThemeToggle = ({ className = "", ...props }: ThemeToggleProps) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`theme-toggle ${className}`.trim()}
      {...props}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
};
