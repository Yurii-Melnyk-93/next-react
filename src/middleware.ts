import { NextRequest, NextResponse } from "next/server";

const SESSION_COOKIE = "docpay_session";
const PUBLIC_PATHS = ["/", "/login", "/signup"];

// Cheap redirect guard based on cookie presence only (Edge runtime can't easily verify
// the JWT here). Actual authorization still happens server-side via requireOrgId().
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has(SESSION_COOKIE);
  const isPublicPath = PUBLIC_PATHS.includes(pathname);

  if (!hasSession && !isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (hasSession && isPublicPath) {
    return NextResponse.redirect(new URL("/invoices", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
