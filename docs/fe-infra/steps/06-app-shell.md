# Step 6 — App shell (SEO, i18n, errors)

## Mục tiêu

`apps/web` là khung web chuẩn, chưa cần business.

## Files bắt buộc

```
src/app/
  layout.tsx              # font, ThemeProvider, QueryProvider, NextIntlClientProvider (messages từ server)
  globals.css
  robots.ts               # đúng tên
  sitemap.ts              # helper từ @repo/core/seo (có thể static lúc đầu)
  not-found.tsx
  error.tsx
  global-error.tsx
  (internal)/dev/ui/page.tsx
```

## Metadata

- Root `generateMetadata` dùng `@repo/core/seo` `buildMetadata({ title, description, canonical })`
- OpenGraph + twitter card defaults
- `metadataBase` từ env `NEXT_PUBLIC_SITE_URL`

## i18n

- `next-intl` plugin trong `next.config`
- Locales: `src/i18n/routing.ts` (`en`, `vi`, prefix `as-needed`)
- Pages dưới `app/[locale]/`; `src/proxy.ts` (Next 16) + `createNavigation`
- Messages từ server (`getMessages`) truyền vào `NextIntlClientProvider`

## Env

`createEnv` zod: `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SITE_URL`. Build fail nếu thiếu.

## TypeScript

`ignoreBuildErrors: false`. `typedRoutes` nếu Next 16 hỗ trợ ổn định trên bản pin.

## Done khi

- Lighthouse SEO tối thiểu: title, robots, canonical
- 404/error không blank
- i18n 1 namespace `common.json` en + vi
