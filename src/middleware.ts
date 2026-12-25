import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS =
...
.has("cocagne_preview_access");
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