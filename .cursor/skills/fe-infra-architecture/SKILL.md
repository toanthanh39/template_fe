---
name: fe-infra-architecture
description: Applies the FE infra template architecture (core vs tokens vs ui vs feature slices, Query vs Zustand). Use when designing, reviewing, or scaffolding the shared Next.js monorepo, src/core, @repo/core, or clone-template discussions.
---

# FE infra architecture

Canonical docs: `docs/fe-infra/00-overview.md`, `02-target-architecture.md`.

## Boundaries

- `@repo/core`: HTTP, QueryProvider, HttpError, env, seo helpers, auth adapter. **No** Product/Order/Cart types.
- `@repo/tokens`: CSS semantic variables only.
- `@repo/ui`: shadcn primitives using semantic tokens. **No** HTTP, **no** hex brand.
- Feature (`apps/web/src/features/<name>`): types, mapper, repository, service, query hooks, feature UI.

## Data

- Server state: TanStack Query only (`useQuery` / `useMutation`).
- UI/session: Zustand only.
- Components never call HTTP. Repository uses `IHttp` from core.

## Do not

- Dual axios + fetch stacks
- `new QueryClient()` every render
- Mapper inside repository
- Domain modules inside core
- Preline / brand hex in `packages/ui`

If a request conflicts, follow `docs/fe-infra/` over `src/core` in the legacy shop repo.
