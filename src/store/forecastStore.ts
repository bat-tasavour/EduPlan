import { create } from 'zustand';
import { useExpenseStore, ExpenseCategory } from './expenseStore';

interface ForecastData {
  totalYearly: number;
  monthlyAverage: number;
  categoryBreakdown: Record<ExpenseCategory, number>;
  upcomingDues: number;
}

interface ForecastState {
  forecast: ForecastData | null;
  calculateForecast: () => void;
}

export const useForecastStore = create<ForecastState>((set) => ({
  forecast: null,

  calculateForecast: () => {
    const { expenses } = useExpenseStore.getState();
    
    if (expenses.length === 0) {
      set({
        forecast: {
          totalYearly: 0,
          monthlyAverage: 0,
          categoryBreakdown: {
            [ExpenseCategory.TUITION]: 0,
            [ExpenseCategory.TRANSPORT]: 0,
            [ExpenseCategory.BOOKS]: 0,
            [ExpenseCategory.MISC]: 0,
          },
          upcomingDues: 0,
        },
      });
      return;
    }

    const totalSpend = expenses.reduce((acc, exp) => acc + exp.amount, 0);
    const unpaidDues = expenses
      .filter((exp) => !exp.paid)
      .reduce((acc, exp) => acc + exp.amount, 0);

    const breakdown = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {} as Record<ExpenseCategory, number>);

    // Basic forecasting: 
    // If we have expenses for multiple months, we can average them.
    // For MVP, we'll just sum the current known expenses.
    
    set({
      forecast: {
        totalYearly: totalSpend, // Simplified for MVP
        monthlyAverage: totalSpend / 12,
        categoryBreakdown: {
          [ExpenseCategory.TUITION]: breakdown[ExpenseCategory.TUITION] || 0,
          [ExpenseCategory.TRANSPORT]: breakdown[ExpenseCategory.TRANSPORT] || 0,
          [ExpenseCategory.BOOKS]: breakdown[ExpenseCategory.BOOKS] || 0,
          [ExpenseCategory.MISC]: breakdown[ExpenseCategory.MISC] || 0,
        },
        upcomingDues: unpaidDues,
      },
    });
  },
}));
