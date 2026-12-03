import { describe, expect, it } from "vitest";
import { z } from "zod";

import { createEnv } from "./create-env";

describe("createEnv", () => {
  it("parses a valid source", () => {
    const env = createEnv(z.object({ NEXT_PUBLIC_SITE_URL: z.string().url() }), {
      NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
    });
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("throws when a value is invalid", () => {
    expect(() => createEnv(z.object({ NEXT_PUBLIC_SITE_URL: z.string().url() }), { NEXT_PUBLIC_SITE_URL: "nope" })).toThrow();
  });
});
