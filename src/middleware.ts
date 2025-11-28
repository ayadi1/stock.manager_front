import { auth } from "@/server/auth";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default auth(async (req) => {
    // Skip auth for auth pages and API routes
    if (req.nextUrl.pathname.startsWith("/api/auth/") ||
        req.nextUrl.pathname.startsWith("/api/") ||
        req.nextUrl.pathname.includes("/auth/")) {
        return intlMiddleware(req);
    }

    if (req.auth?.error === "RefreshAccessTokenError") {
        console.log("RefreshAccessTokenError: Redirecting to signin page");
        const newUrl = new URL(`/${routing.defaultLocale}/auth/signin`, req.nextUrl);
        return Response.redirect(newUrl);
    }

    // Check if we're on the root path and need to redirect to default locale
    if (req.nextUrl.pathname === "/") {
        // If user is not authenticated, redirect to signin with locale
        if (!req.auth) {
            const newUrl = new URL(`/${routing.defaultLocale}/auth/signin`, req.nextUrl.origin);
            return Response.redirect(newUrl);
        }
        // If authenticated, let intl middleware handle the locale redirect
        return intlMiddleware(req);
    }

    // Handle internationalization first for locale-prefixed paths
    const intlResponse = intlMiddleware(req);

    // Check authentication for protected routes
    if (!req.auth) {
        // Extract locale from pathname if present
        const pathSegments = req.nextUrl.pathname.split('/').filter(Boolean);
        const firstSegment = pathSegments[0];
        const locale = routing.locales.includes(firstSegment as typeof routing.locales[number])
            ? firstSegment
            : routing.defaultLocale;

        const newUrl = new URL(`/${locale}/auth/signin`, req.nextUrl.origin);
        return Response.redirect(newUrl);
    }

    return intlResponse;
});

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};