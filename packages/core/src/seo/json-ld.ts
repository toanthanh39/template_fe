export const jsonLdScript = (data: Record<string, unknown>) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
