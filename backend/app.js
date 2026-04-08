const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('../backend/routes/userRoutes');
const exerciseRoutes = require('../backend/routes/exerciseRoutes');
const logRoutes = require('../backend/routes/logRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/logs', logRoutes);

mongoose.connect('mongodb://localhost:27017/fitnessdb', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

  app.get('/', (req, res) => {
    res.send('API is running');
  });

  app.listen(PORT, () => console.log(`Server running on post ${PORT}`));