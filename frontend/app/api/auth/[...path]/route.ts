import { NextRequest, NextResponse } from "next/server";

const AUTH_SERVICE_URL = (
  process.env.INTERNAL_AUTH_SERVICE_URL ||
  process.env.NEXT_PUBLIC_AUTH_SERVICE_URL ||
  "http://127.0.0.1:8001"
).replace(/\/+$/, "");

async function handleRequest(request: NextRequest) {
  try {
    // Extract the path after /api/auth/
    const pathName = request.nextUrl.pathname;
    const path = pathName.replace(/^\/api\/auth\/?/, "");
    
    const targetUrl = `${AUTH_SERVICE_URL}/auth/${path}${request.nextUrl.search}`;

    const headers = new Headers(request.headers);
    headers.delete("host");

    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      body: request.method !== "GET" && request.method !== "HEAD" ? await request.arrayBuffer() : undefined,
      redirect: "manual",
    });

    const responseHeaders = new Headers(response.headers);
    
    // Some headers like content-encoding might cause issues if passed directly through Next.js
    responseHeaders.delete("content-encoding");
    responseHeaders.delete("content-length");

    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Auth proxy error:", error);
    return new NextResponse(JSON.stringify({ detail: "WorkPilot could not reach the sign-in service. Please try again shortly." }), {
      status: 503,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
export const OPTIONS = handleRequest;
