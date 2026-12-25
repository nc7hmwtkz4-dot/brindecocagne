import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/coming-soon", "/politique-confidentialite", "/mentions-legales"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const previewCookie = request.cookies.get("cocagne_preview_access");
  const hasValidAccess = previewCookie?.value === process.env.PREVIEW_SECRET;

  if (hasValidAccess) {
    return NextResponse.next();
  }

  const comingSoonUrl = new URL("/coming-soon", request.url);
  return NextResponse.redirect(comingSoonUrl);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};