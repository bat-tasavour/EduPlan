import Expense, { IExpense } from '@/server/schemas/Expense';
import dbConnect from '@/lib/db/mongodb';

export class ExpenseRepository {
  async findAllByUserId(userId: string) {
    await dbConnect();
    return Expense.find({ userId }).sort({ createdAt: -1 });
  }

  async findById(id: string) {
    await dbConnect();
    return Expense.findById(id);
  }

  async create(data: Partial<IExpense>) {
    await dbConnect();
    return Expense.create(data);
  }

  async update(id: string, data: Partial<IExpense>) {
    await dbConnect();
    return Expense.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    await dbConnect();
    return Expense.findByIdAndDelete(id);
  }
}

export const expenseRepository = new ExpenseRepository();
