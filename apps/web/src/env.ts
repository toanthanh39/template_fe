import { createEnv } from "@repo/core/env";
import { z } from "zod";

import { templateEnvDefault } from "@/template";

const requiredUrl = (key: string) => z.string().url().default(templateEnvDefault(key) ?? "");

const optionalSecret = (key: string) => {
  const fallback = templateEnvDefault(key);
  const schema = z.string().min(1);
  return fallback ? schema.default(fallback) : schema.optional();
};

export const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: requiredUrl("NEXT_PUBLIC_SITE_URL"),
  NEXT_PUBLIC_API_BASE_URL: requiredUrl("NEXT_PUBLIC_API_BASE_URL"),
  AUTH_SECRET: z.string().min(1).optional(),
  AUTH_DEMO_EMAIL: optionalSecret("AUTH_DEMO_EMAIL"),
  AUTH_DEMO_PASSWORD: optionalSecret("AUTH_DEMO_PASSWORD"),
  AUTH_DEMO_TOKEN: optionalSecret("AUTH_DEMO_TOKEN"),
});

export const env = createEnv(envSchema);
