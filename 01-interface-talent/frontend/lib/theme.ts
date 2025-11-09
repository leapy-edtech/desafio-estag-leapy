// Theme management utilities
// Handles theme persistence and system preference detection

export type Theme = "light" | "dark" | "system";

const THEME_STORAGE_KEY = "theme-preference";

/**
 * Gets the current theme preference from localStorage
 */
export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  
  const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
  return stored || "system";
}

/**
 * Stores the theme preference in localStorage
 */
export function setStoredTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

/**
 * Gets the effective theme (resolves "system" to actual light/dark)
 */
export function getEffectiveTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  
  const stored = getStoredTheme();
  
  if (stored === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  
  return stored;
}

/**
 * Applies the theme to the document
 */
export function applyTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  
  const effective = theme === "system" 
    ? getEffectiveTheme() 
    : theme;
  
  const root = document.documentElement;
  
  if (effective === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.setAttribute("data-theme", "light");
  }
}

/**
 * Initializes theme on page load
 */
export function initTheme(): void {
  const theme = getStoredTheme();
  applyTheme(theme);
  
  // Listen for system theme changes
  if (theme === "system") {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener(
      "change",
      () => applyTheme("system")
    );
  }
}

