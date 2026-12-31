import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/lib/authToken";

/** Sends signed-out visitors to the sign-in page, and signed-in ones past it. */
export function proxy(request: NextRequest) {
  const signedIn = Boolean(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
  const onSignIn = request.nextUrl.pathname === "/signin";

  if (!signedIn && !onSignIn) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  if (signedIn && onSignIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
