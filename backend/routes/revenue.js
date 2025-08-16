import express from 'express';
import RevenueOverTime from '../models/RevenueOverTime.js';

const router = express.Router();

// Get revenue over time with filtering and breakdown
router.get('/over-time', async (req, res) => {
  try {
    const { startDate, endDate, breakdown = 'weekly' } = req.query;
    let query = {};
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    let revenueData = await RevenueOverTime.find(query).sort({ date: 1 });
    
    // Apply breakdown logic
    if (breakdown === 'weekly') {
      // Group by week
      const weeklyData = {};
      revenueData.forEach(item => {
        const weekStart = new Date(item.date);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        weekStart.setHours(0, 0, 0, 0);
        
        const weekKey = weekStart.toISOString().split('T')[0];
        
        if (!weeklyData[weekKey]) {
          weeklyData[weekKey] = {
            date: weekKey,
            revenue: 0,
            conversionRate: 0,
            count: 0
          };
        }
        
        weeklyData[weekKey].revenue += item.revenue;
        weeklyData[weekKey].conversionRate += item.conversionRate;
        weeklyData[weekKey].count += 1;
      });
      
      // Calculate averages
      revenueData = Object.values(weeklyData).map(week => ({
        date: week.date,
        revenue: week.revenue,
        conversionRate: week.count > 0 ? week.conversionRate / week.count : 0
      }));
    } else if (breakdown === 'monthly') {
      // Group by month
      const monthlyData = {};
      revenueData.forEach(item => {
        const monthKey = `${item.date.getFullYear()}-${String(item.date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = {
            date: monthKey,
            revenue: 0,
            conversionRate: 0,
            count: 0
          };
        }
        
        monthlyData[monthKey].revenue += item.revenue;
        monthlyData[monthKey].conversionRate += item.conversionRate;
        monthlyData[monthKey].count += 1;
      });
      
      // Calculate averages
      revenueData = Object.values(monthlyData).map(month => ({
        date: month.date,
        revenue: month.revenue,
        conversionRate: month.count > 0 ? month.conversionRate / month.count : 0
      }));
    }
    
    res.json(revenueData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
