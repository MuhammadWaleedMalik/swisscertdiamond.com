import mongoose, { Schema, Document, models, model } from 'mongoose';

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  package: 'basic' | 'standard' | 'premium';
  cardName: string;
  cardLast4: string;
  amount: number;
  currency: string;
  status: 'pending' | 'active' | 'cancelled';
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    package: { type: String, enum: ['basic', 'standard', 'premium'], required: true },
    cardName: { type: String, required: true },
    cardLast4: { type: String, required: true, maxlength: 4 },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'CHF' },
    status: { type: String, enum: ['pending', 'active', 'cancelled'], default: 'active' },
  },
  { timestamps: true }
);

const Order = models.Order || model<IOrder>('Order', OrderSchema);
export default Order;
