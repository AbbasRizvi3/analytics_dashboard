import express from 'express';
import State from '../models/State.js';

const router = express.Router();

// Get state revenue data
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
    
    const states = await State.find(query).sort({ revenue: -1 });
    res.json(states);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
