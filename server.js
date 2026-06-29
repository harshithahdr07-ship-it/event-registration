const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/events',        require('./routes/events'));
app.use('/api/registrations', require('./routes/registrations'));

// Health check
app.get('/', (req, res) => res.json({ message: 'Event Registration API running' }));

// Connect DB & start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => {
  console.error("MongoDB Connection Error:");
  console.error(err);
});