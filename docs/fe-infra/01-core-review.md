# Review `src/core` (repo hiện tại)

Phạm vi: **infra / core**. Bỏ qua `src/config`, image hosts, copy brand.

## Điểm giữ được (mang sang template)

| Thành phần | Vì sao giữ ý tưởng |
| --- | --- |
| Layer `Service → Mapper → Repository → HTTP` | Rõ trách nhiệm, dễ test, FE input camelCase vs BE snake_case |
| `BaseHttp` tách client/server | RSC cần `fetch` + `next: { revalidate, tags }`; browser cần auth header |
| `IAuthProvider` + factory | Auth pluggable (NextAuth / token storage) |
| `HttpError` chuẩn hóa | UI/toast/i18n error không phụ thuộc axios shape |
| Debug config trên HTTP | Tắt được log production |
| Tách hooks cache khỏi UI | Đúng hướng Query |

HTTP (`BaseHttp`, `HttpClient`, `HttpServer`, auth providers) là phần **gần reusable nhất**. Phần còn lại của `src/core` **không phải infra**.

## Điểm yếu chặn việc clone template

### 1. Core = domain e-commerce

`types/`, `repositories/`, `services/`, `mappers/`, `business/cart|order`, `hooks/cache/useProducts|useOrder`, i18n `cart.json`/`product.json` đều là **shop**. Clone brand khác (CMS, SaaS, internal tool) phải xóa nửa core.

**Hướng mới:** `packages/core` chỉ primitive. Mỗi feature tự có types/repo/service/hooks.

### 2. Dual-stack đang chạy production

- Runtime cart/checkout: `lib_v1/hooks/cache/useCartGlobal` + `services/api/repositories/*`
- Core `useOrder` / `ProductService` gần như **không được features dùng**
- Docs/`SOURCE_RULES.md` còn tên `lib_v2` trong khi folder là `src/core`

Template mới **không migrate song song**. Một stack từ ngày 1.

### 3. SOLID trên giấy, DI chưa có

- Service `new ProductRepository(createBaseHttp())` trong constructor → HTTP instance rải rác, khó mock
- `IBaseRepository` / `IBaseService` gần như marker, không phản ánh API thật
- Mapper lọt vào repository (`ProductRepository` gọi `ProductMapper`) — phá rule “repo chỉ nói API types”

**Hướng mới:** `createHttp()` singleton theo runtime; service nhận `http` (hoặc repo) qua constructor. Factory `createXxxService()` cho app.

### 4. React Query chưa là hệ thống

- `RootProvider` `new QueryClient()` **mỗi render** → cache vỡ
- `useProducts` gọi `createBaseHttp().get` **bỏ qua Service** — layer thủng
- Query key rời rạc, trùng tên `CACHE_PRODUCTS_HOOK` với lib_v1
- `staleTime: 0` default ở provider vs 60s ở hook — không có policy chung

**Hướng mới:** `packages/core/query` — `getQueryClient()`, default options, `queryKeys` helper, mutation error → `HttpError`.

### 5. Zustand chưa có vai trò rõ

`use-site-store` chứa `store_id`, token, setting (dữ liệu server). Cart Zustand stub không dùng.

**Hướng mới:** Zustand = UI/session. Server data = Query (hydrate từ RSC nếu cần).

### 6. Token / UI kit chưa template

- `:root` chỉ `--background` / `--foreground`
- Brand hex (`#d72229`, `colors-red-5`) trong Tailwind + checkbox CSS
- shadcn nằm folder `shacdn` (typo), **không** `components.json`
- Preline + Radix + custom Button song song
- `next-themes` chỉ gắn Sonner, không ThemeProvider

**Hướng mới:** `packages/tokens` (CSS variables + theme contract) → `packages/ui` (shadcn CLI, semantic only). App inject theme JSON/CSS.

### 7. SEO / App Router chưa đủ cho “web chuẩn”

- `sitemap.ts` tĩnh
- `robot.ts` (sai convention `robots.ts`)
- `global-error` stub
- `typescript.ignoreBuildErrors: true`
- Query/i18n providers chưa tách core

## Verdict

Repo hiện tại là **prototype kiến trúc layered + shop đang migrate**, không phải **infra template**. Chi phí làm sạch in-place cao hơn **scaffold monorepo mới** rồi copy có chọn lọc: HTTP types, error shape, mapper pattern, một số hook conventions.
