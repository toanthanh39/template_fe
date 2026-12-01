# Step 4 — `@repo/tokens`

## Mục tiêu

Một file CSS semantic; nhiều theme = nhiều block `[data-theme]`. Breakpoint + color đều control theo theme.

## Folder

```
packages/tokens/
  package.json          # @repo/tokens
  src/tokens.css        # @theme / :root
  src/themes/           # optional split per theme
  src/contract.ts       # list CSS var names + breakpoints (documentation + type)
```

## Semantic bắt buộc (shadcn-compatible)

```
--background --foreground
--card --card-foreground
--popover --popover-foreground
--primary --primary-foreground
--secondary --secondary-foreground
--muted --muted-foreground
--accent --accent-foreground
--destructive --destructive-foreground
--success --success-foreground
--warning --warning-foreground
--border --input --ring
--radius
```

## Breakpoint semantic (per theme)

Khai báo giá trị trên theme (`--bp-*`), map vào Tailwind qua `@theme inline` (`--breakpoint-*`):

| Token | Default |
| --- | --- |
| `--bp-xs` | `375px` |
| `--bp-sm` | `768px` |
| `--bp-md` | `1024px` |
| `--bp-lg` | `1440px` |
| `--bp-xl` | `1920px` |

Component / utility dùng prefix semantic (`sm:`, `md:`, …). Đổi breakpoint = đổi value trong theme, không hardcode px trong UI.

```css
:root, [data-theme="default"] {
  --bp-xs: 375px;
  --bp-sm: 768px;
  /* ... */
}

@theme inline {
  --breakpoint-xs: var(--bp-xs);
  --breakpoint-sm: var(--bp-sm);
  --color-primary: var(--primary);
  /* ... */
}
```

Brand clone chỉ đổi giá trị var, **không** đổi tên.

## Cấm

- `--colors-red-5` public API
- Hex trong component
- `prefers-color-scheme` ghi đè theme class nếu dùng `next-themes` (để ThemeProvider quyết)

## Done khi

`apps/web/src/app/globals.css` chỉ `@import "@repo/tokens/tokens.css"` + `@import "tailwindcss"`.
