import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import cron from 'node-cron';
import userRoutes from './routes/userRoutes.js';
import depositRoutes from './routes/depositRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import Deposit from './models/Deposit.js';
import { sendEmail } from './utils/mailer.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error', err));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/deposits', depositRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`🚀 Server running on port ${PORT}`));

// Cron: daily growth job (demo) - runs at midnight server time.
// For local testing change the schedule to '*/2 * * * *' to run every 2 minutes.
cron.schedule('0 0 * * *', async () => {
  console.log('🕒 Running daily demo growth job...');
  try {
    const today = new Date();
    const deposits = await Deposit.find({ status: 'approved' }).populate('userId');
    for (const dep of deposits) {
      if (!dep.lastGrowthDate || dep.lastGrowthDate.toDateString() !== today.toDateString()) {
        dep.currentAmount = (dep.currentAmount || dep.initialAmount) + 5;
        dep.lastGrowthDate = today;
        await dep.save();
        if (dep.userId && dep.userId.email) {
          await sendEmail(
            dep.userId.email,
            'Earnest Possibilities — Daily Demo Credit',
            `Hello ${dep.userId.username || dep.userId.email}, your demo deposit received +$5 today. New balance: $${dep.currentAmount}.`
          );
        }
        console.log(`💰 +$5 added to deposit ${dep._id}`);
      }
    }
    console.log('✅ Daily demo job finished');
  } catch (err) {
    console.error('❌ Error in cron job', err);
  }
});
