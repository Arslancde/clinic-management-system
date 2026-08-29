const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: [true, 'Please add appointment date'],
    },
    time: {
      type: String,
      required: [true, 'Please add appointment time'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
    symptoms: {
      type: String,
      required: [true, 'Please describe your symptoms'],
    },
    prescription: {
      diagnosis: String,
      medicines: [
        {
          name: String,
          dosage: String,
          duration: String,
        },
      ],
      notes: String,
      prescribedAt: Date,
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Appointment', appointmentSchema);