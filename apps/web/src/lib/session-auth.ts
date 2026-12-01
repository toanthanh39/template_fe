import { createNextAuthHttpProvider } from "@repo/core/auth";
import { getSession } from "next-auth/react";

import { auth } from "./auth";

export const sessionAuthProvider = createNextAuthHttpProvider(async () => {
  if (typeof window === "undefined") {
    try {
      const session = await auth();
      return session?.accessToken ?? null;
    } catch {
      return null;
    }
  }

  const session = await getSession();
  return session?.accessToken ?? null;
});
