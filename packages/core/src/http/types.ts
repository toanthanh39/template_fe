export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type NextFetchCache = {
  revalidate?: number | false;
  tags?: string[];
};

export type HttpRequestOptions = {
  params?: Record<string, string | number | boolean | undefined | null>;
  headers?: Record<string, string>;
  body?: unknown;
  cache?: RequestCache;
  next?: NextFetchCache;
  signal?: AbortSignal;
};

export type HttpErrorBody = {
  status: number;
  errors: string[];
  error_detail?: unknown[];
  url?: string;
};

export class HttpError extends Error {
  readonly status: number;
  readonly errors: string[];
  readonly error_detail?: unknown[];
  readonly url?: string;

  constructor(body: HttpErrorBody) {
    super(body.errors[0] ?? `HTTP ${body.status}`);
    this.name = "HttpError";
    this.status = body.status;
    this.errors = body.errors;
    this.error_detail = body.error_detail;
    this.url = body.url;
  }
}

export type IAuthProvider = {
  getHeaders: () => Promise<Record<string, string>> | Record<string, string>;
};

export type CreateHttpConfig = {
  baseUrl: string;
  getAuth?: IAuthProvider;
  onDebug?: (info: { method: HttpMethod; url: string; status?: number }) => void;
};

export type IHttp = {
  get: <T>(path: string, options?: HttpRequestOptions) => Promise<T>;
  post: <T>(path: string, body?: unknown, options?: HttpRequestOptions) => Promise<T>;
  put: <T>(path: string, body?: unknown, options?: HttpRequestOptions) => Promise<T>;
  patch: <T>(path: string, body?: unknown, options?: HttpRequestOptions) => Promise<T>;
  delete: <T>(path: string, options?: HttpRequestOptions) => Promise<T>;
};
