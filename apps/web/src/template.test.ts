import { describe, expect, it } from "vitest";

import { envSchema } from "./env";
import { routing } from "./i18n/routing";
import { appTemplate } from "./template";

describe("app template contract", () => {
  it("declares the same env keys as the zod schema", () => {
    expect(Object.keys(envSchema.shape).sort()).toEqual(Object.keys(appTemplate.env).sort());
  });

  it("matches i18n locales", () => {
    expect([...routing.locales]).toEqual(appTemplate.domain.locales);
    expect(routing.defaultLocale).toBe(appTemplate.domain.defaultLocale);
  });

  it("gives every public env var a default", () => {
    for (const [key, spec] of Object.entries(appTemplate.env)) {
      if (spec.public && spec.required) {
        expect(spec.default, key).toBeTruthy();
      }
    }
  });
});
