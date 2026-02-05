import { NextResponse } from 'next/server'
import { AuthService } from '@/features/auth/auth.service'
import { AppError } from '@/features/shared/errors/app-error';

const auth = new AuthService()

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await auth.login(body.email, body.password);

    return NextResponse.json(user);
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
