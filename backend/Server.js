require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const path = require('path');

const profileRouter = require('./routes/profile');
const projectsRouter = require('./routes/projects');
const contactRouter = require('./routes/contact');

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*' // restrict in production
}));
app.use(express.json({ limit: '10kb' })); // limit payload size

// Simple rate limiter for API (adjust window and max per needs)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // limit each IP to 60 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', limiter);

// Serve static files (optional). Put files in backend/public if needed.
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/profile', profileRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/contact', contactRouter);

// Health
app.get('/health', (req, res) => res.json({ ok: true, time: new Date() }));

const PORT = process.env.PORT || 5000;

async function start() {
  // Connect to MongoDB if provided
  const uri = process.env.MONGO_URI;
  if (uri && /^mongodb(\+srv)?:\/\//i.test(uri)) {
    try {
      await mongoose.connect(process.env.MONGO_URI, { dbName: 'portfolio' });
      console.log('Connected to MongoDB');
    } catch (err) {
      console.error('MongoDB connection error:', err);
    }
  } else if (uri) {
    console.warn('MONGO_URI provided but invalid. Skipping DB connection.');
  } else {
    console.log('MONGO_URI not provided — running without DB');
  }

  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

start();
