'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ExpenseCategory, useExpenseStore, Expense } from '@/store/expenseStore';
import { useChildStore } from '@/store/childStore';
import { useAuthStore } from '@/store/authStore';
import { getCurrencySymbol } from '@/lib/utils';
import { Plus, Pencil, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface ExpenseModalProps {
  mode: 'add' | 'edit';
  expense?: Expense;
  trigger?: React.ReactElement;
}

export function ExpenseModal({ mode, expense, trigger }: ExpenseModalProps) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ExpenseCategory>(expense?.category || ExpenseCategory.MISC);
  const [amount, setAmount] = useState(expense?.amount.toString() || '');
  const [dueDate, setDueDate] = useState(expense?.dueDate ? new Date(expense.dueDate).toISOString().split('T')[0] : '');
  const [childId, setChildId] = useState<string>(expense?.childId || 'none');
  const [note, setNote] = useState(expense?.note || '');
  
  const { user } = useAuthStore();
  const { addExpense, updateExpense, isLoading } = useExpenseStore();
  const { children, fetchChildren } = useChildStore();
  const symbol = getCurrencySymbol(user?.currency);

  useEffect(() => {
    if (open) {
      fetchChildren();
      if (mode === 'edit' && expense) {
        setCategory(expense.category);
        setAmount(expense.amount.toString());
        setDueDate(new Date(expense.dueDate).toISOString().split('T')[0]);
        setChildId(expense.childId || 'none');
        setNote(expense.note || '');
      }
    }
  }, [open, fetchChildren, mode, expense]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !dueDate) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const expenseData = {
        category,
        amount: parseFloat(amount),
        dueDate: new Date(dueDate).toISOString(),
        childId: childId === 'none' ? undefined : childId,
        note: note.trim() || undefined,
      };

      if (mode === 'add') {
        await addExpense({ ...expenseData, paid: false });
        toast.success('Expense recorded successfully');
      } else if (mode === 'edit' && expense) {
        await updateExpense(expense._id, expenseData);
        toast.success('Expense updated successfully');
      }
      
      setOpen(false);
      if (mode === 'add') {
        setAmount('');
        setDueDate('');
        setCategory(ExpenseCategory.MISC);
        setChildId('none');
        setNote('');
      }
    } catch (error) {
      toast.error(mode === 'add' ? 'Failed to add expense' : 'Failed to update expense');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger || (
        <Button className="rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.02]">
          <Plus className="mr-2 h-4 w-4" /> Add Expense
        </Button>
      )} />
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto rounded-[32px] border-none shadow-2xl custom-scrollbar">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {mode === 'add' ? 'Record Expense' : 'Modify Transaction'}
            </DialogTitle>
            <DialogDescription className="text-slate-500 font-medium">
              {mode === 'add' 
                ? 'Document a new academic investment.' 
                : 'Update the details of this ledger entry.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-6">
            <div className="space-y-2">
              <Label htmlFor="child" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Entity / Child</Label>
              <Select
                value={childId}
                onValueChange={(val) => setChildId(val || 'none')}
              >
                <SelectTrigger className="w-full h-12 rounded-2xl bg-slate-50 border-slate-200 font-bold focus:bg-white transition-all">
                  <SelectValue placeholder="Select child (optional)" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="none">General Household</SelectItem>
                  {children.map((child) => (
                    <SelectItem key={child._id} value={child._id}>
                      {child.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Investment Category</Label>
              <Select
                value={category}
                onValueChange={(value) => value && setCategory(value as ExpenseCategory)}
              >
                <SelectTrigger className="w-full h-12 rounded-2xl bg-slate-50 border-slate-200 font-bold focus:bg-white transition-all">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value={ExpenseCategory.TUITION}>Tuition Fees</SelectItem>
                  <SelectItem value={ExpenseCategory.TRANSPORT}>Transport & Logisitics</SelectItem>
                  <SelectItem value={ExpenseCategory.BOOKS}>Books & Learning Materials</SelectItem>
                  <SelectItem value={ExpenseCategory.MISC}>Miscellaneous</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                  Value ({symbol})
                </Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="h-12 rounded-2xl bg-slate-50 border-slate-200 focus:bg-white font-black text-lg transition-all"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate" className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  className="h-12 rounded-2xl bg-slate-50 border-slate-200 focus:bg-white font-bold transition-all"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <Label htmlFor="note" className="text-xs font-black uppercase tracking-widest text-slate-400">Context / Note</Label>
                <span className="text-[10px] text-slate-400 font-bold italic">Optional</span>
              </div>
              <div className="relative group">
                <FileText className="absolute left-4 top-4 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Textarea
                  id="note"
                  placeholder="Add specific details about this expense..."
                  className="min-h-[100px] pl-11 pt-3.5 rounded-2xl bg-slate-50 border-slate-200 focus:bg-white transition-all resize-none font-medium text-sm leading-relaxed"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>
            </div>
          </div>
          <DialogFooter className="pt-2">
            <Button type="submit" className="w-full h-14 rounded-2xl text-base font-black shadow-xl shadow-primary/20" disabled={isLoading}>
              {isLoading ? 'Processing...' : mode === 'add' ? 'Commit to Ledger' : 'Confirm Updates'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
