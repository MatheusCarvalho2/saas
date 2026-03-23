import { NextResponse } from "next/server"
import { AuthService } from "@/features/auth/auth.service"
import { AppError } from "@/features/shared/errors/app-error"
import { createToken, getClientIp, getUserAgent, JWT_COOKIE_NAME } from "@/lib/jwt"

const auth = new AuthService()

const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const user = await auth.login(body.email, body.password)

    const ip = getClientIp(req.headers)
    const ua = getUserAgent(req.headers)
    const token = await createToken(user.id, ua, ip)

    const response = NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
    })

    response.cookies.set(JWT_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    })

    return response
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      )
    }

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ error: "Unexpected error" }, { status: 500 })
  }
}
