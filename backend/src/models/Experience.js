import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  description: { type: String },
  location: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Experience', ExperienceSchema);
