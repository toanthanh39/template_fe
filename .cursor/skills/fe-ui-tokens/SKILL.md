---
name: fe-ui-tokens
description: Enforces semantic design tokens and shadcn UI kit rules for theming. Use when adding UI components, themes, Tailwind colors, CSS variables, or shadcn primitives in the FE infra template.
---

# UI tokens

Docs: `docs/fe-infra/steps/04-tokens.md`, `05-ui-kit.md`.

## Tokens

Public API is **semantic**: `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--destructive`, `--success`, `--warning`, `--border`, `--ring`, `--radius`, plus card/popover/accent/input.

Breakpoints (per theme): `--bp-xs` / `--bp-sm` / `--bp-md` / `--bp-lg` / `--bp-xl` (defaults 375 / 768 / 1024 / 1440 / 1920). Mapped to Tailwind `--breakpoint-*` in `@theme inline`.

New brand = new `[data-theme=...]` values, same names.

## Components (`@repo/ui`)

- Init/add via shadcn CLI, not copy from legacy `shacdn/` or Preline.
- Classes: `bg-primary`, `text-foreground` — never `bg-[#d72229]` or `colors-red-5`.
- Variants are semantic (`primary`, `secondary`, …). Size is `xs|sm|md|lg|xl` or responsive `{ base, sm, md, … }` via `resolveResponsiveClasses`.
- Form stack: `<Form schema={zod}>` + `useFormStore` + field helpers (`TextField`, `PasswordField`, …). Do not invent a second form library in apps.
- The app CSS entry must `@source` `packages/ui/src`. Tailwind does not scan that package by default, so color utilities never emit.
- `cn()` lives in `@repo/ui`. Theme via `next-themes` on the app shell.

## Reject

Hex in primitives, second CSS framework (Preline), tokens defined only in Tailwind `theme.extend.colors` without CSS variables.
