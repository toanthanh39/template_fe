# Web performance, hydration, SEO

## Skills / rules (agent)

| Artifact | Path |
| --- | --- |
| Vercel React best practices (vendored) | `.cursor/skills/react-best-practices/` |
| Template CWV + hydration + sliders | `.cursor/skills/fe-web-performance/` |
| HTTP / Query / SDK singletons | `.cursor/skills/fe-runtime-singletons/` |
| Rules | `.cursor/rules/web-performance.mdc`, `hydration-ui-stability.mdc`, `runtime-singletons.mdc` |

Upstream: [vercel-labs/agent-skills/react-best-practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) (MIT).

## Review findings (template)

| Area | Status | Fix / rule |
| --- | --- | --- |
| QueryClient | OK — per-request server, browser singleton | Keep `getQueryClient` |
| HTTP | Was re-`createHttp` in sign-in probe | `getHttp` / `getOriginHttp` via `createBrowserSingleton` |
| Auth menu CLS | Session flip Sign-in ↔ email | Skeleton while `status === "loading"` |
| Theme flash | Mitigated | `suppressHydrationWarning` on `<html>` + `disableTransitionOnChange` |
| SEO shell | OK baseline | `buildMetadata`, sitemap, robots — extend per feature page |
| Sliders | None in template yet | Skill mandates SSR-safe first slide + fixed viewport |

## Runtime helpers

```ts
import { createBrowserSingleton } from "@repo/core/runtime";
import { getHttp, getOriginHttp } from "@/lib/http";
```

## When adding a carousel

1. Fixed aspect/height container, `overflow-hidden`.
2. Slide 0 correct in SSR HTML (CSS transform / scroll-snap).
3. Same `initialIndex` server + client.
4. Autoplay/drag after mount only.
5. Optional `next/dynamic` with dimension-matched skeleton.
