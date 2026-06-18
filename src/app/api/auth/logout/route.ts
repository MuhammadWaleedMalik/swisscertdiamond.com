import { NextResponse } from 'next/server';
import { clearCookieHeader } from '@/lib/jwt';

export async function POST() {
  const response = NextResponse.json({ message: 'Logged out successfully.' }, { status: 200 });
  response.headers.set('Set-Cookie', clearCookieHeader());
  return response;
}
