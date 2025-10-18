import express from 'express';
import Deposit from '../models/Deposit.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin: get all deposits
router.get('/deposits', protect, async (req, res) => {
  try {
    // In demo any authenticated user can view; in production protect by isAdmin
    const deposits = await Deposit.find().populate('userId', 'username email');
    res.json(deposits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: approve (demo just sets status)
router.post('/approve/:id', protect, async (req, res) => {
  try {
    const dep = await Deposit.findById(req.params.id);
    if (!dep) return res.status(404).json({ message: 'Not found' });
    dep.status = 'approved';
    await dep.save();
    res.json({ message: 'Approved' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: reject
router.post('/reject/:id', protect, async (req, res) => {
  try {
    const dep = await Deposit.findById(req.params.id);
    if (!dep) return res.status(404).json({ message: 'Not found' });
    dep.status = 'rejected';
    await dep.save();
    res.json({ message: 'Rejected' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
