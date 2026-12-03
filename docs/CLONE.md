# Clone this template

Package manager: **pnpm** (`packageManager` in the root `package.json`). `npm install` / `yarn` are rejected by `preinstall`.

## Keep

- `packages/core`, `packages/tokens`, `packages/ui`, `packages/config`
- App shell: `apps/web/src/app`, `src/i18n`, `src/lib`, providers
- `.cursor/skills` and `.cursor/rules`

## Change in one place first

`apps/web/template.json` is the project contract:

- `name`, `title`, `description`
- `domain.locales`, `defaultLocale`, `siteName`
- `env` keys, public/required flags, and defaults

Runtime env is still Zod in `apps/web/src/env.ts`. A unit test fails if those keys drift apart. Copy defaults into `.env.local` when a value must differ from `template.json`.

## Remove or replace for a real domain

- `src/features/example-post` and `/posts`
- `/dev/ui` if the kit page is not needed
- `src/app/api/debug-auth`
- `AUTH_DEMO_*` in `template.json` and the credentials provider
- `NEXT_PUBLIC_API_BASE_URL` default (currently JSONPlaceholder)

## Check

```bash
pnpm install
pnpm test
pnpm typecheck
```
