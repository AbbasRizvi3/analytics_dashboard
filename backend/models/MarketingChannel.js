import mongoose from 'mongoose';

const marketingChannelSchema = new mongoose.Schema({
  channel: {
    type: String,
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

export default mongoose.model('MarketingChannel', marketingChannelSchema);
