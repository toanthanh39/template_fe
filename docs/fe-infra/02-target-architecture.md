# Kiến trúc đích (monorepo FE infra)

## Cây repo đề xuất

```
fe-infra/                         # tên tạm — hỏi lại khi init
├── apps/
│   └── web/                      # Next.js 16.4 — shell: app/, features/, public
├── packages/
│   ├── core/                     # HTTP, query, store, error, env, seo, i18n glue
│   ├── tokens/                   # CSS variables + theme schema (không React)
│   ├── ui/                       # shadcn/Radix — semantic tokens only
│   └── config/                   # tsconfig, eslint, prettier (optional)
├── docs/                         # architecture + feature cookbook
├── .cursor/skills/               # agent skills
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```

`apps/web/src/features/<name>/` là **đơn vị domain**. Khi 2 app share cùng domain, nâng feature thành `packages/feature-<name>` — không làm sớm.

## Ranh giới package

```
apps/web  ──imports──►  @repo/ui  ──imports──►  @repo/tokens
    │                      │
    │                      └── không import @repo/core (UI dumb)
    │
    └──imports──►  @repo/core
                       └── không import ui / features / next/navigation trừ adapter seo
```

Feature **được** import `@repo/core` + `@repo/ui`. Core **không** import feature.

## Luồng data (bắt buộc)

```
RSC page / layout
  → feature service (server)
    → repository + http (fetch, next.tags)
      → mapper DTO → view model (optional)

Client component
  → useXxxQuery / useXxxMutation  (@tanstack/react-query)
    → cùng service (client http)
      → invalidate queryKeys
```

Zustand chỉ: theme, locale, sidebar, modal, unsaved form flag, auth session mirror (nếu cần). **Cấm** `useCartStore` chứa line items từ API.

## `packages/core` — nội dung cho phép

```
packages/core/src/
├── http/           # createHttp, interceptors, HttpError, next cache options
├── query/          # getQueryClient, QueryProvider, queryKeys helper
├── store/          # createStore helpers (typed zustand)
├── auth/           # IAuthProvider, adapters (next-auth optional)
├── error/          # normalize + toToastMessage
├── i18n/           # next-intl request helper (locale list inject từ app)
├── seo/            # buildMetadata, jsonLd, sitemap helpers
├── env/            # typed env (zod)
└── index.ts
```

**Cấm:** Product types, OrderService, CartCalculator, brand helpers.

## Feature slice (domain)

Mỗi feature tối thiểu:

```
apps/web/src/features/product/
├── api/            # types (DTO), mapper, repository, service
├── queries/        # queryKeys, useProductList, useProduct, mutations
├── ui/             # ProductCard, filters — dùng @repo/ui
├── lib/            # pure calculators nếu có
└── index.ts        # public API của feature
```

App `page.tsx` chỉ compose feature + metadata. Không fetch axios trong page.

## HTTP — phương án chọn (khuyến nghị)

**Một client `fetch` (undici/native) cho cả RSC và browser**, middleware:

- `auth` (IAuthProvider)
- `errorNormalize`
- `retry` (idempotent GET)
- `debug`
- server: `next: { revalidate, tags }`

Axios **không** là default. Lý do: Next 16 RSC + cache tags gắn `fetch`; hai stack (như repo cũ) là nguồn lệch auth/error.

Nếu team quen axios interceptor: cho phép **chỉ** `http/client-axios.ts` implement cùng `IHttp`, không export axios ra ngoài core.

## Query / Mutation policy

| Loại | Tool | Ghi chú |
| --- | --- | --- |
| GET list/detail | `useQuery` / `prefetchQuery` trên server | `queryKey` factory |
| POST/PUT/PATCH/DELETE | `useMutation` | `onSuccess` → `invalidateQueries` / `setQueryData` |
| Optimistic UI | mutation + rollback | không Zustand |
| Form | RHF + zod | submit = mutation |

Default QueryClient (một lần, `useState`):

- `staleTime`: 30–60s cho catalog; 0 cho cart/session
- `retry`: 1–2, skip 4xx
- `refetchOnWindowFocus`: false (ecom admin có thể bật)

## Token UI

Ba lớp:

1. **Primitive** (`--color-gray-500`) — optional, nội bộ tokens package
2. **Semantic** (`--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--destructive`, `--border`, `--ring`, `--radius`)
3. **Component** chỉ class semantic / `bg-primary`

Theme = file CSS `[data-theme=brand]` hoặc class `.dark`. App copy/override tokens, **không** fork Button.

## SEO / performance checklist (app shell)

- `generateMetadata` + `generateStaticParams` nơi ổn định
- `sitemap.ts` / `robots.ts` (đúng tên)
- `json-ld` helper từ `@repo/core/seo`
- RSC default; `"use client"` chỉ interactive
- `next/font`, `next/image`
- `typescript.ignoreBuildErrors: false`
- Route `error.tsx` / `not-found.tsx` / `global-error.tsx`

## Auth

Giữ **adapter** trong core. App chọn:

- NextAuth v5 (Auth.js) — mặc định đề xuất nếu giữ session cookie
- Hoặc bearer token provider

Không hardcode `getSession` trong Axios interceptor tách khỏi `IAuthProvider` (lỗi repo cũ: 2 đường auth).
