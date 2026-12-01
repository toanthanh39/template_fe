# FE Infra Template — Overview

Tài liệu này là **hướng đi cho repo mới** (không refactor in-place shop hiện tại). Repo hiện tại dùng làm **nguồn tham chiếu** cho HTTP layered + vài hook pattern; **không clone nguyên** vì core đang lẫn domain thương mại, dual-stack `lib_v1` / `services/api`, và token UI chưa semantic.

## Mục tiêu repo mới

| Mục tiêu | Quyết định |
| --- | --- |
| Clone nhiều brand/app | pnpm + Turborepo (apps + packages) |
| Core dùng lại | HTTP, error, query, store factory, i18n bootstrap, SEO helpers |
| UI | Token CSS vars → shadcn/Radix primitives **chỉ** dùng semantic tokens |
| Data | TanStack Query = **toàn bộ** server state (GET cache + POST/PUT/PATCH/DELETE mutation) |
| Client UI state | Zustand (theme, locale, drawer, session flags) — **không** cache API |
| Domain | Feature slice trong app (hoặc package `features-*` khi share giữa apps) |
| SEO / perf | Next.js App Router 16.4, metadata API, sitemap/robots, RSC-first |

## Nguyên tắc vàng (tinh gọn nhưng chặt)

1. **Core không biết Product/Order/Cart.** Domain nằm ở feature.
2. **Một HTTP stack.** Không axios song song với fetch wrapper khác.
3. **UI không gọi HTTP.** Page/RSC → service; Client → query hook → service → repository → http.
4. **Mapper chỉ sống ở feature**, convert FE input ↔ API DTO.
5. **Semantic tokens only** trong component (`bg-background`, `text-foreground`, `bg-primary`) — không hex brand trong `packages/ui`.
6. **Một QueryClient** (stable), query-key factory theo feature, mutation luôn invalidate đúng key.
7. **Docs + skills** là một phần của template, không viết sau.

## Đọc tiếp

1. [01-core-review.md](./01-core-review.md) — đánh giá repo hiện tại
2. [02-target-architecture.md](./02-target-architecture.md) — kiến trúc đích
3. [03-packages.md](./03-packages.md) — matrix version
4. [04-init-plan.md](./04-init-plan.md) — thứ tự step
5. [steps/](./steps/) — checklist khởi tạo từng folder

## Skills (Cursor)

Khi agent build theo template, đọc:

- `.cursor/skills/fe-infra-architecture/SKILL.md`
- `.cursor/skills/fe-scaffold-monorepo/SKILL.md`
- `.cursor/skills/fe-add-feature/SKILL.md`
- `.cursor/skills/fe-ui-tokens/SKILL.md`
