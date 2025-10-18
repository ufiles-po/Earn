import express from 'express';
import Deposit from '../models/Deposit.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create demo deposit (auto-approved)
router.post('/', protect, async (req, res) => {
  try {
    const { amount, wallets } = req.body;
    const deposit = await Deposit.create({
      userId: req.user._id,
      wallets,
      initialAmount: amount,
      currentAmount: amount,
      status: 'approved'
    });
    res.json(deposit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user deposits
router.get('/', protect, async (req, res) => {
  try {
    const deposits = await Deposit.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(deposits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
