import mongoose from 'mongoose';

const LeaveTypeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g., "Sick Leave", "Casual Leave"
  daysAllowed: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model('LeaveType', LeaveTypeSchema);
