const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    medicineName: { type: String, required: true, trim: true },
    dosage: { type: String, required: true, trim: true },
    frequency: {
      type: String,
      required: true,
      enum: ['Once a day', 'daily', 'Twice', 'twice-daily', 'Weekly', 'weekly', 'Monthly', 'monthly', 'Custom'],
    },
    reminderTime: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    notes: { type: String, trim: true },
    imageUrl: { type: String, default: '' },
    takenStatus: { type: String, enum: ['pending', 'taken', 'missed'], default: 'pending' },
    logs: [
      {
        status: { type: String, enum: ['taken', 'missed'], required: true },
        date: { type: Date, required: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Medicine', medicineSchema);
