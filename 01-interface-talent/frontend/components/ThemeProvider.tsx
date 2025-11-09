// Theme provider component that initializes theme on mount
"use client";

import { useEffect } from "react";
import { initTheme } from "@/lib/theme";

/**
 * Provider component that initializes theme on client-side
 * This prevents flash of wrong theme on page load
 */
export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    initTheme();
  }, []);

  return <>{children}</>;
}

