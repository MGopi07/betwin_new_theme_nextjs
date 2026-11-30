/**
 * Centralized API Client for Betwin
 * ─────────────────────────────────────────────────────────────────────────────
 * Server components  → call backend directly via API_BASE_URL (server-only env)
 * Client components  → call /api/proxy/... (Next.js route that forwards server→server)
 *
 * This two-URL approach solves CORS completely:
 *   Browser never touches the backend directly.
 *
 * Usage:
 *   import { apiClient } from "@/lib/api/client";
 *   const data = await apiClient.get<MyType>("/api/v1/blogs");
 */

/**
 * Pick the right base URL:
 * - On the server (SSR / RSC):  use API_BASE_URL (direct, never sent to browser)
 * - On the client (browser):    use NEXT_PUBLIC_API_BASE_URL = "/api/proxy"
 */
function getBaseUrl(): string {
  // Server-side: prefer the direct backend URL
  if (typeof window === "undefined") {
    return (
      process.env.API_BASE_URL?.replace(/\/$/, "") ??
      process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
      "http://127.0.0.1:8000"
    );
  }
  // Client-side: always go through the Next.js proxy (avoids CORS)
  return (
    process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "/api/proxy"
  );
}

const BASE_URL = getBaseUrl();

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly statusText: string,
    message?: string
  ) {
    super(message ?? `API Error ${status}: ${statusText}`);
    this.name = "ApiError";
  }
}

type RequestOptions = Omit<RequestInit, "method" | "body"> & {
  /** Next.js fetch cache options */
  next?: NextFetchRequestConfig;
};

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options: RequestOptions = {}
): Promise<T> {
  const url = `${getBaseUrl()}${path}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...options,
  });

  if (!res.ok) {
    let message: string | undefined;
    try {
      const json = await res.json();
      message = json?.message ?? json?.error;
    } catch {
      /* ignore */
    }
    throw new ApiError(res.status, res.statusText, message);
  }

  // 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}

/** Build a query string from a params object, omitting undefined/empty values */
export function buildQuery(
  params: Record<string, string | number | boolean | undefined | null>
): string {
  const qs = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&");
  return qs ? `?${qs}` : "";
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return request<T>("GET", path, undefined, options);
  },

  post<T>(path: string, body: unknown, options?: RequestOptions) {
    return request<T>("POST", path, body, options);
  },

  put<T>(path: string, body: unknown, options?: RequestOptions) {
    return request<T>("PUT", path, body, options);
  },

  patch<T>(path: string, body: unknown, options?: RequestOptions) {
    return request<T>("PATCH", path, body, options);
  },

  delete<T>(path: string, options?: RequestOptions) {
    return request<T>("DELETE", path, undefined, options);
  },
};
