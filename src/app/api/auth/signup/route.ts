import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken, createCookieHeader } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, fullName, description, experience, age } = await request.json();

    if (!name || !email || !password || !fullName) {
      return NextResponse.json({ error: 'Name, email, password and full name are required.' }, { status: 400 });
    }

    await connectDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      fullName,
      description: description || '',
      experience: experience || '',
      age: age || 0,
      role: 'user',
    });

    const token = signToken({ id: user._id.toString(), email: user.email, name: user.name, role: user.role });

    const response = NextResponse.json(
      { message: 'Account created successfully!', user: { id: user._id, name: user.name, email: user.email, role: user.role } },
      { status: 201 }
    );
    response.headers.set('Set-Cookie', createCookieHeader(token));
    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
