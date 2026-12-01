# Step 8 — Docs + Cursor skills trong repo mới

## Mục tiêu

Agent và người clone **cùng một luật**.

## Copy / viết mới

Từ repo hiện tại (đã soạn):

- `docs/fe-infra/*` → `docs/` của repo mới (rút gọn, bỏ review shop nếu không cần)
- `.cursor/skills/fe-*`
- `.cursor/rules/` : typescript-react, nextjs, **thêm** `architecture.mdc` (cấm import chéo)

## Files tối thiểu repo mới

| File | Nội dung |
| --- | --- |
| `README.md` | Dev, structure, links |
| `SOURCE_RULES.md` | Ranh giới package + feature |
| `docs/ARCHITECTURE.md` | Diagram data flow |
| `docs/PACKAGES.md` | Version pin |
| `docs/ADD_FEATURE.md` | Checklist module mới |
| `docs/THEMING.md` | Đổi theme |
| `.cursor/skills/fe-add-feature/SKILL.md` | Agent tạo feature đúng slice |
| `.cursor/skills/fe-ui-tokens/SKILL.md` | Agent không hardcode hex |

## Xóa khỏi template mental model

- `SOURCE_RULES` nhắc `lib_v1` / `lib_v2`
- Demo `test-imports.ts` / `debug-examples` public

## Done khi

Prompt “thêm feature X list + create” → agent tạo đúng 4 lớp api/queries/ui/pages, không nhét types vào `@repo/core`.
