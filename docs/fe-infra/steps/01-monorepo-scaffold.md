# Step 1 — Scaffold monorepo

## Mục tiêu

Repo trống, chạy `pnpm dev` ra trang Next tối thiểu.

## Việc làm

1. Tạo folder repo (tên chốt ở câu hỏi). Git init. `pnpm init`.
2. `pnpm-workspace.yaml`:

```yaml
packages:
  - "apps/*"
  - "packages/*"
```

3. Root `package.json`: `packageManager: pnpm@10`, scripts `dev/build/lint` ủy quyền Turbo.
4. `turbo.json`: pipeline `dev` (persistent), `build` depends `^build`, `lint`.
5. `packages/config`: `tsconfig.base.json` (`strict`, `paths` chưa cần `@repo/*` cho đến step 3).
6. `apps/web`: `pnpm create next-app` **trong apps/web** với:
   - App Router
   - TypeScript
   - Tailwind
   - ESLint
   - `src/` directory
   - **không** `pages/`
7. `.gitignore`, `.nvmrc` hoặc `engines.node` (>= 20.9, khớp Next 16).
8. `README.md` 15 dòng: cách `pnpm i && pnpm dev`.

## Done khi

- `pnpm --filter web dev` chạy
- Không còn `ignoreBuildErrors`
- Không Preline, không axios

## Không làm

Cài shadcn, copy core cũ, đặt Product types.
