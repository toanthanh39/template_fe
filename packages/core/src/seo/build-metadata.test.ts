import { describe, expect, it } from "vitest";

import { buildMetadata } from "./build-metadata";

describe("buildMetadata", () => {
  it("sets title, description, and canonical", () => {
    const metadata = buildMetadata({
      title: "Post",
      description: "Body",
      canonical: "https://example.com/posts/1",
      siteName: "Example",
    });
    expect(metadata.title).toBe("Post");
    expect(metadata.description).toBe("Body");
    expect(metadata.alternates).toEqual({ canonical: "https://example.com/posts/1" });
    expect(metadata.openGraph).toMatchObject({ siteName: "Example", url: "https://example.com/posts/1" });
  });
});
