import { NextRequest, NextResponse } from "next/server"
import createIntlMiddleware from "next-intl/middleware"
import { routing } from "@/i18n/routing"
import { JWT_COOKIE_NAME, verifyToken } from "@/lib/jwt"

const intlMiddleware = createIntlMiddleware(routing)

const publicPathnames = new Set(["/", "/access"])

function isPublicPath(pathname: string): boolean {
  return publicPathnames.has(pathname)
}

export default async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname
  const token = req.cookies.get(JWT_COOKIE_NAME)?.value
  const payload = token ? await verifyToken(token) : null
  const isLoggedIn = Boolean(payload?.sub)

  if (isPublicPath(pathname)) {
    if (isLoggedIn) {
      return NextResponse.redirect(new URL("/dashboard", req.url))
    }
    return intlMiddleware(req)
  }

  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/", req.url))
  }

  return intlMiddleware(req)
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
}
