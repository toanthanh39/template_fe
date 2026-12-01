import { createEnv } from "@repo/core/env";
import { z } from "zod";

export const env = createEnv(
  z.object({
    NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
    NEXT_PUBLIC_API_BASE_URL: z.string().url().default("https://jsonplaceholder.typicode.com"),
    AUTH_SECRET: z.string().min(1).optional(),
  })
);
