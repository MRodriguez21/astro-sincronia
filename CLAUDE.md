@AGENTS.md

# AstroSincronía: project rules

- Brand authority is the owner's identity guide, summarised in PRODUCT.md ("Brand Commitments") and DESIGN.md. Never change palette, faces, radii or the dark-footer rule without the owner's approval.
- Use semantic tokens from `src/styles/tokens.css`; no raw hex in components.
- Never invent biography, credentials, prices, testimonials or client numbers. Unconfirmed values start with `[PENDIENTE]` (rendered via `src/lib/pending.ts`) or use `PendingNote`.
- All UI copy is in neutral Latin American Spanish with "tú", sentence case, plain verbs.
- Every new screen or visual change goes through the design workflow in docs/PLAN.md: `frontend-design` plan, `ui-ux-pro-max` domain checks, and `impeccable` (surface brief, craft floor, `impeccable detect`, captures). Brand rules override skill suggestions.
- The SkyWheel is the single self-running animation on the site; do not add scroll reveals or decorative motion.
- Run `pnpm astro check` and `pnpm build` before committing (pnpm is the package manager; do not add a package-lock.json).
