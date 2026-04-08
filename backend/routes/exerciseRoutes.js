const express = require('express');
const Exercise = require('../models/exercise');
const router = express.Router();

// Creating a new excercise for a user

router.post('/', async (req, res) => {
  const { userId, name, description } = req.body;

  console.log('📥 Received POST /exercises with body:', req.body); // Add this line

  if (!userId || !name) {
    console.log('❌ Missing userId or name');
    return res.status(400).json({ message: 'userId and name are required' });
  }

  try {
    const exercise = new Exercise({ userId, name, description });
    await exercise.save();
    res.status(201).json(exercise);
  } catch (error) {
    console.error('❌ Error saving exercise:', error);
    res.status(500).json({ message: 'Server error', error });
  }
});

// Get all exercises for a user
router.get('/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      const exercises = await Exercise.find({ userId });
      res.status(200).json(exercises);
    } catch (error) {
      res.status(400).json({ message: 'Error fetching exercises', error });
    }
  });
  
  // Get a specific exercise by ID
  router.get('/exercise/:id', async (req, res) => {
    try {
      const exercise = await Exercise.findById(req.params.id).populate('logs');
      res.status(200).json(exercise);
    } catch (error) {
      res.status(400).json({ message: 'Error fetching exercise', error });
    }
  });

  // Example of getting all exercises (no parameters)
router.get('/', async (req, res) => {
  try {
    const exercises = await Exercise.find();
    res.status(200).json(exercises);
  } catch (error) {
    res.status(400).json({ message: 'Error fetching exercises', error });
  }
});
  
  // Delete an exercise by ID
  router.delete('/:id', async (req, res) => {
    try {
      const exercise = await Exercise.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: 'Exercise deleted', exercise });
    } catch (error) {
      res.status(400).json({ message: 'Error deleting exercise', error });
    }
  });
  
  module.exports = router;