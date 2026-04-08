const express = require('express');
const Log = require('../models/log');
const Exercise = require('../models/exercise');
const router = express.Router();

// Epley formula: 1RM = weight * (1 + reps / 30)
function calculateOneRepMax(weight, reps) {
  const w = parseFloat(weight);
  const r = parseInt(reps);

  if (isNaN(w) || isNaN(r) || r <= 0) return 0;

  return w * (1 + r / 30);
}

// Create a new log for an exercise
router.post('/:exerciseId', async (req, res) => {
  try {
    const { exerciseId } = req.params;
    const { weight, reps, rpe, date } = req.body; 

    if (!weight || !reps || !rpe) {
      return res.status(400).json({ message: 'Weight, reps, and RPE are required.' });
    }
    
    // Calculate the 1RM based on the single top set
    const oneRepMax = calculateOneRepMax(weight, reps);

    // Create the log
    const log = new Log({
      exerciseId,
      weight,
      reps,
      rpe,
      oneRepMax,
      date: date ? new Date(date) : new Date(), // Use the provided date or current date
    });

    await log.save();

    // Add the log reference to the exercise
    await Exercise.findByIdAndUpdate(exerciseId, { $push: { logs: log._id } });

    res.status(201).json(log);
  } catch (error) {
    res.status(400).json({ message: 'Error creating log', error });
  }
});

// Get all logs for a specific exercise
router.get('/:exerciseId', async (req, res) => {
  try {
    const { exerciseId } = req.params;
    const logs = await Log.find({ exerciseId });
    res.status(200).json(logs);
  } catch (error) {
    res.status(400).json({ message: 'Error fetching logs', error });
  }
});

// Delete a log by ID
router.delete('/:logId', async (req, res) => {
  try {
    const { logId } = req.params;

    // Find and delete the log
    const deletedLog = await Log.findByIdAndDelete(logId);
    if (!deletedLog) {
      return res.status(404).json({ message: 'Log not found.' });
    }

    // Remove log reference from associated exercise
    await Exercise.findByIdAndUpdate(deletedLog.exerciseId, {
      $pull: { logs: logId },
    });

    res.status(200).json({ message: 'Log deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting log', error });
  }
});

// Get all logs
router.get('/', async (req, res) => {
    try {
      const logs = await Log.find().populate('exerciseId', 'name'); // Fetches all logs and populates exercise name
      res.status(200).json(logs);
    } catch (error) {
      res.status(400).json({ message: 'Error fetching logs', error });
    }
  });

module.exports = router;