import { HttpError, type CreateHttpConfig, type HttpMethod, type HttpRequestOptions, type IHttp } from "./types";

const buildUrl = (baseUrl: string, path: string, params?: HttpRequestOptions["params"]) => {
  const url = new URL(path.replace(/^\//, ""), baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
};

const parseBody = async (response: Response) => {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
};

const toHttpError = (status: number, url: string, body: unknown) => {
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    const errors = Array.isArray(record.errors)
      ? record.errors.map(String)
      : [String(record.message ?? `HTTP ${status}`)];
    return new HttpError({
      status,
      errors,
      error_detail: Array.isArray(record.error_detail) ? record.error_detail : undefined,
      url,
    });
  }
  return new HttpError({ status, errors: [String(body ?? `HTTP ${status}`)], url });
};

export const createHttp = (config: CreateHttpConfig): IHttp => {
  const request = async <T>(method: HttpMethod, path: string, options: HttpRequestOptions = {}): Promise<T> => {
    const url = buildUrl(config.baseUrl, path, options.params);
    const authHeaders = config.getAuth ? await config.getAuth.getHeaders() : {};
    const headers: Record<string, string> = {
      Accept: "application/json",
      ...authHeaders,
      ...options.headers,
    };
    if (options.body !== undefined) {
      headers["Content-Type"] = headers["Content-Type"] ?? "application/json";
    }

    config.onDebug?.({ method, url });

    const response = await fetch(url, {
      method,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: options.cache,
      next: options.next,
      signal: options.signal,
    } as RequestInit);

    config.onDebug?.({ method, url, status: response.status });

    const body = await parseBody(response);
    if (!response.ok) {
      throw toHttpError(response.status, url, body);
    }
    return body as T;
  };

  return {
    get: (path, options) => request("GET", path, options),
    post: (path, body, options) => request("POST", path, { ...options, body }),
    put: (path, body, options) => request("PUT", path, { ...options, body }),
    patch: (path, body, options) => request("PATCH", path, { ...options, body }),
    delete: (path, options) => request("DELETE", path, options),
  };
};
