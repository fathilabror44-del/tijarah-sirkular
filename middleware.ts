import { NextResponse, type NextRequest } from "next/server";

// Placeholder middleware — when Supabase Auth is wired up, refresh the session here.
// See: https://supabase.com/docs/guides/auth/server-side/nextjs
export function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
