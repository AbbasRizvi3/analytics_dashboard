import express from 'express';
import KPI from '../models/KPI.js';

const router = express.Router();

// Get KPIs with optional date filtering
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = {};
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const kpis = await KPI.find(query).sort({ date: -1 }).limit(1);
    
    if (kpis.length === 0) {
      return res.status(404).json({ message: 'No KPIs found' });
    }
    
    res.json(kpis[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get KPIs with comparison data
router.get('/comparison', async (req, res) => {
  try {
    const { startDate, endDate, comparisonPeriod } = req.query;
    
    // Current period
    const currentQuery = {
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    };
    
    // Previous period (for comparison)
    const currentStart = new Date(startDate);
    const currentEnd = new Date(endDate);
    const periodLength = currentEnd - currentStart;
    
    let previousStart, previousEnd;
    
    if (comparisonPeriod === 'Previous Year') {
      previousStart = new Date(currentStart.getFullYear() - 1, currentStart.getMonth(), currentStart.getDate());
      previousEnd = new Date(currentEnd.getFullYear() - 1, currentEnd.getMonth(), currentEnd.getDate());
    } else {
      // Default to previous period of same length
      previousStart = new Date(currentStart.getTime() - periodLength);
      previousEnd = new Date(currentStart.getTime());
    }
    
    const previousQuery = {
      date: {
        $gte: previousStart,
        $lte: previousEnd
      }
    };
    
    const [currentKPI, previousKPI] = await Promise.all([
      KPI.findOne(currentQuery).sort({ date: -1 }),
      KPI.findOne(previousQuery).sort({ date: -1 })
    ]);
    
    if (!currentKPI) {
      return res.status(404).json({ message: 'No current period KPIs found' });
    }
    
    const result = {
      current: currentKPI,
      previous: previousKPI,
      changes: {
        ecommerceRevenue: {
          change: previousKPI ? parseFloat(((currentKPI.ecommerceRevenue - previousKPI.ecommerceRevenue) / previousKPI.ecommerceRevenue * 100).toFixed(2)) : 0,
          absolute: previousKPI ? currentKPI.ecommerceRevenue - previousKPI.ecommerceRevenue : 0
        },
        newCustomers: {
          change: previousKPI ? parseFloat(((currentKPI.newCustomers - previousKPI.newCustomers) / previousKPI.newCustomers * 100).toFixed(2)) : 0,
          absolute: previousKPI ? currentKPI.newCustomers - previousKPI.newCustomers : 0
        },
        repeatPurchaseRate: {
          change: previousKPI ? parseFloat(((currentKPI.repeatPurchaseRate - previousKPI.repeatPurchaseRate) / previousKPI.repeatPurchaseRate * 100).toFixed(2)) : 0,
          absolute: previousKPI ? parseFloat((currentKPI.repeatPurchaseRate - previousKPI.repeatPurchaseRate).toFixed(2)) : 0
        },
        averageOrderValue: {
          change: previousKPI ? parseFloat(((currentKPI.averageOrderValue - previousKPI.averageOrderValue) / previousKPI.averageOrderValue * 100).toFixed(2)) : 0,
          absolute: previousKPI ? parseFloat((currentKPI.averageOrderValue - previousKPI.averageOrderValue).toFixed(2)) : 0
        },
        ecommerceConversionRate: {
          change: previousKPI ? parseFloat(((currentKPI.ecommerceConversionRate - previousKPI.ecommerceConversionRate) / previousKPI.ecommerceConversionRate * 100).toFixed(2)) : 0,
          absolute: previousKPI ? parseFloat((currentKPI.ecommerceConversionRate - previousKPI.ecommerceConversionRate).toFixed(2)) : 0
        }
      }
    };
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
