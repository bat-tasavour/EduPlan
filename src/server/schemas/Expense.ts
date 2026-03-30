import mongoose, { Schema, Document } from 'mongoose';

export enum ExpenseCategory {
  TUITION = 'tuition',
  TRANSPORT = 'transport',
  BOOKS = 'books',
  MISC = 'misc',
}

export interface IExpense extends Document {
  userId: mongoose.Types.ObjectId;
  childId?: mongoose.Types.ObjectId;
  category: ExpenseCategory;
  amount: number;
  dueDate: Date;
  paid: boolean;
  note?: string;
  createdAt: Date;
}

const ExpenseSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  childId: { type: Schema.Types.ObjectId, ref: 'Child' },
  category: { 
    type: String, 
    enum: Object.values(ExpenseCategory), 
    required: true,
    default: ExpenseCategory.MISC 
  },
  amount: { type: Number, required: true },
  dueDate: { type: Date, required: true },
  paid: { type: Boolean, default: false },
  note: { type: String },
}, {
  timestamps: true,
});

// Force re-compilation of the model to ensure schema updates are applied in development
if (mongoose.models.Expense) {
  delete (mongoose.models as any).Expense;
}

export default mongoose.model<IExpense>('Expense', ExpenseSchema);
