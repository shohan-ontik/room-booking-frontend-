# Ontik Portal — Color & Template Theme Guide

A reusable, copy-paste-ready specification of the color palette, CSS variables, typography, motion, and layout template used across the **ONTIK Suite** (`PROJECTPULSE-AI` and `resource-engagement-portal`).

> **Style summary:** Dark-first, crisp **Slate** neutral surfaces, **Ontik Royal Blue** brand mark, **Blue / Indigo** primary interactive accents, high-contrast semantic pills, slim custom scrollbars, glassmorphic sticky headers, and a circular **View Transitions API** theme reveal.

---

## 1. Brand & Core Color Tokens

### Brand Identity (Ontik Mark)

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| **Ontik Royal Blue** | `#1565D8` | `#3B82F6` (`blue-500`) | Logo mark fill (`BrandMark.tsx`) |

### Surfaces, Text & Borders

| Role | Light Mode (Class / Hex) | Dark Mode (Class / Hex) |
| :--- | :--- | :--- |
| **Document `<html>` Base** | `#f8fafc` (`slate-50`) | `#020617` (`slate-950`) |
| **CSS `--background`** *(ProjectPulse)* | `#f8fafc` | `#090d16` |
| **CSS `--foreground`** *(ProjectPulse)* | `#0f172a` (`slate-900`) | `#f1f5f9` (`slate-100`) |
| **Elevated Shell / Sidebar** | `bg-white` (`#ffffff`) | `bg-slate-950` (`#020617`) |
| **Sticky Top Header (Glass)** | `bg-slate-50/80 backdrop-blur` | `bg-slate-950/80 backdrop-blur` |
| **Card / Popover / Modal Surface** | `bg-white` (`#ffffff`) | `bg-slate-900` (`#0f172a`) |
| **Muted Surface / Input / Pill** | `bg-slate-100` (`#f1f5f9`) | `bg-slate-800` (`#1e293b`) |
| **Primary Border** | `border-slate-200` (`#e2e8f0`) | `border-slate-800` (`#1e293b`) |
| **Strong / Input Border** | `border-slate-300` (`#cbd5e1`) | `border-slate-700` (`#334155`) |
| **Primary Heading Text** | `text-slate-900` (`#0f172a`) | `text-slate-100` / `text-white` |
| **Secondary Body Text** | `text-slate-700` (`#334155`) | `text-slate-300` (`#cbd5e1`) |
| **Muted / Helper Text** | `text-slate-500` (`#64748b`) | `text-slate-400` (`#94a3b8`) |
| **List Marker** | `#94a3b8` (`slate-400`) | `#94a3b8` (`slate-400`) |

### Primary Interactive & Semantic Status Colors

| Role | Light Classes | Dark Classes | Typical Use |
| :--- | :--- | :--- | :--- |
| **Primary Action (Indigo)** | `bg-indigo-600 text-white` / `text-indigo-600` | `bg-indigo-500` / `text-indigo-400` | Primary CTAs, active tabs, focus borders (`border-indigo-500`) |
| **Brand / Info (Blue & Sky)** | `bg-blue-500/10 text-blue-600 border-blue-500/20` | `text-sky-400` / `text-blue-400` | PM badges, informational highlights |
| **Success (Emerald)** | `bg-emerald-500/10 text-emerald-700 border-emerald-500/20` | `text-emerald-400` / `bg-emerald-950` | Healthy status, dev role badges, approvals |
| **Warning (Amber)** | `text-amber-700` | `text-amber-400` / `bg-amber-950` | Pending states, leave warnings, late indicators |
| **Danger / Risk (Rose)** | `text-rose-600` / `bg-rose-50` | `text-rose-400` / `bg-rose-950 border-rose-800` | Errors, destructive actions, logout hover, risk alerts |
| **Admin / Special (Purple)** | `bg-purple-500/10 text-purple-600 border-purple-500/20` | `text-purple-400` | Admin role badges |

### Avatar / Space Tag Rotation Palette

Used in `Sidebar.tsx` (`SPACE_AVATAR_COLORS`) to deterministically color workspace/project avatars:

```ts
export const SPACE_AVATAR_COLORS = [
  'bg-indigo-600',
  'bg-amber-600',
  'bg-sky-600',
  'bg-rose-600',
  'bg-cyan-600',
  'bg-emerald-600',
  'bg-violet-600',
];
```

### Data Visualization / Categorical CSS Variables

From `resource-engagement-portal/src/index.css` — tuned for CVD separation on white (`#ffffff`) and `slate-900` (`#0f172a`) surfaces:

```css
:root {
  --att-full: #2a78d6;
  --att-half: #eb6834;
  --att-wfh: #1baf7a;
  --att-late: #eda100;
  --att-early: #8b5cf6;
  --att-unknown: #94a3b8;
}

:where(.dark, .dark *) {
  --att-full: #3987e5;
  --att-half: #d95926;
  --att-wfh: #199e70;
  --att-late: #c98500;
  --att-early: #a78bfa;
  --att-unknown: #64748b;
}
```

---

## 2. Template Layout & Component Recipes

### App Shell Dimensions

- **Top Bar (`TopBar.tsx`):** `sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 px-3 sm:px-6 backdrop-blur gap-2 sm:gap-4`
- **Font Stack:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (`antialiased`)

### Reusable Tailwind Component Classes

```tsx
// Primary Card
"rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"

// Floating Popover / Menu
"rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-xs text-slate-700 dark:text-slate-300 shadow-2xl"

// Primary Button (Indigo)
"rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 text-sm transition-colors"

// Secondary / Ghost Button
"rounded-lg p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"

// Destructive Hover Action (e.g. Logout)
"text-slate-500 dark:text-slate-400 hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"

// Status / Role Badge (replace color family: purple | emerald | blue | indigo | amber | rose)
"inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shadow-sm"
```

---

## 3. Drop-In Setup for Another Project

### Option A: Tailwind CSS v4 (`src/index.css`)

```css
@import "tailwindcss";

/* Explicit class-based dark mode (matches Tailwind v3 darkMode: 'class') */
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --background: #f8fafc;
  --foreground: #0f172a;
  color-scheme: light;

  /* Categorical data viz palette */
  --att-full: #2a78d6;
  --att-half: #eb6834;
  --att-wfh: #1baf7a;
  --att-late: #eda100;
  --att-early: #8b5cf6;
  --att-unknown: #94a3b8;
}

:where(.dark, .dark *) {
  --background: #090d16;
  --foreground: #f1f5f9;
  color-scheme: dark;

  --att-full: #3987e5;
  --att-half: #d95926;
  --att-wfh: #199e70;
  --att-late: #c98500;
  --att-early: #a78bfa;
  --att-unknown: #64748b;
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  margin: 0;
  padding: 0;
}

/* Optional calendar helper patterns */
.cal-weekend {
  background-image: repeating-linear-gradient(
    135deg,
    rgba(71, 85, 105, 0.16) 0px,
    rgba(71, 85, 105, 0.16) 5px,
    transparent 5px,
    transparent 10px
  );
}
:where(.dark, .dark *) .cal-weekend {
  background-image: repeating-linear-gradient(
    135deg,
    rgba(148, 163, 184, 0.14) 0px,
    rgba(148, 163, 184, 0.14) 5px,
    transparent 5px,
    transparent 10px
  );
}

.cal-half-leave-first,
.cal-half-leave-second {
  --half-leave-fill: rgba(254, 243, 199, 0.9);
}
:where(.dark, .dark *) .cal-half-leave-first,
:where(.dark, .dark *) .cal-half-leave-second {
  --half-leave-fill: rgba(146, 64, 14, 0.4);
}
.cal-half-leave-first {
  background-image: linear-gradient(to right, var(--half-leave-fill) 50%, transparent 50%);
}
.cal-half-leave-second {
  background-image: linear-gradient(to left, var(--half-leave-fill) 50%, transparent 50%);
}

/* Hide scrollbars on horizontal tab strips */
.no-scrollbar {
  scrollbar-width: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Slim, theme-aware scrollbars */
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(100, 116, 139, 0.4) transparent;
}
:where(.dark, .dark *) * {
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
}
*::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
*::-webkit-scrollbar-track {
  background: transparent;
}
*::-webkit-scrollbar-thumb {
  background-color: rgba(100, 116, 139, 0.35);
  border-radius: 9999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}
*::-webkit-scrollbar-thumb:hover {
  background-color: rgba(100, 116, 139, 0.55);
}
:where(.dark, .dark *) *::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.3);
}
:where(.dark, .dark *) *::-webkit-scrollbar-thumb:hover {
  background-color: rgba(148, 163, 184, 0.5);
}
*::-webkit-scrollbar-corner {
  background: transparent;
}

/* View Transition theme reveal (pair with viewTransition.ts) */
html.vt-theme::view-transition-old(root),
html.vt-theme::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
html.vt-theme::view-transition-new(root) {
  z-index: 2;
}
html.vt-theme *,
html.vt-theme *::before,
html.vt-theme *::after {
  transition: none !important;
}

/* Motion presets (easing: fast out, gentle settle) */
.motion-modal {
  animation: modal-in 260ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes modal-in {
  from { opacity: 0; transform: translateY(12px) scale(0.97); }
}

.motion-drawer {
  animation: drawer-in 340ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes drawer-in {
  from { transform: translateX(100%); opacity: 0.6; }
}

.motion-pop {
  transform-origin: top center;
  animation: pop-in 180ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes pop-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.96); }
}

.motion-tab-in {
  animation: tab-in 280ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes tab-in {
  from { opacity: 0; transform: translateY(6px); }
}

.motion-icon-swap {
  animation: icon-swap 450ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
@keyframes icon-swap {
  from { opacity: 0; transform: rotate(-120deg) scale(0.4); }
}

@media (prefers-reduced-motion: reduce) {
  .motion-modal,
  .motion-drawer,
  .motion-pop,
  .motion-tab-in,
  .motion-icon-swap {
    animation: none;
  }
}
```

### Option B: Tailwind CSS v3 (`tailwind.config.ts`)

```ts
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
    },
  },
  plugins: [],
};

export default config;
```

### Anti-Flash `<head>` Script

Place inside `<head>` (in `index.html` or Next.js `app/layout.tsx`) to prevent a white flash on dark-mode page loads:

```html
<script>
  (function () {
    try {
      var t = localStorage.getItem('theme');
      var d = t !== 'light'; // default to dark
      document.documentElement.classList.toggle('dark', d);
      document.documentElement.style.backgroundColor = d ? '#020617' : '#f8fafc';
      document.documentElement.style.colorScheme = d ? 'dark' : 'light';
    } catch (e) {}
  })();
</script>
```

### Circular Theme Reveal Helper (`src/lib/viewTransition.ts`)

```ts
import { flushSync } from 'react-dom';

type StartViewTransition = (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };

function getStartViewTransition(): StartViewTransition | null {
  if (typeof document === 'undefined') return null;
  const fn = (document as Document & { startViewTransition?: StartViewTransition }).startViewTransition;
  if (!fn) return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;
  return fn.bind(document);
}

export function withThemeTransition(update: () => void, origin?: { x: number; y: number }): void {
  const vt = getStartViewTransition();
  const root = document.documentElement;
  if (!vt) {
    root.classList.add('vt-theme');
    update();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('vt-theme')));
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  root.classList.add('vt-theme');
  const transition = vt(() => flushSync(update));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove('vt-theme'));
}
```

### React Theme Hook (`src/hooks/useTheme.ts`)

```ts
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { withThemeTransition } from '../lib/viewTransition';

export type Theme = 'dark' | 'light';
export const THEME_STORAGE_KEY = 'theme'; // Ontik Suite uses 'ontik_suite_theme'

export function applyThemeClass(theme: Theme): void {
  if (typeof document === 'undefined') return;
  const isDark = theme === 'dark';
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.style.backgroundColor = isDark ? '#020617' : '#f8fafc';
  root.style.colorScheme = isDark ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('dark');
  const themeRef = useRef<Theme>('dark');

  useEffect(() => {
    let stored: Theme = 'dark';
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {}
    themeRef.current = stored;
    setThemeState(stored);
    applyThemeClass(stored);
  }, []);

  const setTheme = useCallback(
    (next: Theme, options?: { animate?: boolean; origin?: { x: number; y: number } }) => {
      themeRef.current = next;
      if (options?.animate) {
        withThemeTransition(() => applyThemeClass(next), options.origin);
      } else {
        applyThemeClass(next);
      }
      setThemeState(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {}
    },
    [],
  );

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }): Theme => {
      const next: Theme = themeRef.current === 'dark' ? 'light' : 'dark';
      setTheme(next, { animate: true, origin });
      return next;
    },
    [setTheme],
  );

  return { theme, setTheme, toggleTheme };
}
```

### BrandMark SVG Component

```tsx
import React from 'react';

export const BrandMark: React.FC<{ className?: string; title?: string }> = ({
  className = 'w-10 h-10',
  title,
}) => (
  <svg
    viewBox="0 0 40 40"
    className={className}
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
    aria-label={title}
  >
    <g className="fill-[#1565D8] dark:fill-blue-500">
      <circle cx="20" cy="6.5" r="4.3" />
      <circle cx="8.5" cy="14" r="4.3" />
      <circle cx="31.5" cy="14" r="4.3" />
      <circle cx="20" cy="19.5" r="4.3" />
      <circle cx="9.5" cy="27.2" r="2" />
      <circle cx="30.5" cy="27.2" r="2" />
      <circle cx="20" cy="33.5" r="4.2" />
    </g>
  </svg>
);
```

---

## 4. Source Files Referenced

- [PROJECTPULSE-AI/frontend/src/app/globals.css](PROJECTPULSE-AI/frontend/src/app/globals.css)
- [PROJECTPULSE-AI/frontend/tailwind.config.ts](PROJECTPULSE-AI/frontend/tailwind.config.ts)
- [PROJECTPULSE-AI/frontend/src/app/layout.tsx](PROJECTPULSE-AI/frontend/src/app/layout.tsx)
- [PROJECTPULSE-AI/frontend/src/hooks/useSuiteTheme.ts](PROJECTPULSE-AI/frontend/src/hooks/useSuiteTheme.ts)
- [PROJECTPULSE-AI/frontend/src/lib/viewTransition.ts](PROJECTPULSE-AI/frontend/src/lib/viewTransition.ts)
- [PROJECTPULSE-AI/frontend/src/components/layout/TopBar.tsx](PROJECTPULSE-AI/frontend/src/components/layout/TopBar.tsx)
- [PROJECTPULSE-AI/frontend/src/components/layout/Sidebar.tsx](PROJECTPULSE-AI/frontend/src/components/layout/Sidebar.tsx)
- [PROJECTPULSE-AI/frontend/src/components/BrandMark.tsx](PROJECTPULSE-AI/frontend/src/components/BrandMark.tsx)
- [resource-engagement-portal/src/index.css](resource-engagement-portal/src/index.css)
- [resource-engagement-portal/src/hooks/useTheme.ts](resource-engagement-portal/src/hooks/useTheme.ts)
- [resource-engagement-portal/src/lib/viewTransition.ts](resource-engagement-portal/src/lib/viewTransition.ts)
- [resource-engagement-portal/index.html](resource-engagement-portal/index.html)
- [resource-engagement-portal/src/components/BrandMark.tsx](resource-engagement-portal/src/components/BrandMark.tsx)
