---
name: fe-web-performance
description: Enforces FCP/LCP/CLS/SEO and SSR→client UI stability (no hydration flicker, slider-safe first frames) for the FE infra Next.js template. Use when building pages, heroes, carousels/sliders, SEO metadata, or reviewing Core Web Vitals / hydration issues.
---

# FE web performance & UI stability

Also apply: `.cursor/skills/react-best-practices` (Vercel). This skill adds **template-specific** SSR/hydration/SEO/slider rules.

## Goals

- Fast **FCP** / **LCP**, low **CLS**, stable first paint.
- HTML from SSR and hydrated client UI must match in layout and first-frame content.
- Sliders/carousels must not “jump” or show broken item width before JS runs.

## Checklist (every page / interactive block)

1. **Server-first content** — LCP element (hero image/text) in RSC HTML, not only after `useEffect`.
2. **Images** — `next/image` with explicit `width`/`height` or `fill` + sized parent; `priority` on LCP image only.
3. **Fonts** — `next/font`; avoid FOIT layout shift; size-adjust if swapping.
4. **No client-only layout for chrome** — header/nav dimensions stable while session/theme resolve.
5. **SEO** — `generateMetadata` / `buildMetadata`; unique title/description; canonical; `sitemap`/`robots` present.
6. **JS weight** — heavy widgets via `next/dynamic`; defer analytics after hydration (Vercel `bundle-*` rules).

## Hydration / no flicker

| Pattern | Do | Don't |
| --- | --- | --- |
| Theme | `next-themes` + `suppressHydrationWarning` on `<html>`; keep default theme CSS vars in tokens | Set theme class only in `useEffect` |
| Auth UI | Reserve space / skeleton while `status === "loading"` | Swap Sign-in ↔ email row after hydrate (CLS) |
| Client date/random | Render placeholder with same box size, or server value | `Date.now()` / `Math.random()` in render without guard |
| Browser APIs | Read in effect or inline blocking script (see Vercel `rendering-hydration-no-flicker`) | Touch `window`/`localStorage` during SSR render |

## Sliders / carousels (first frames)

**Problem:** SSR HTML often dumps all slides in a row without transform/width JS → wrong layout until hydrate.

**Required pattern:**

1. **Fixed viewport** — container has explicit aspect-ratio or height; `overflow: hidden`.
2. **First slide correct in HTML** — active slide (index 0) visible; others offscreen via CSS (`translate` / absolute), not relying on JS init.
3. **SSR-safe markup** — same DOM structure server + client; `initialIndex` from props (not `undefined` → `0` after mount).
4. **Enhance after mount** — drag/autoplay only after hydration; do not change slide width on mount.
5. **Prefer CSS** — `scroll-snap` for progressive enhancement; JS carousel must not be required for readable first paint.
6. **Dynamic import** — if library is heavy: `next/dynamic(() => import(...), { ssr: true, loading: () => <SliderSkeleton /> })` where skeleton **matches final dimensions**.

```tsx
// ✅ First frame stable without JS
<section className="relative aspect-[16/9] overflow-hidden">
  <ul className="flex h-full w-full">
    {slides.map((slide, i) => (
      <li
        key={slide.id}
        className="h-full w-full shrink-0"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }} // activeIndex from props, default 0
        aria-hidden={i !== activeIndex}
      >
        {/* LCP image only on slide 0 with priority */}
      </li>
    ))}
  </ul>
</section>
```

```tsx
// ❌ Broken first paint
<div ref={trackRef}>{/* widths set only in useEffect → CLS */}</div>
```

## SEO (App Router)

- Per-route `generateMetadata`; locale-aware titles when under `[locale]`.
- Canonical + `metadataBase` from env (`NEXT_PUBLIC_SITE_URL`).
- JSON-LD via `@repo/core/seo` helpers when entity pages need it.
- No empty `<title>`; no duplicate H1; meaningful `alt` on LCP image.

## Reject

- `useEffect` that sets initial visible slide index / hero content.
- Mounting carousel only with `ssr: false` and no dimension-matched fallback.
- Auth/theme-dependent chrome without reserved layout.
- Fetching LCP data only on the client when it can be RSC-fetched.

## Related

- Rules: `.cursor/rules/web-performance.mdc`, `hydration-ui-stability.mdc`
- Vercel: `.cursor/skills/react-best-practices`
- Singletons / bundle runtime: `.cursor/skills/fe-runtime-singletons`
