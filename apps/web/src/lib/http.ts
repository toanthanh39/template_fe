import { createHttp, type IHttp } from "@repo/core/http";

import { env } from "@/env";

import { sessionAuthProvider } from "./session-auth";

let http: IHttp | undefined;

export const getHttp = (): IHttp => {
  http ??= createHttp({
    baseUrl: env.NEXT_PUBLIC_API_BASE_URL,
    getAuth: sessionAuthProvider,
  });
  return http;
};
