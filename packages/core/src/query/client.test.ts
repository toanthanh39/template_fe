import { describe, expect, it } from "vitest";

import { getQueryClient } from "./client";

describe("getQueryClient", () => {
  it("creates a new client per server call", () => {
    expect(getQueryClient()).not.toBe(getQueryClient());
  });
});
