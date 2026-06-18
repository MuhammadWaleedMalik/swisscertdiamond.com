import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';
import { getTokenFromRequest } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    let settings = await SiteSettings.findOne({});
    if (!settings) {
      settings = await SiteSettings.create({});
    }

    return NextResponse.json({ settings });
  } catch (error) {
    console.error('Get settings error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    await connectDB();

    let settings = await SiteSettings.findOne({});
    if (!settings) {
      settings = await SiteSettings.create(body);
    } else {
      if (body.contactEmail !== undefined) settings.contactEmail = body.contactEmail;
      if (body.contactPhone !== undefined) settings.contactPhone = body.contactPhone;
      if (body.address !== undefined) settings.address = body.address;
      await settings.save();
    }

    return NextResponse.json({ message: 'Settings updated successfully.', settings });
  } catch (error) {
    console.error('Patch settings error:', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
