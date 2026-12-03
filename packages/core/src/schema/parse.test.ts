import { describe, expect, it } from "vitest";
import { z } from "zod";

import { HttpError } from "../http/types";
import { parseApiData } from "./parse";

const schema = z.object({ id: z.number() });

describe("parseApiData", () => {
  it("returns parsed data", () => {
    expect(parseApiData(schema, { id: 1 }, { context: "test" })).toEqual({ id: 1 });
  });

  it("throws HttpError when the payload does not match", () => {
    expect(() => parseApiData(schema, { id: "x" }, { context: "Post" })).toThrow(HttpError);
  });
});
