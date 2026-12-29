import type { Config } from "tailwindcss";

// Color names only. The light and dark values live in src/app/globals.css,
// which loads this file through `@config`. See THEME.md for the full palette.
const config: Config = {
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: "var(--brand)",

        // Surfaces
        shell: "var(--shell)",
        card: "var(--card)",
        muted: "var(--muted)",

        // Borders
        line: {
          DEFAULT: "var(--line)",
          strong: "var(--line-strong)",
        },

        // Text
        heading: "var(--heading)",
        body: "var(--body)",
        helper: "var(--helper)",

        // Actions and statuses
        primary: "var(--primary)",
        info: "var(--info)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        special: "var(--special)",

        // Charts and calendar categories
        att: {
          full: "var(--att-full)",
          half: "var(--att-half)",
          wfh: "var(--att-wfh)",
          late: "var(--att-late)",
          early: "var(--att-early)",
          unknown: "var(--att-unknown)",
        },
      },
    },
  },
};

export default config;
