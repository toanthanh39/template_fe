# tl-template-fe

Monorepo FE infra: Next.js 16.4, Tailwind 4, semantic tokens, shadcn-style UI, Zustand (UI), TanStack Query (API).

Install and scripts use **pnpm** only.

```bash
pnpm install
pnpm dev
pnpm test
pnpm typecheck
```

Project name, title, locales, and env defaults: `apps/web/template.json`. See [docs/CLONE.md](docs/CLONE.md).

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

- [Clone](docs/CLONE.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Add a feature](docs/ADD_FEATURE.md)
- [SOURCE_RULES.md](SOURCE_RULES.md)
