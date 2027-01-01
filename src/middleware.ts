import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

// Legacy non-target locales retired in favor of core commercial greenhouse markets (en/de/nl/es/fr)
const RETIRED_LOCALES = new Set(["ru", "ar", "ja", "ko"]);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Overseas-only compliance: /zh is strictly removed and must return 404
  if (pathname === "/zh" || pathname.startsWith("/zh/") || pathname === "/zh-cn" || pathname.startsWith("/zh-cn/")) {
    return new NextResponse("Not Found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // Redirect retired non-core locale URLs to English equivalents to preserve inbound equity
  const seg = pathname.split("/")[1]?.toLowerCase();
  if (seg && RETIRED_LOCALES.has(seg)) {
    const rest = pathname.slice(1 + seg.length);
    const target = `/en${rest}`;
    return NextResponse.redirect(new URL(target, request.url), 301);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
