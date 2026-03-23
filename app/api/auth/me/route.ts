import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth"

export async function GET(req: Request) {
  const result = await getSession(req.headers)

  if ("user" in result && result.user) {
    return NextResponse.json(result.user)
  }

  const status =
    result.reason === "session_mismatch" ? 403 : 401

  return NextResponse.json(
    {
      error:
        result.reason === "session_mismatch"
          ? "Session does not match this device or network"
          : "Unauthorized",
    },
    { status }
  )
}
