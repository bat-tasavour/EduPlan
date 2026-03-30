'use client';

import { ExpenseList } from '../components/ExpenseList';
import { ExpenseModal } from '../components/ExpenseModal';

export default function ExpensesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-2">History</h2>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">Expenses</h1>
          <p className="text-slate-500 font-medium mt-1">Detailed view of all your education-related spending.</p>
        </div>
        <ExpenseModal mode="add" />
      </div>

      <div className="pt-4">
        <ExpenseList />
      </div>
    </div>
  );
}
