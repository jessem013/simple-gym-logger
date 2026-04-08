const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  exerciseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exercise',
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  sets: [
    {
      weight: Number,
      reps: Number,
      rpe: Number,
      estimatedOneRepMax: Number, // Store the per-set 1RM for analysis
    },
  ],
  // This field will store the single, highest 1RM from the entire workout session.
  // This is the value you will use for your progress graph.
  topOneRepMax: {
    type: Number,
  },
});

module.exports = mongoose.model('Log', logSchema);