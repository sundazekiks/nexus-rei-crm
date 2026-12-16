import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

const AUTH_PAGES = ["/", "/login", "/signup"];

export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const hasSession = !!getSessionCookie(request);
    const isAuthPage = AUTH_PAGES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

    // Logged-in users have no business on login/signup
    if (hasSession && isAuthPage) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Everything else matched below requires a session
    if (!hasSession && !isAuthPage) {
        const url = new URL("/", request.url);
        url.searchParams.set("callbackUrl", pathname + search);
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // Skip Next internals, static files, and the auth API itself
        "/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)",
    ],
};