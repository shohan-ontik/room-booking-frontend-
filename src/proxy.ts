import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth";

/** Sends signed-out visitors to the sign-in page, and signed-in ones past it. */
export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  const onSignIn = request.nextUrl.pathname === "/signin";

  if (!session && !onSignIn) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  if (session && onSignIn) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
