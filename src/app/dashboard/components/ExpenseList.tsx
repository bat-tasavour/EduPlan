'use client';

import { useEffect } from 'react';
import { useExpenseStore } from '@/store/expenseStore';
import { useChildStore } from '@/store/childStore';
import { useAuthStore } from '@/store/authStore';
import { getCurrencySymbol } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, ReceiptText, Pencil, Calendar as CalendarIcon, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ExpenseModal } from './ExpenseModal';
import { 
  Tooltip, 
  TooltipContent, 
  TooltipTrigger 
} from '@/components/ui/tooltip';

export function ExpenseList() {
  const { user } = useAuthStore();
  const { expenses, isLoading, fetchExpenses, deleteExpense, togglePaid } = useExpenseStore();
  const { children, fetchChildren } = useChildStore();
  const symbol = getCurrencySymbol(user?.currency);

  useEffect(() => {
    fetchExpenses();
    fetchChildren();
  }, [fetchExpenses, fetchChildren]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteExpense(id);
        toast.success('Transaction removed');
      } catch (error) {
        toast.error('Failed to remove transaction');
      }
    }
  };

  const handleToggle = async (id: string) => {
    try {
      await togglePaid(id);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getChildName = (id?: string) => {
    if (!id || id === 'none') return 'Household';
    const child = children.find(c => c._id === id);
    return child ? child.name : 'Household';
  };

  if (isLoading && expenses.length === 0) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-24 w-full bg-white border border-slate-100 animate-pulse rounded-[2rem]" />
        ))}
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="py-20 text-center bg-white border border-slate-200 border-dashed rounded-[3rem]">
        <div className="mx-auto w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-6 shadow-inner">
          <ReceiptText className="h-10 w-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-black text-slate-900 text-center">No transactions found</h3>
        <p className="text-slate-500 max-w-xs mx-auto mt-2 font-medium text-center">
          Start building your history by adding your first expense.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[3rem] border border-slate-200/60 shadow-xl shadow-slate-200/30 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-none h-16">
              <TableHead className="w-[80px] pl-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</TableHead>
              <TableHead className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Asset & Entity</TableHead>
              <TableHead className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Value</TableHead>
              <TableHead className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Timeline</TableHead>
              <TableHead className="text-right pr-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((expense) => {
              const isOverdue = new Date(expense.dueDate) < new Date() && !expense.paid;
              return (
                <TableRow key={expense._id} className="group hover:bg-slate-50/80 transition-all duration-300 border-slate-100 h-24">
                  <TableCell className="pl-8">
                    <div className="relative flex items-center justify-center">
                      <Checkbox
                        checked={expense.paid}
                        onCheckedChange={() => handleToggle(expense._id)}
                        className="h-6 w-6 rounded-xl border-slate-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-300"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-12 w-12 rounded-2xl flex items-center justify-center font-black text-xs transition-transform duration-500 group-hover:rotate-6 shadow-sm",
                        expense.paid ? "bg-slate-100 text-slate-400" : "bg-primary/10 text-primary"
                      )}>
                        {expense.category[0].toUpperCase()}
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 capitalize text-base tracking-tight leading-tight">
                            {expense.category}
                          </span>
                          {expense.note && (
                            <Tooltip>
                              <TooltipTrigger render={<FileText className="h-3.5 w-3.5 text-slate-300 hover:text-primary transition-colors cursor-help" />} />
                              <TooltipContent className="rounded-xl bg-slate-900 text-white border-none p-3 max-w-xs">
                                <p className="text-xs font-medium leading-relaxed">{expense.note}</p>
                              </TooltipContent>
                            </Tooltip>
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <span className="h-1 w-1 bg-slate-300 rounded-full" />
                          {getChildName(expense.childId)}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className={cn(
                        "font-black text-lg tracking-tighter",
                        expense.paid ? "text-slate-400 line-through decoration-2" : "text-slate-900"
                      )}>
                        {symbol}{expense.amount.toLocaleString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <div className={cn(
                        "p-2 rounded-xl transition-colors",
                        isOverdue ? "bg-rose-50 text-rose-500" : "bg-slate-100 text-slate-500"
                      )}>
                        <CalendarIcon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700 tracking-tight">
                          {format(new Date(expense.dueDate), 'MMM dd, yyyy')}
                        </span>
                        <span className={cn(
                          "text-[9px] font-black uppercase tracking-[0.1em]",
                          isOverdue ? "text-rose-500" : "text-slate-400"
                        )}>
                          {isOverdue ? 'Overdue' : expense.paid ? 'Cleared' : 'Upcoming Schedule'}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-8">
                    <div className="flex items-center justify-end gap-2">
                      <ExpenseModal 
                        mode="edit" 
                        expense={expense} 
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 lg:group-hover:opacity-100 transition-all duration-300 text-slate-300 hover:text-primary hover:bg-primary/5 rounded-2xl h-10 w-10 border border-transparent hover:border-primary/10"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        }
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(expense._id)}
                        className="opacity-0 lg:group-hover:opacity-100 transition-all duration-300 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-2xl h-10 w-10 border border-transparent hover:border-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
