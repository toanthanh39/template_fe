import { afterEach, describe, expect, it, vi } from "vitest";

import { createHttp } from "./create-http";
import { HttpError } from "./types";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createHttp", () => {
  it("sends auth headers and parses json", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const http = createHttp({
      baseUrl: "https://api.example.com",
      getAuth: { getHeaders: async () => ({ Authorization: "Bearer t" }) },
    });

    await expect(http.get<{ ok: boolean }>("/posts", { params: { userId: 1 } })).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://api.example.com/posts?userId=1",
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({ Authorization: "Bearer t" }),
      })
    );
  });

  it("throws HttpError on a failed response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ errors: ["nope"] }), { status: 422 }))
    );
    const http = createHttp({ baseUrl: "https://api.example.com" });
    await expect(http.post("/posts", { title: "a" })).rejects.toBeInstanceOf(HttpError);
  });
});
