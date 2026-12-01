# Step 2 — Cài package chuẩn

## Mục tiêu

Lockfile có bộ core libs. Version xem [03-packages.md](../03-packages.md).

## Việc làm

Trong `apps/web` (hoặc workspace root với catalog pnpm):

```bash
pnpm add next@16.4.6 react react-dom
pnpm add @tanstack/react-query zustand zod next-intl next-themes
pnpm add react-hook-form @hookform/resolvers class-variance-authority clsx tailwind-merge lucide-react sonner
pnpm add -D typescript tailwindcss @tailwindcss/postcss @tanstack/react-query-devtools eslint eslint-config-next prettier
```

Root / `packages/ui` sẽ nhận thêm Radix khi init shadcn (step 5).

## pnpm catalogs (đề xuất)

`pnpm-workspace.yaml`:

```yaml
catalog:
  next: 16.4.6
  react: 19.2.0          # chỉnh đúng peer lúc install
  "@tanstack/react-query": 5.107.1
  zustand: 5.0.13
  zod: 4.6.7
  tailwindcss: 4.3.3
```

Apps/packages dùng `"next": "catalog:"` để không lệch version.

## Verify

```bash
pnpm view next version
pnpm why next
```

Ghi version thật vào `docs/PACKAGES.md` của repo mới.

## Không làm

`axios`, `lodash`, `preline`, `uninstall`.
