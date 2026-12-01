# Step 7 — Feature slice mẫu (domain-agnostic)

## Mục tiêu

Một feature **không phải shop** để clone pattern. Đề xuất: `health` hoặc `example-post` (list + detail + create mutation).

## Cấu trúc

```
apps/web/src/features/example-post/
  api/
    schema.ts             # Zod schemas; PostJson = z.infer<typeof postJsonSchema>
    types.ts              # re-export inferred types
    mapper.ts             # PostSearchInput → PostFilter
    repository.ts         # IHttp only
    service.ts            # FE-friendly
  queries/
    keys.ts               # examplePostKeys.list(filters)
    use-post-list.ts
    use-post.ts
    use-create-post.ts    # mutation + invalidate list
  ui/
    post-card.tsx
    post-form.tsx
  index.ts
```

## Rules (copy vào SOURCE_RULES repo mới)

- UI import service/hooks của **cùng feature**, không `createHttp` trực tiếp
- Repository không import mapper (service gọi mapper rồi truyền DTO)
- HTTP `unknown` → `parseApiData(schema.safeParse)` → typed output; type DTO chỉ `z.infer`
- Service không `new Http`; nhận `http` từ factory `getHttp()`
- Query key gồm identity filter đủ để cache đúng
- Mutation POST/PUT: `useMutation` + `invalidateQueries(examplePostKeys.all)`

## Page

```
app/(public)/posts/page.tsx          # RSC: prefetch list
app/(public)/posts/[id]/page.tsx     # generateMetadata từ service
```

RSC: `queryClient.prefetchQuery` + `HydrationBoundary` (TanStack). Client: hook đọc cache.

## Done khi

Có thể copy folder `example-post` → `features/product` và chỉ đổi types/endpoints.

## Sau này (shop)

Port lần lượt: product list → product detail → cart mutations. Mỗi cái một PR. Calculator (`CartCalculator`) vào `features/cart/lib`, **không** vào `@repo/core`.
