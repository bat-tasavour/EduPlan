import mongoose, { Schema, Document } from 'mongoose';

export interface IChild extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  schoolName?: string;
  class?: string;
  createdAt: Date;
}

const ChildSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  schoolName: { type: String },
  class: { type: String },
}, {
  timestamps: true,
});

export default mongoose.models.Child || mongoose.model<IChild>('Child', ChildSchema);
