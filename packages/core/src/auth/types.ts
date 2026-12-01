import type { DefaultSession } from "next-auth";

export type AuthSessionUser = {
  id?: string;
  email?: string | null;
  name?: string | null;
};

declare module "next-auth" {
  interface User {
    accessToken?: string;
  }

  interface Session {
    accessToken?: string;
    user?: AuthSessionUser & DefaultSession["user"];
  }
}
