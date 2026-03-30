import { create } from 'zustand';

export enum ExpenseCategory {
  TUITION = 'tuition',
  TRANSPORT = 'transport',
  BOOKS = 'books',
  MISC = 'misc',
}

export interface Expense {
  _id: string;
  userId: string;
  childId?: string;
  category: ExpenseCategory;
  amount: number;
  dueDate: string;
  paid: boolean;
  note?: string;
  createdAt: string;
}

interface ExpenseState {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  fetchExpenses: () => Promise<void>;
  addExpense: (expense: Partial<Expense>) => Promise<void>;
  updateExpense: (id: string, updates: Partial<Expense>) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  togglePaid: (id: string) => Promise<void>;
}

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: [],
  isLoading: false,
  error: null,

  fetchExpenses: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/expenses');
      if (!res.ok) throw new Error('Failed to fetch expenses');
      const data = await res.json();
      set({ expenses: data.expenses });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  addExpense: async (expense) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      if (!res.ok) throw new Error('Failed to add expense');
      const data = await res.json();
      set({ expenses: [data.expense, ...get().expenses] });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  updateExpense: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/expenses/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error('Failed to update expense');
      const data = await res.json();
      set({
        expenses: get().expenses.map((e) => (e._id === id ? data.expense : e)),
      });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteExpense: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete expense');
      set({
        expenses: get().expenses.filter((e) => e._id !== id),
      });
    } catch (error: any) {
      set({ error: error.message });
    } finally {
      set({ isLoading: false });
    }
  },

  togglePaid: async (id) => {
    const expense = get().expenses.find((e) => e._id === id);
    if (!expense) return;
    await get().updateExpense(id, { paid: !expense.paid });
  },
}));
