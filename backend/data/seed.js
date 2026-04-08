const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const Exercise = require('../models/exercise');
const Log = require('../models/log');

// const MONGO_URI = process.env.MONGO_URI || 'your_mongodb_connection_string_here';

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/fitnessdb', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));
  
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Exercise.deleteMany({});
    await Log.deleteMany({});
    console.log('Deleted existing data');

    // Create a test user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = new User({
      username: 'testuser',
      password: hashedPassword,
    });
    await user.save();
    console.log('Created test user');

    // Create some exercises for the user
    const exercise1 = new Exercise({
      userId: user._id,
      name: 'Bench Press',
      mostRecentOneRepMax: 100,
      weightRanges: {
        '1RM': 100,
        '5RM': 80,
        '10RM': 60,
      },
    });
    const exercise2 = new Exercise({
      userId: user._id,
      name: 'Squat',
      mostRecentOneRepMax: 150,
      weightRanges: {
        '1RM': 150,
        '5RM': 130,
        '10RM': 110,
      },
    });

    await exercise1.save();
    await exercise2.save();
    console.log('Created test exercises');

    // Create some logs for each exercise
    const log1 = new Log({
      exerciseId: exercise1._id,
      sets: 3,
      reps: [10, 8, 6],
      weights: [60, 70, 80],
      notes: 'Felt strong today',
      estimatedOneRepMax: 100,
    });
    const log2 = new Log({
      exerciseId: exercise1._id,
      sets: 3,
      reps: [10, 8, 6],
      weights: [65, 75, 85],
      notes: 'Progressing well',
      estimatedOneRepMax: 105,
    });

    const log3 = new Log({
      exerciseId: exercise2._id,
      sets: 3,
      reps: [5, 5, 5],
      weights: [120, 130, 140],
      notes: 'Tough session',
      estimatedOneRepMax: 150,
    });
    const log4 = new Log({
      exerciseId: exercise2._id,
      sets: 3,
      reps: [5, 5, 5],
      weights: [125, 135, 145],
      notes: 'Feeling good',
      estimatedOneRepMax: 155,
    });

    await log1.save();
    await log2.save();
    await log3.save();
    await log4.save();
    console.log('Created test logs');

    // Close the connection
    mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
};

seedData();