import { cookies } from "next/headers"
import { verifyToken, getClientIp, getUserAgent, JWT_COOKIE_NAME } from "./jwt"
import prisma from "./prisma"

export type SessionUser = {
  id: number
  email: string
  name: string
}

export type SessionResult =
  | { user: SessionUser }
  | { user: null; reason: "no_token" | "invalid_token" | "session_mismatch" }

/**
 * Obtém a sessão atual: valida JWT no cookie e garante que
 * o User-Agent e IP da requisição atual batem com os do token.
 * Assim só o mesmo dispositivo/rede do login pode usar a sessão.
 */
export async function getSession(headers: Headers): Promise<SessionResult> {
  const cookieStore = await cookies()
  const token = cookieStore.get(JWT_COOKIE_NAME)?.value

  if (!token) {
    return { user: null, reason: "no_token" }
  }

  const payload = await verifyToken(token)
  if (!payload?.sub) {
    return { user: null, reason: "invalid_token" }
  }

  const currentIp = getClientIp(headers)
  const currentUa = getUserAgent(headers)

  if (payload.ip !== currentIp || payload.ua !== currentUa) {
    return { user: null, reason: "session_mismatch" }
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(payload.sub) },
    select: { id: true, email: true, name: true },
  })

  if (!user) {
    return { user: null, reason: "invalid_token" }
  }

  return { user }
}

/** Helper: retorna o usuário da sessão ou null (sem detalhar motivo) */
export async function getSessionUser(headers: Headers): Promise<SessionUser | null> {
  const result = await getSession(headers)
  return "user" in result && result.user ? result.user : null
}
