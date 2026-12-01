---
name: fe-add-feature
description: Adds a domain feature slice with api (types, mapper, repository, service), TanStack Query hooks, and UI using @repo/ui. Use when creating a new feature module, list/detail page, or API mutation flow in the FE infra template.
---

# Add feature slice

Layout (do not flatten into `src/core`):

```
apps/web/src/features/<name>/
  api/schema.ts          # Zod schemas; types via z.infer
  api/types.ts           # re-export inferred types only
  api/mapper.ts
  api/repository.ts
  api/service.ts
  queries/keys.ts
  queries/use-<name>-list.ts
  queries/use-<name>.ts
  queries/use-<action>-<name>.ts
  ui/
  index.ts
```

## Rules

1. Mapper: FE camelCase input → API DTO. Called from **service**, not repository.
2. Repository: `constructor(private http: IHttp)` — HTTP returns `unknown`; `parseApiData` + feature Zod schema before return.
3. Service: FE-friendly methods; inject http via `getHttp()`.
4. GET → `useQuery` + `queryKey` factory including filter identity.
5. POST/PUT/PATCH/DELETE → `useMutation` + `invalidateQueries`.
6. Pages: RSC prefetch + `generateMetadata`; client components use hooks.
7. UI: `@repo/ui` only for primitives. No axios, no `createHttp` in components.

Example checklist: `docs/fe-infra/steps/07-feature-slice.md`.
