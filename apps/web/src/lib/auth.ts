import { createAuthConfig, createNextAuth, type CredentialAccount } from "@repo/core/auth";

const demoAccount = (): CredentialAccount | null => {
  const email = process.env.AUTH_DEMO_EMAIL;
  const password = process.env.AUTH_DEMO_PASSWORD;
  const accessToken = process.env.AUTH_DEMO_TOKEN;
  if (!email || !password || !accessToken) return null;
  return { id: email, email, name: email, accessToken };
};

export const { handlers, auth, signIn, signOut } = createNextAuth(
  createAuthConfig({
    secret: process.env.AUTH_SECRET,
    checkCredentials: async ({ email, password }) => {
      const account = demoAccount();
      if (!account) return null;
      if (email !== account.email || password !== process.env.AUTH_DEMO_PASSWORD) return null;
      return account;
    },
  })
);
