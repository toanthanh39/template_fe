import { describe, expect, it } from "vitest";

import { createBrowserSingleton, createLazySingleton } from "./create-singleton";

describe("singletons", () => {
  it("reuses a lazy singleton", () => {
    let calls = 0;
    const getValue = createLazySingleton(() => {
      calls += 1;
      return { calls };
    });
    expect(getValue()).toBe(getValue());
    expect(calls).toBe(1);
  });

  it("does not share browser singletons across server calls", () => {
    let calls = 0;
    const getValue = createBrowserSingleton(() => {
      calls += 1;
      return calls;
    });
    expect(getValue()).not.toBe(getValue());
    expect(calls).toBe(2);
  });
});
