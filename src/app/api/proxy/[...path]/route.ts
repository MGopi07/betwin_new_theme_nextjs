/**
 * Next.js API Proxy — /api/proxy/[...path]
 * ─────────────────────────────────────────────────────────────────────────────
 * Forwards every client-side request to the Laravel backend server-to-server,
 * solving CORS completely. The backend URL never leaks to the browser.
 *
 * Client calls:  GET /api/proxy/api/v1/blogs
 * Proxy calls:   GET http://127.0.0.1:8000/api/v1/blogs  (server → server)
 */

import { NextRequest, NextResponse } from "next/server";

// Server-side only — not exposed to the browser
const BACKEND = (process.env.API_BASE_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const backendPath = "/" + path.join("/");

  // Forward query string
  const search = req.nextUrl.search ?? "";
  const url = `${BACKEND}${backendPath}${search}`;

  // Forward the request to the backend
  const headers = new Headers();
  headers.set("Accept", "application/json");
  headers.set("Content-Type", "application/json");

  const init: RequestInit = {
    method: req.method,
    headers,
  };

  // Forward body for POST/PUT/PATCH
  if (["POST", "PUT", "PATCH"].includes(req.method)) {
    init.body = await req.text();
  }

  try {
    const backendRes = await fetch(url, init);
    const data = await backendRes.text();

    return new NextResponse(data, {
      status: backendRes.status,
      headers: {
        "Content-Type": backendRes.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch (err) {
    console.error(`[proxy] Failed to reach backend at ${url}:`, err);
    return NextResponse.json(
      { message: "Backend unavailable. Please try again later." },
      { status: 503 }
    );
  }
}

export const GET    = handler;
export const POST   = handler;
export const PUT    = handler;
export const PATCH  = handler;
export const DELETE = handler;
