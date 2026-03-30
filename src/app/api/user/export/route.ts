import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/mongodb';
import Expense from '@/server/schemas/Expense';
import Child from '@/server/schemas/Child';
import User from '@/server/schemas/User';
import { getUserIdFromRequest } from '@/lib/auth/getUserId';

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserIdFromRequest(req);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const [user, expenses, children] = await Promise.all([
      User.findById(userId).select('-passwordHash'),
      Expense.find({ userId }).sort({ createdAt: -1 }),
      Child.find({ userId }).sort({ createdAt: -1 }),
    ]);

    const exportData = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      user: {
        name: user?.name,
        email: user?.email,
        currency: user?.currency,
      },
      children: children.map(c => ({
        name: c.name,
        schoolName: c.schoolName,
        class: c.class,
      })),
      expenses: expenses.map(e => ({
        category: e.category,
        amount: e.amount,
        dueDate: e.dueDate,
        paid: e.paid,
        note: e.note,
        createdAt: e.createdAt,
      })),
    };

    return new NextResponse(JSON.stringify(exportData, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="eduplan-workspace-${new Date().toISOString().split('T')[0]}.json"`,
      },
    });
  } catch (error: any) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
