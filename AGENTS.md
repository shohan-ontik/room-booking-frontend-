<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Folder structure

- **Pages:** all routes live in `src/app/`. Keep each `page.tsx` thin: it composes components and doesn't hold large blocks of UI.
- **Page components:** components that belong to one page live in `src/components/pages/<page-name>/`, not next to the route in `src/app/`. Name the folder after the route.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  # /
│   └── bookings/
│       └── page.tsx              # /bookings
└── components/
    └── pages/
        ├── home/                 # components for /
        └── bookings/             # components for /bookings
            └── BookingList.tsx
```

The `bookings` names are examples.

## React / TypeScript

- Use TypeScript types for component props.
- Prefer existing project components and helpers before adding new abstractions.
- Keep changes scoped to the requested behavior.
- If any file grows beyond 200 lines, divide it into separate focused components or helpers.

## UI theme

All UI work must follow the Ontik Suite theme in [THEME.md](THEME.md). Read it before you write or restyle any component.

- Design dark-first with Slate neutral surfaces, Indigo primary actions, and the semantic colors THEME.md defines (Emerald, Amber, Rose, Purple, Blue/Sky). Don't invent new colors.
- This project uses Tailwind CSS v4, so follow **Option A**, not Option B. Color names are in `tailwind.config.ts` (loaded by `@config` in `src/app/globals.css`), and their light and dark values are in `globals.css`. Update both when you add a color.
- Dark mode is class-based (`.dark` on `<html>`) and is the default. Use the anti-flash `<head>` script from THEME.md in `src/app/layout.tsx`.
- Reuse the component recipes (card, popover, buttons, badges), motion presets, and scrollbar styles from THEME.md. Don't write one-off styles.
- The source-file links in THEME.md §4 point to other repos. They are not in this project.

@THEME.md
