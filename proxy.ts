import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_ROUTES = [
  "/login",
  "/signup",
  "/emailverification",
  "/recoverypassword",
  "/2fa",
  "/notification",
  "/comingsoon",
  "/errorreport",
  "/404",
];

const GUEST_ONLY_ROUTES = [
  "/login",
  "/signup",
  "/emailverification",
  "/recoverypassword",
  "/2fa",
];

const isRouteMatch = (pathname: string, routes: string[]) =>
  routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;
  const isPublicRoute = isRouteMatch(pathname, PUBLIC_ROUTES);
  const isGuestOnlyRoute = isRouteMatch(pathname, GUEST_ONLY_ROUTES);

  if (!token && (pathname === "/" || !isPublicRoute)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && (isGuestOnlyRoute || pathname === "/")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff2?)$).*)",
  ],
};
