# Package matrix (template mới)

Pin **latest stable đã verify** tại 2026-11-17. Khi init, chạy `pnpm view <pkg> version` lần nữa rồi khóa trong `package.json` (không dùng `latest` tag trên CI).

## Runtime — bắt buộc

| Package | Repo cũ | Template mới | Ghi chú |
| --- | --- | --- | --- |
| `next` | 15.1.5 | **16.4.6** | Không dùng 16.4.0–16.4.4 (advisory). Canary 16.5 không pin template. |
| `react` / `react-dom` | 19.0.0 | **khớp peer Next 16.4** (React 19.x) | Cài cùng `next` |
| `typescript` | 5.7.3 | **5.9.x hoặc đi kèm Next** | `strict: true` |
| `tailwindcss` | 4.1.4 | **4.3.3** (Next create-app pin) hoặc 4.3.5 | Ưu tiên 4.3.3 nếu theo Next LTS note |
| `@tailwindcss/postcss` | 4.1.4 | khớp tailwind | |
| `@tanstack/react-query` | 5.64.2 | **5.107.1** | Server state duy nhất |
| `@tanstack/react-query-devtools` | 5.87.4 | **5.107.1** | Dev only |
| `zustand` | 5.0.3 | **5.0.13** | UI/session |
| `zod` | 3.24.2 | **4.6.7** | Breaking vs v3 — form + env dùng v4 |
| `react-hook-form` | 7.54.2 | latest 7.x | |
| `@hookform/resolvers` | 4.1.0 | khớp zod 4 | Kiểm tra resolver zod v4 |
| `next-intl` | 4.1.0 | latest 4.x | i18n |
| `next-themes` | 0.4.3 | latest | ThemeProvider thật |
| `class-variance-authority` | 0.7.1 | latest | shadcn |
| `clsx` + `tailwind-merge` | có | latest | `cn()` trong `@repo/ui` |
| `lucide-react` | 0.483 | latest | |
| `sonner` | 2.0.5 | latest | toast |

## shadcn / Radix

Init bằng **shadcn CLI** trên `packages/ui` (có `components.json`). Không copy tay folder `shacdn`.

Cài Radix **theo component** shadcn thêm (dialog, tabs, …), không pre-install cả bộ.

## Auth (optional nhưng đề xuất sẵn adapter)

| Package | Ghi chú |
| --- | --- |
| `next-auth` (Auth.js v5) | Beta lâu — pin đúng bản Next 16 tương thích khi init |

## Bỏ khỏi template (có trong repo cũ)

| Package | Lý do |
| --- | --- |
| `preline` + `@preline/*` | Trùng shadcn, CSS brand, khó token semantic |
| `axios` + `axios-retry` | Mặc định fetch; chỉ thêm nếu team bắt buộc |
| `lodash` | Dùng util nhỏ hoặc `es-toolkit` khi cần |
| `uninstall` | Noise / nhầm package |
| `swiper` / `motion` | App/feature, không core |
| `jquery` types | Không dùng |

## Tooling monorepo

| Package | Vai trò |
| --- | --- |
| `pnpm` 10.x | workspace |
| `turbo` latest | build/lint/dev pipeline |
| `eslint` 9 + `eslint-config-next` khớp Next 16.4 | |
| `prettier` 3.x | |
| `@changesets/cli` (optional) | version packages |

## Env / SEO (nhẹ)

Không bắt buộc package nặng. Metadata = Next API. JSON-LD = helper tự viết trong `@repo/core/seo`.

Nếu sau này schema: `@next/third-parties` chỉ khi thật sự cần.

## Ghi chú nâng cấp từ repo cũ

1. **Next 15 → 16.4**: App Router giữ; rà `params` async, `cookies()`, middleware, image config.
2. **Zod 3 → 4**: rewrite schema env + form; không dual zod.
3. **Tailwind 4**: `@theme` / `@theme inline` cho tokens, không nhồi hex vào `theme.extend.colors` như `colors.colors.red.5`.
4. **Query 5.107**: API ổn định so với 5.64; chủ yếu provider + queryKey factory.
