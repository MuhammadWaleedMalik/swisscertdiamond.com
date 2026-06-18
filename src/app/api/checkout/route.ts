import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import User from '@/models/User';
import { getTokenFromRequest } from '@/lib/jwt';

const PACKAGE_PRICES: Record<string, number> = {
  basic: 29,
  standard: 79,
  premium: 199,
};

export async function POST(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload || payload.role === 'admin') {
      return NextResponse.json({ error: 'Please login as a user to checkout.' }, { status: 401 });
    }

    const { package: pkg, cardName, cardNumber, expiry, cvv } = await request.json();

    if (!pkg || !cardName || !cardNumber || !expiry || !cvv) {
      return NextResponse.json({ error: 'All card details are required.' }, { status: 400 });
    }

    if (!['basic', 'standard', 'premium'].includes(pkg)) {
      return NextResponse.json({ error: 'Invalid package selected.' }, { status: 400 });
    }

    // Only store last 4 digits
    const cardLast4 = cardNumber.replace(/\s/g, '').slice(-4);

    await connectDB();

    const order = await Order.create({
      userId: payload.id,
      package: pkg,
      cardName,
      cardLast4,
      amount: PACKAGE_PRICES[pkg],
      currency: 'CHF',
      status: 'active',
    });

    // Update user's package
    await User.findByIdAndUpdate(payload.id, { package: pkg, packageStatus: 'active' });

    return NextResponse.json({ message: `Successfully subscribed to ${pkg} plan!`, order: { id: order._id, package: order.package, amount: order.amount } }, { status: 201 });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const orders = await Order.find({ userId: payload.id }).sort({ createdAt: -1 });
    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
