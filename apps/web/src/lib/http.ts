import { createHttp, type IHttp } from "@repo/core/http";
import { createBrowserSingleton } from "@repo/core/runtime";

import { env } from "@/env";

import { sessionAuthProvider } from "./session-auth";

/** Shared API client (NEXT_PUBLIC_API_BASE_URL). Prefer this over `createHttp` at call sites. */
export const getHttp = createBrowserSingleton<IHttp>(() =>
  createHttp({
    baseUrl: env.NEXT_PUBLIC_API_BASE_URL,
    getAuth: sessionAuthProvider,
  })
);

/** Same-origin client for Next route handlers (`/api/*`). */
export const getOriginHttp = createBrowserSingleton<IHttp>(() => {
  const baseUrl = typeof window === "undefined" ? env.NEXT_PUBLIC_SITE_URL : window.location.origin;
  return createHttp({
    baseUrl,
    getAuth: sessionAuthProvider,
  });
});
