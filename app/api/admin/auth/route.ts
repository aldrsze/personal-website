import { NextResponse } from 'next/server';
import { COOKIE, MAX_AGE, createToken, isAdmin, safeEqual } from '@/lib/session';

export async function GET() {
  return new NextResponse(null, { status: (await isAdmin()) ? 204 : 401 });
}

export async function POST(request: Request) {
  const { password } = await request.json().catch(() => ({}));
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected || typeof password !== 'string' || !safeEqual(password, expected)) {
    await new Promise((r) => setTimeout(r, 800)); // slows down guessing
    return NextResponse.json({ error: 'wrong password' }, { status: 401 });
  }

  const res = new NextResponse(null, { status: 204 });
  res.cookies.set(COOKIE, createToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: MAX_AGE,
  });
  return res;
}

export async function DELETE() {
  const res = new NextResponse(null, { status: 204 });
  res.cookies.delete(COOKIE);
  return res;
}
