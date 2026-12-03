# Add a feature

Copy the shape of `apps/web/src/features/example-post`.

1. `api/schema.ts` — Zod is the source of types.
2. `api/mapper.ts` — called by the service, not the repository.
3. `api/repository.ts` — `IHttp` in, `parseApiData` before return.
4. `api/service.ts` — receives `getHttp()`.
5. `queries` — `useQuery` / `useMutation` and a key factory.
6. `ui` — `@repo/ui` primitives only.
7. `index.ts` — pages import this barrel, not deep files.

Agent skill: `.cursor/skills/fe-add-feature/SKILL.md`.
