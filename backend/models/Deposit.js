import mongoose from 'mongoose';

const depositSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  wallets: [String],
  initialAmount: { type: Number, required: true },
  currentAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'approved' }, // demo auto-approved
  lastGrowthDate: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model('Deposit', depositSchema);
