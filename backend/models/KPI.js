import mongoose from 'mongoose';

const kpiSchema = new mongoose.Schema({
  ecommerceRevenue: {
    type: Number,
    required: true
  },
  newCustomers: {
    type: Number,
    required: true
  },
  repeatPurchaseRate: {
    type: Number,
    required: true
  },
  averageOrderValue: {
    type: Number,
    required: true
  },
  ecommerceConversionRate: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model('KPI', kpiSchema);
