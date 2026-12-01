# Source rules — tl-template-fe

## Packages

- `@repo/core`: HTTP (fetch), QueryProvider, HttpError, env, seo, Auth.js helpers. No domain types.
- `@repo/tokens`: semantic CSS variables only.
- `@repo/ui`: shadcn/Radix primitives using `bg-primary`, `text-foreground`, … Never hex. Never HTTP.
- `apps/web/src/features/<name>`: Zod schemas (source of types), mapper, repository, service, query hooks, feature UI.

## Data

- Server state: TanStack Query (`useQuery` / `useMutation`).
- UI/session: Zustand.
- UI never calls `fetch`/`createHttp`. Repository uses `IHttp`.
- Mapper is called from service, not repository.
- Domain objects: declare Zod schemas, `type X = z.infer<typeof xSchema>`. Do not hand-write DTO interfaces.
- Repository parses HTTP `unknown` with `parseApiData(schema, data, { context })` (`safeParse`). Service only receives parsed output.

## i18n

- Locales `en` / `vi` in `apps/web/src/i18n/routing.ts`. Pages live under `app/[locale]/`.
- Use `@/i18n/navigation` `Link`, not `next/link`, for internal routes.

## Auth

- Auth.js route: `apps/web/src/app/api/auth/[...nextauth]/route.ts`
- Credentials must check email and password. The template demo account comes from `AUTH_DEMO_EMAIL`, `AUTH_DEMO_PASSWORD`, and `AUTH_DEMO_TOKEN`.
- `sessionAuthProvider` reads the session access token on every request and sets `Authorization`. Do not capture the token once when creating the HTTP client.

## Do not

- axios, Preline, domain modules in core, `new QueryClient()` per render.
