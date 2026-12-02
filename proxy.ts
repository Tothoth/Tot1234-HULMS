import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Auth is handled client-side in each dashboard page using localStorage token checks.
// This file passes all requests through.
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
