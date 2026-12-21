import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Site activation switch.
 *
 * SITE_ACTIVE=true  -> the full official site is live.
 * anything else     -> every public page shows /site-paused instead.
 *
 * Set SITE_ACTIVE=true in your hosting environment (Vercel: Project Settings
 * -> Environment Variables) to unlock the site. Redeploy or restart the server
 * after you change the value.
 */
function isSiteActive() {
  return process.env.SITE_ACTIVE === "true";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isSiteActive()) {
    // Do not show the lock page once the site is paid and active.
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
