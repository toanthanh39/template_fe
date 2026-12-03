---
name: fe-runtime-singletons
description: Manages shared runtime instances (HTTP, QueryClient, auth providers, browsers APIs) as singletons/lazy getters so callers do not new up clients every call—without leaking request state or breaking domain logic. Use when adding services, HTTP clients, caches, class wrappers, or reviewing createHttp / QueryClient usage.
---

# Runtime singletons & shared instances

## Principle

**Infra clients are shared; domain values are not.**

Reuse one HTTP client, one browser QueryClient, one auth header provider. Still create **new domain objects / DTOs / feature services inputs** per use-case so business logic stays pure and request-safe.

## Template patterns (canonical)

| Concern | Pattern | Location |
| --- | --- | --- |
| HTTP | `getHttp()` lazy singleton | `apps/web/src/lib/http.ts` |
| Query | `getQueryClient()` — new per server request, singleton in browser | `@repo/core/query` |
| Auth headers | Module-level `sessionAuthProvider` (reads token **per request**) | `apps/web/src/lib/session-auth.ts` |
| Env | Parsed once via `createEnv` | `apps/web/src/env.ts` |

```ts
// ✅ Lazy browser/app singleton
let http: IHttp | undefined;
export const getHttp = () => {
  http ??= createHttp({ baseUrl: env.NEXT_PUBLIC_API_BASE_URL, getAuth: sessionAuthProvider });
  return http;
};

// ❌ New client every call (extra closures, harder tracing, accidental config drift)
const probe = async () => createHttp({ ... }).get("/api/...");
```

## `createBrowserSingleton` helper

Use `@repo/core` helper for client-only shared instances:

```ts
import { createBrowserSingleton } from "@repo/core/runtime";

const getAnalytics = createBrowserSingleton(() => new AnalyticsSdk(env.NEXT_PUBLIC_KEY));
```

- On server: factory runs **per call** (or returns undefined—see helper docs) so RSC request state is not shared.
- On browser: factory runs **once**.

## Do / Don't

**Do**

- Export `getX()` / `createXOnce()` from a module; call sites never `new` the infra class.
- Keep `getAuth` / per-request hooks **inside** the shared client (token must not be closed over once at construction).
- Feature repository: accept `IHttp` (inject `getHttp()` at composition root), do not construct HTTP inside mappers.
- Align with Vercel `js-cache-*`, `advanced-init-once`, `server-no-shared-module-state`.

**Don't**

- Singleton **mutable domain state** (cart lines, form drafts) in a module global — use Zustand/Query.
- Cache user-specific data on a global HTTP class field without request scoping.
- `new QueryClient()` inside a component render (except `useState(() => getQueryClient())` as in `QueryProvider`).
- Import server-only modules into client singletons.

## Domain vs infra

```ts
// Infra — share
const http = getHttp();
const posts = createPostRepository(http);

// Domain — fresh values / pure functions
const dto = mapPostDto(apiRow); // new object OK
await createPostService(posts).create(input); // service may be cheap to construct; inject shared deps
```

If a “service class” only wraps functions + injected `IHttp`, either:

1. Module of functions + shared http, or  
2. `getPostService()` singleton that holds repositories built once.

Never put **request-scoped** auth user entity on that singleton.

## Review triggers

- `createHttp(` outside `getHttp`
- `new QueryClient(` outside `getQueryClient` / tests
- `new XYZ(` for SDK/clients inside handlers/components
- Module-level `let currentUser = ...` mutated across requests

## Related

- Rule: `.cursor/rules/runtime-singletons.mdc`
- Architecture: `.cursor/skills/fe-infra-architecture`
- Vercel: `server-no-shared-module-state`, `js-cache-function-results`, `advanced-init-once`
