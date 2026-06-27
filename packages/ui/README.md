# @sarthak/ui

The design system behind Sarthak Pandey's portfolio — reusable React components
and design tokens, packaged so apps (and Claude Design) can build with them.

## Install / use in the portfolio

It's wired as an npm workspace, so the portfolio can import it directly:

```tsx
import { Button, Card, Tag, ThemeProvider, ThemeToggle } from "@sarthak/ui";
import "@sarthak/ui/styles.css"; // import once, at the app root
```

## Styling model

- **Tokens** are CSS variables (`--bg`, `--accent`, `--surface`, `--border`, …),
  themed via `[data-theme="dark"|"light"]`. `ThemeProvider` sets `data-theme` on
  `<html>` and persists the choice.
- **Components** render semantic class names (`button`, `card`, `tag`, …) whose
  styles live in `styles.css`. There is no Tailwind dependency in the library.

## Components

`Button` · `Card` · `Tag` · `LiveBadge` / `MutedBadge` / `AvailabilityBadge` ·
`StatCard` · `SectionHeader` · `ThemeProvider` / `useTheme` · `ThemeToggle`

## Scripts

| Command | What it does |
| --- | --- |
| `npm run build -w @sarthak/ui` | Build `dist/` (JS + types + `styles.css`) via tsup + esbuild |
| `npm run storybook -w @sarthak/ui` | Run Storybook locally on :6006 |
| `npm run build-storybook -w @sarthak/ui` | Static Storybook build |
| `npm run typecheck -w @sarthak/ui` | Type-check the source |

## Claude Design sync

Once `dist/` and Storybook exist, run `/design-sync` targeting this package to
import the components into claude.ai/design.
