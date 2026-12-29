import { withThemeTransition } from "@/lib/viewTransition";

const THEME_STORAGE_KEY = "theme";

/** Flips the theme on <html> and saves it for the script in the root layout. */
export function toggleTheme(origin?: { x: number; y: number }): void {
  const root = document.documentElement;
  const isDark = !root.classList.contains("dark");

  withThemeTransition(() => {
    root.classList.toggle("dark", isDark);
    root.style.backgroundColor = isDark ? "#020617" : "#f8fafc";
    root.style.colorScheme = isDark ? "dark" : "light";
  }, origin);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}
