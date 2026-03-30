import { NextRequest, NextResponse } from 'next/server';
import { expenseRepository } from '@/server/repositories/ExpenseRepository';
import { getUserIdFromRequest } from '@/lib/auth/getUserId';

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const expenses = await expenseRepository.findAllByUserId(userId);
    return NextResponse.json({ expenses }, { status: 200 });
  } catch (error: any) {
    console.error('GET expenses error:', error);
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
    const expense = await expenseRepository.create({
      ...body,
      userId,
    });

    return NextResponse.json({ expense }, { status: 201 });
  } catch (error: any) {
    console.error('POST expense error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
