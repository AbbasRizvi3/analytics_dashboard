import mongoose from 'mongoose';

const revenueOverTimeSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  revenue: {
    type: Number,
    required: true
  },
  conversionRate: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model('RevenueOverTime', revenueOverTimeSchema);
