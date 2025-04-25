import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

// Setup next-intl middleware
const intlMiddleware = createMiddleware(routing);

// Define routes that require auth
const protectedRoutes = ["/dashboard"];

const authRoutes = ["/login", "/forgot-password", "reset-password"];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get the locale from pathname
  const localeInPath = routing.locales.find((locale) =>
    pathname.startsWith(`/${locale}`)
  );

  // If locale is missing, redirect to defaultLocale
  if (!localeInPath) {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  // Otherwise, handle locale logic
  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
