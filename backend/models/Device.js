import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema({
  device: {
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

export default mongoose.model('Device', deviceSchema);
