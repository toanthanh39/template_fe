# Architecture

Monorepo: `apps/web` plus `@repo/core`, `@repo/tokens`, `@repo/ui`, `@repo/config`.

```
apps/web  →  @repo/ui → @repo/tokens
    └────→  @repo/core
```

`@repo/ui` does not import `@repo/core`. `@repo/core` has no domain types and no UI.

Feature code lives in `apps/web/src/features/<name>`:

```
api/        Zod schema, mapper, repository, service
queries/    query keys and hooks
ui/         feature components
index.ts    only import path for pages
```

Server state: TanStack Query. UI state: Zustand. HTTP: one `fetch` client from `getHttp()`.

Locale routing stays in the app (`src/i18n`), not in core. Defaults for the app name and env are declared in `apps/web/template.json`.

Longer notes: `docs/fe-infra/02-target-architecture.md`. `docs/fe-infra/01-core-review.md` is historical and is not a current rule.
