import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Please provide the company name'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Please provide the job role'],
    trim: true,
  },
  platform: {
    type: String,
    required: [true, 'Please provide the platform where you applied'],
    trim: true,
  },
  jobDescription: {
    type: String,
    required: [true, 'Please provide the job description'],
  },
  status: {
    type: String,
    enum: ['Applied', 'Interviewing', 'Rejected', 'Offer'],
    default: 'Applied',
  },
  dateApplied: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
