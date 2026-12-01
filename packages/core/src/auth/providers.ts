import type { IAuthProvider } from "../http/types";

export const createBearerAuthProvider = (getToken: () => Promise<string | null> | string | null): IAuthProvider => ({
  getHeaders: async () => {
    const token = await getToken();
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
  },
});

export const anonymousAuthProvider: IAuthProvider = {
  getHeaders: () => ({}),
};
