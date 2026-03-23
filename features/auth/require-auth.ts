import { getSession } from "@/lib/auth"
import type { SessionUser } from "@/lib/auth"
import { NextResponse } from "next/server"

type RequireAuthResult =
  | { user: SessionUser }
  | { response: NextResponse }

/**
 * Use em Route Handlers que precisam de usuário autenticado.
 * Valida JWT no cookie e que o User-Agent + IP batem com o login.
 *
 * @example
 * export async function GET(req: Request) {
 *   const result = await requireAuth(req)
 *   if ("response" in result) return result.response
 *   const { user } = result
 *   // ... usar user
 * }
 */
export async function requireAuth(req: Request): Promise<RequireAuthResult> {
  const session = await getSession(req.headers)

  if ("user" in session && session.user) {
    return { user: session.user }
  }

  const status = session.reason === "session_mismatch" ? 403 : 401
  const message =
    session.reason === "session_mismatch"
      ? "Session does not match this device or network"
      : "Unauthorized"

  return {
    response: NextResponse.json({ error: message }, { status }),
  }
}
