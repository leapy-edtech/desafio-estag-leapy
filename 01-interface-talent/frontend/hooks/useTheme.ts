// Custom hook for theme management
"use client";

import { useEffect, useState } from "react";
import type { Theme } from "@/lib/theme";
import {
  getStoredTheme,
  setStoredTheme,
  applyTheme,
  getEffectiveTheme,
} from "@/lib/theme";

/**
 * Hook to manage theme state and persistence
 * Provides current theme, effective theme, and function to change theme
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => getStoredTheme());
  const [effectiveTheme, setEffectiveTheme] = useState<"light" | "dark">(() =>
    getEffectiveTheme()
  );

  useEffect(() => {
    // Apply theme on mount and when theme changes
    applyTheme(theme);
    setEffectiveTheme(getEffectiveTheme());
    
    // Listen for system theme changes if theme is "system"
    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      
      const handleChange = () => {
        applyTheme("system");
        setEffectiveTheme(getEffectiveTheme());
      };
      
      // Modern browsers
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
      }
      // Legacy browsers
      else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    }
  }, [theme]);

  const changeTheme = (newTheme: Theme) => {
    setStoredTheme(newTheme);
    setTheme(newTheme);
    applyTheme(newTheme);
    setEffectiveTheme(getEffectiveTheme());
  };

  return {
    theme,
    effectiveTheme,
    changeTheme,
  };
}

