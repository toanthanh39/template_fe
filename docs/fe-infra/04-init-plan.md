# Init plan — thứ tự bắt buộc

Không skip step. Mỗi step có file chi tiết trong `steps/`.

| Step | File | Kết quả |
| --- | --- | --- |
| 0 | Quyết định còn mở (hỏi ở cuối review) | Tên repo, pnpm/turbo, auth, axios yes/no |
| 1 | [01-monorepo-scaffold.md](./steps/01-monorepo-scaffold.md) | Workspace trống, apps/web hello |
| 2 | [02-packages-install.md](./steps/02-packages-install.md) | Next 16.4.6 + query + zustand + tailwind |
| 3 | [03-core-package.md](./steps/03-core-package.md) | `@repo/core` HTTP + QueryProvider + error |
| 4 | [04-tokens.md](./steps/04-tokens.md) | `@repo/tokens` semantic CSS |
| 5 | [05-ui-kit.md](./steps/05-ui-kit.md) | `@repo/ui` shadcn + Button/Input trên tokens |
| 6 | [06-app-shell.md](./steps/06-app-shell.md) | layout, i18n, theme, SEO files, error boundaries |
| 7 | [07-feature-slice.md](./steps/07-feature-slice.md) | 1 feature mẫu (không shop) để clone pattern |
| 8 | [08-docs-skills.md](./steps/08-docs-skills.md) | README + skills copy vào repo mới |

## Không làm trong wave 1

- Copy `src/core/services/Product*`
- Copy `lib_v1`, Preline, `services/api`
- Theme namperfume
- Cart calculator
- Dual axios

Wave 2 (sau khi template chạy): port **từng feature** shop vào `apps/web/src/features/*` nếu brand đó cần — không đưa vào package core.
