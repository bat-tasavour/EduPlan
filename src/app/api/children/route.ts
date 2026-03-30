import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/mongodb';
import Child from '@/server/schemas/Child';
import { getUserIdFromRequest } from '@/lib/auth/getUserId';

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const children = await Child.find({ userId });
    return NextResponse.json({ children }, { status: 200 });
  } catch (error: any) {
    console.error('GET children error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    await dbConnect();
    const child = await Child.create({
      ...body,
      userId,
    });

    return NextResponse.json({ child }, { status: 201 });
  } catch (error: any) {
    console.error('POST child error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
