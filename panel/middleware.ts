import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";

// Protected Paths
const protectedRoutes = ["/dashboard"];
const authRoutes = ["/auth"];

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request); // for locale support

  const { pathname } = request.nextUrl;
  const locale = request.nextUrl.pathname.split("/")[1]; // e.g., "en | tr"

  const pathWithoutLocale = pathname.replace(`/${locale}`, "");

  const isProtected = protectedRoutes.some((route) =>
    pathWithoutLocale.startsWith(route)
  );

  const isAuthRoute = authRoutes.some((route) =>
    pathWithoutLocale.startsWith(route)
  );

  const isAuthenticated = Boolean(request.cookies.get("refreshToken"));

  /**
   * If user tries to access protected route and is not authenticated
   * redirect user to login
   */
  if (isProtected && !isAuthenticated) {
    const loginUrl = new URL(`/${locale}/auth/login`, request.url);
    loginUrl.searchParams.set("from", pathname); // Preserve the full original path
    return NextResponse.redirect(loginUrl);
  }

  /**
   * If user tries to access auth route and is authenticated
   * redirect user to dashboard
   */
  if (isAuthRoute && isAuthenticated) {
    const from = request.nextUrl.searchParams.get("from");

    // ensuring `from` url starts with a slash
    const safeRedirect =
      from && from.startsWith("/") ? from : `/${locale}/dashboard`;

    const redirectUrl = new URL(safeRedirect, request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
