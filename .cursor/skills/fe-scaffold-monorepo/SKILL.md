---
name: fe-scaffold-monorepo
description: Scaffolds the FE infra monorepo in the documented step order (workspace, packages, core, tokens, ui, app shell). Use when creating a new FE template repo, turbo/pnpm workspace, or initializing @repo/core @repo/ui.
---

# Scaffold FE monorepo

Follow `docs/fe-infra/04-init-plan.md` **in order**. Step details: `docs/fe-infra/steps/`.

## Sequence

1. pnpm workspace + turbo + `apps/web` Next **16.4.6** (not 16.4.0–16.4.4)
2. Install matrix in `docs/fe-infra/03-packages.md`
3. `@repo/core` — fetch HTTP + QueryProvider (`useState` client)
4. `@repo/tokens` — semantic CSS
5. `@repo/ui` — official shadcn CLI
6. App shell: `robots.ts`, sitemap, metadata, i18n messages from server
7. One sample feature slice (`example-post`), not shop domain
8. Copy skills + SOURCE_RULES

## Skip unless asked

Legacy `lib_v1`, `services/api`, Preline, axios, ProductService.

## Package manager

pnpm. Use catalogs for `next`, `react`, `@tanstack/react-query`, `zustand`, `zod`, `tailwindcss`.
