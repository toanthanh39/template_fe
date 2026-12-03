import { describe, expect, it } from "vitest";

import { HttpError } from "../http/types";
import { normalizeError } from "./normalize";

describe("normalizeError", () => {
  it("keeps HttpError", () => {
    const error = new HttpError({ status: 404, errors: ["missing"] });
    expect(normalizeError(error)).toBe(error);
  });

  it("wraps Error and unknown values", () => {
    expect(normalizeError(new Error("boom")).errors).toEqual(["boom"]);
    expect(normalizeError("nope").status).toBe(500);
  });
});
