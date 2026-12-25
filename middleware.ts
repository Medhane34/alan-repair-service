import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Site activation switch (maintenance / lock mode).
 *
 * The site is ACTIVE by default (for example when SITE_ACTIVE is not set).
 * Set SITE_ACTIVE=false in the hosting environment to show the lock page
 * (/site-paused) on every public page. Set it to true, or remove it, to bring
 * the full official site back. Restart or redeploy after any change.
 *
 * Full guide: docs/SITE-MAINTENANCE-MODE.md
 */
function isSiteActive() {
  return process.env.SITE_ACTIVE !== "false";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isSiteActive()) {
    // Do not show the lock page while the site is active.
    if (pathname === "/site-paused") {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // Let the lock page itself load without a rewrite loop.
  if (pathname === "/site-paused") {
    return NextResponse.next();
  }

  // Show the lock page for every other public route.
  return NextResponse.rewrite(new URL("/site-paused", request.url));
}

export const config = {
  // Skip API routes, Next.js internals and static files (anything with a dot).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
