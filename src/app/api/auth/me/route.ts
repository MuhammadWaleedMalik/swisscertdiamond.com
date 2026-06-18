import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { getTokenFromRequest } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    // Admin from env doesn't have a DB record
    if (payload.role === 'admin' && payload.id === 'admin') {
      return NextResponse.json({ user: { id: 'admin', name: 'Admin', email: payload.email, role: 'admin' } });
    }

    await connectDB();
    const user = await User.findById(payload.id).select('-password');
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        package: user.package,
        packageStatus: user.packageStatus,
      },
    });
  } catch (error) {
    console.error('Me error:', error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
