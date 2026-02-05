import { AuthService } from "@/features/auth/auth.service";
import { AppError } from "@/features/shared/errors/app-error";
import { NextResponse } from "next/server";

const auth = new AuthService()

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await auth.register(body);

    return NextResponse.json(user, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof AppError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
