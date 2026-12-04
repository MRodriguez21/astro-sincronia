## Development

Next.js 16 (App Router) with TypeScript, React 19 and CSS Modules. pnpm is the package manager.

```
pnpm dev        # dev server on http://localhost:3000
pnpm build      # production build (every route is prerendered)
pnpm typecheck  # tsc --noEmit
pnpm start      # serve the production build
```

## Layout

- `src/app/`: routes (`page.tsx` + `page.module.css`), the root `layout.tsx`, `not-found.tsx`, self-hosted fonts in `fonts/` loaded by `fonts.ts`.
- `src/components/`: shared components, each with its own `.module.css`. Only `Header`, `SkyWheel` and `Newsletter` are client components.
- `src/content/`: Markdown for `sesiones` and `blog`, loaded and validated by `src/lib/content.ts` (gray-matter + zod; the body is rendered to HTML at build time).
- `src/styles/tokens.css` (design tokens) and `global.css` (reset and shared classes such as `.wrap`, `.button`, `.rule-head`, `.prose`, `.pending`), imported once in the root layout.

## Documentation

The Next.js docs that match the installed version live in `node_modules/next/dist/docs/` (`app/` for the App Router, `app/api-reference/` for APIs). Read the relevant guide there before writing routing, data, metadata or config code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
