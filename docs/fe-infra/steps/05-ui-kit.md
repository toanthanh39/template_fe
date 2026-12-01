# Step 5 — `@repo/ui` (shadcn + semantic)

## Mục tiêu

Bộ primitive dùng được mọi app, variants semantic + size responsive theo breakpoint token.

## Việc làm

1. `packages/ui` + `components.json` trỏ:
   - `tailwind.css` → tokens
   - aliases `@repo/ui`
2. `pnpm dlx shadcn@latest init` **trong packages/ui** (style: new-york).
3. Components: button, input, textarea, label, checkbox, switch, select, radio, badge, alert, tooltip, collapsible, accordion, dialog, tabs, card, skeleton, sonner, dropdown-menu, popover, avatar, progress, separator + **Form**.
4. `cn()` sống trong `@repo/ui/lib/cn` — core không duplicate.
5. Mọi `className` default giữ semantic (`bg-primary`). Không hex.
6. Export barrel `packages/ui/src/index.ts`.
7. App: `ThemeProvider` (`next-themes`) + `<Toaster />`.

## Variants + responsive size

- `variant`: semantic (`primary` | `secondary` | `outline` | `ghost` | `destructive` | …) — map màu token.
- `size`: `xs` | `sm` | `md` | `lg` | `xl` **hoặc** object responsive:

```tsx
<Button size="md" />
<Button size={{ base: "sm", md: "lg", xl: "xl" }} />
```

Helper: `resolveResponsiveClasses` (`packages/ui/src/lib/responsive.ts`) — emit `sm:`, `md:`… theo breakpoint token.

## Form control

Stack: **react-hook-form** + **zod** (`@hookform/resolvers/zod`) trong `@repo/ui`.

```tsx
const schema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

<Form schema={schema} defaultValues={{ email: "", password: "" }} onSubmit={handleSubmit}>
  <Fields />
</Form>

const Fields = () => {
  const { form, submit, setFormValues, getFormValues, resetForm } = useFormStore();
  return (
    <>
      <TextField control={form.control} name="email" label="Email" />
      <PasswordField control={form.control} name="password" label="Password" />
      <SubmitButton>Save</SubmitButton>
    </>
  );
};
```

Context (`useFormStore`): `form`, `schema`, `submit`, `setFormValues`, `getFormValues`, `resetForm`, `clearErrors`, `submitErrors`, `isSubmitting`.

Field helpers: `TextField`, `PasswordField`, `NumberField`, `TextareaField`, `CheckboxField`, `SwitchField`, `SelectField` + primitives `FormField` / `FormItem` / `FormLabel` / `FormControl` / `FormMessage`.

## Accessibility

Interactive: `aria-*`, keyboard. Giữ behavior shadcn/Radix.

## Không làm

- Copy `src/components/ui/preline`
- Copy Button cũ (`colors-red-5`)
- Folder tên `shacdn`
- Hardcode breakpoint px trong component

## Done khi

Trang `/dev/ui` render Button variants + responsive size + Form (zod) + Dialog/Tooltip/Collapse — đổi `data-theme` đổi màu, không đổi class.
