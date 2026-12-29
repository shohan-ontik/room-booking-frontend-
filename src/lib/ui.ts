// Shared class recipes from THEME.md §2.

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500";

export const card = "rounded-xl border border-line bg-card shadow-sm";

export const primaryButton = `rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;

export const ghostButton = `rounded-lg p-2 text-helper transition-colors hover:bg-muted hover:text-heading disabled:pointer-events-none disabled:opacity-40 ${focusRing}`;

export const outlineButton = `rounded-lg border border-line-strong px-3 py-1.5 text-sm font-medium text-body transition-colors hover:bg-muted hover:text-heading disabled:pointer-events-none disabled:opacity-40 ${focusRing}`;

export const dangerButton = `rounded-lg px-3 py-1.5 text-sm font-medium text-helper transition-colors hover:bg-rose-500/15 hover:text-danger ${focusRing}`;

export const field =
  "w-full rounded-lg border border-line-strong bg-card px-3 py-2 text-sm text-heading placeholder:text-helper focus:border-indigo-500 focus:outline-2 focus:outline-indigo-500/30";

const badge =
  "inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-medium shadow-sm";

export const badgeTone = {
  success: `${badge} border-emerald-500/20 bg-emerald-500/10 text-success`,
  warning: `${badge} border-amber-500/20 bg-amber-500/10 text-warning`,
};
