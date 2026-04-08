const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true }, // E.g., "Back Squat"
    description: { type: String },
    logs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Log' }], // References workout logs
    mostRecentOneRepMax: { type: Number, default: 0 }, // The latest 1RM
    weightRanges: {
      '3RM': { type: Number, default: 0 }, // Max weight estimated for 1 rep
      '6RM': { type: Number, default: 0 }, // Max weight estimated for 5 reps
      '10RM': { type: Number, default: 0 } // Max weight estimated for 10 reps
    }
  });

  module.exports = mongoose.model('Exercise', exerciseSchema);