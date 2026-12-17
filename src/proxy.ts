import { NextResponse, type NextRequest } from "next/server";
import { LOCALES, DEFAULT_LOCALE } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Дубли дефолтной локали (/ru, /ru/exams, ...) — 301 на чистый URL.
  // Исключение: сегментные метадата-роуты (og-картинки) живут только под /ru —
  // редирект дал бы цепочку там, где og:image ссылается напрямую.
  if (
    (pathname === "/ru" || pathname.startsWith("/ru/")) &&
    !pathname.endsWith("/opengraph-image")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/ru" ? "/" : pathname.slice("/ru".length);
    return NextResponse.redirect(url, 301);
  }

  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname =
    pathname === "/" ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
