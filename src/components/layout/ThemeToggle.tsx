"use client";

import { MoonIcon, SunIcon } from "@/components/icons";
import { toggleTheme } from "@/lib/theme";
import { ghostButton } from "@/lib/ui";

export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      className={ghostButton}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
    >
      {/* CSS picks the icon, so it is right before hydration too. */}
      <SunIcon className="motion-icon-swap hidden h-5 w-5 dark:block" />
      <MoonIcon className="motion-icon-swap h-5 w-5 dark:hidden" />
    </button>
  );
}
