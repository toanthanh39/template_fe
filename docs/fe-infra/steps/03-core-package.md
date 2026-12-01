# Step 3 — `@repo/core`

## Mục tiêu

HTTP + QueryProvider + error + env typed. **Zero domain.**

## Folder

```
packages/core/
  package.json          # name: @repo/core, type: module
  src/http/
    types.ts            # HttpError, RequestOptions (next.revalidate, tags)
    create-http.ts      # fetch wrapper
    auth.ts             # IAuthProvider
  src/query/
    client.ts           # getQueryClient() singleton (browser) / per-request (server)
    provider.tsx        # QueryClientProvider + useState
    keys.ts             # createQueryKeys('product', ...)
  src/error/
    normalize.ts
  src/env/
    create-env.ts       # zod parse
  src/index.ts
```

## API tối thiểu

```ts
createHttp({ getAuth, baseUrl, onDebug })
http.get<T>(path, { params, next, cache })
http.post<T>(path, body)

getQueryClient()
QueryProvider

normalizeError(unknown): HttpError
createEnv(schema, process.env)
```

## Rule copy từ core cũ (chọn lọc)

- Giữ ý: server vs client options, `HttpError.errors` + `error_detail`
- Bỏ: `AxiosClient` dual interceptor, `debug-examples.ts` trong public export, `createBaseHttp` new instance mỗi service
- Service/repo **không** nằm package này

## QueryClient

```ts
// provider.tsx — BẮT BUỘC useState
const [client] = useState(() => getQueryClient())
```

Defaults: `retry` skip 4xx, `refetchOnWindowFocus: false`, `staleTime` 30s.

## Done khi

App layout wrap `QueryProvider`. Một `GET` demo (JSON placeholder hoặc `/api/health`) dùng `useQuery` + `createHttp`, **không** axios.

## Test thủ công

- Refresh không mất cache trong session (client nav)
- 401 đi qua auth provider (mock)
