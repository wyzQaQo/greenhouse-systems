import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The /zh locale was removed from 100shade.com (English-first site).
  // Send any legacy Chinese URL to its English equivalent with a permanent
  // 301 so inbound links keep working instead of landing on /en/zh (404).
  if (pathname === "/zh" || pathname.startsWith("/zh/")) {
    const target =
      pathname === "/zh" ? "/en" : "/en" + pathname.slice("/zh".length);
    return NextResponse.redirect(new URL(target, request.url), 301);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
