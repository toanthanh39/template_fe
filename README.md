# tl-template-fe

Monorepo FE infra: Next.js 16.4, Tailwind 4, semantic tokens, shadcn-style UI, Zustand (UI), TanStack Query (API).

```
apps/web                 Next app
packages/core            HTTP, query, auth, seo, env
packages/tokens          CSS semantic variables
packages/ui              Button, Input, Card, ThemeProvider
packages/config          shared tsconfig
```

## Setup

```bash
pnpm install
cp .env.example apps/web/.env.local
pnpm dev
```

Open:

- `/` shell
- `/posts` sample feature (JSONPlaceholder + mutation)
- `/dev/ui` token/UI kit

## Docs

- [Architecture](docs/fe-infra/02-target-architecture.md)
- [Init plan](docs/fe-infra/04-init-plan.md)
- [SOURCE_RULES.md](SOURCE_RULES.md)

Shop brand code stays in `shop_solid_services`; this repo is the clone template.
