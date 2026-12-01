import NextAuth, { type NextAuthConfig, type User } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import type { IAuthProvider } from "../http/types";
import { createBearerAuthProvider } from "./providers";

export type CredentialAccount = {
  id: string;
  email: string;
  name: string;
  accessToken: string;
};

export type CheckCredentials = (input: {
  email: string;
  password: string;
}) => Promise<CredentialAccount | null>;

type CreateAuthConfigOptions = {
  checkCredentials: CheckCredentials;
  secret?: string;
};

export const createAuthConfig = ({ checkCredentials, secret }: CreateAuthConfigOptions): NextAuthConfig => ({
  trustHost: true,
  secret,
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = String(credentials?.email ?? "").trim();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        const account = await checkCredentials({ email, password });
        if (!account) return null;

        return {
          id: account.id,
          email: account.email,
          name: account.name,
          accessToken: account.accessToken,
        } satisfies User;
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user?.accessToken) token.accessToken = user.accessToken;
      return token;
    },
    session({ session, token }) {
      const accessToken = token.accessToken;
      if (typeof accessToken === "string") session.accessToken = accessToken;
      return session;
    },
  },
});

export const createNextAuth = (config: NextAuthConfig) => NextAuth(config);

export const createNextAuthHttpProvider = (getAccessToken: () => Promise<string | null>): IAuthProvider =>
  createBearerAuthProvider(getAccessToken);
