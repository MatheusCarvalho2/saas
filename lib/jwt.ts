import { SignJWT, jwtVerify } from "jose"

export const JWT_COOKIE_NAME = "auth_token"

const JWT_ISSUER = "nextjs-prisma"
const JWT_AUDIENCE = "nextjs-prisma-app"
const JWT_EXPIRATION = "7d" // 7 dias, alinhado ao maxAge do cookie

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET
  if (!secret || secret.length < 32) {
    throw new Error(
      "JWT_SECRET must be set in .env and have at least 32 characters"
    )
  }
  return new TextEncoder().encode(secret)
}

export type JwtPayload = {
  sub: string
  ua: string
  ip: string
  iat: number
  exp: number
}

/**
 * Gera um JWT contendo o id do usuário, user-agent e IP.
 * Usado no login para criar a sessão.
 */
export async function createToken(
  userId: number,
  userAgent: string,
  clientIp: string
): Promise<string> {
  const secret = getSecret()
  const token = await new SignJWT({
    ua: userAgent,
    ip: clientIp,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRATION)
    .sign(secret)

  return token
}

/**
 * Valida o JWT e retorna o payload (sub, ua, ip).
 * Retorna null se o token for inválido ou expirado.
 */
export async function verifyToken(token: string): Promise<JwtPayload | null> {
  try {
    const secret = getSecret()
    const { payload } = await jwtVerify(token, secret, {
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    })
    return payload as unknown as JwtPayload
  } catch {
    return null
  }
}

/**
 * Extrai o IP do cliente a partir dos headers (proxy-friendly).
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? ""
  }
  return headers.get("x-real-ip") ?? ""
}

/**
 * Extrai o User-Agent da requisição.
 */
export function getUserAgent(headers: Headers): string {
  return headers.get("user-agent") ?? ""
}
