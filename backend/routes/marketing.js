import express from 'express';
import MarketingChannel from '../models/MarketingChannel.js';

const router = express.Router();

// Get marketing channel performance data
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let query = {};
    
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const channels = await MarketingChannel.find(query).sort({ revenue: -1 });
    res.json(channels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
