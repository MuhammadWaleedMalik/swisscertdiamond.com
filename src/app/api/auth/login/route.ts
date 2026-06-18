import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken, createCookieHeader } from '@/lib/jwt';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin@123456';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    // Check admin credentials from env first
    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      const token = signToken({ id: 'admin', email: ADMIN_EMAIL, name: 'Admin', role: 'admin' });
      const response = NextResponse.json(
        { message: 'Welcome, Admin!', user: { id: 'admin', name: 'Admin', email: ADMIN_EMAIL, role: 'admin' } },
        { status: 200 }
      );
      response.headers.set('Set-Cookie', createCookieHeader(token));
      return response;
    }

    await connectDB();

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const token = signToken({ id: user._id.toString(), email: user.email, name: user.name, role: user.role });

    const response = NextResponse.json(
      { message: `Welcome back, ${user.name}!`, user: { id: user._id, name: user.name, email: user.email, role: user.role } },
      { status: 200 }
    );
    response.headers.set('Set-Cookie', createCookieHeader(token));
    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
