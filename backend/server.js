// Production-ready Express server for PetPal
// - Loads environment variables (dotenv)
// - Connects to MongoDB via ./config/db.js
// - Adds CORS with runtime-configurable origin
// - Serves a client React build if present (multiple candidate paths)
// - Loads API routes (uncomment or adjust to your route files)

require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const app = express();

// Basic sanity checks
if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET is not set. Make sure to set it in production.');
}

// Connect to MongoDB
connectDB();

// Middlewares
app.use(express.json({ limit: '10mb' }));

// CORS: allow the client origin configured in env in production,
// otherwise allow all origins in development.
const corsOptions = {
  origin: (() => {
    if (process.env.NODE_ENV === 'production') {
      return process.env.CLIENT_URL || process.env.VITE_API_URL || false;
    }
    // In development allow any origin (your frontend dev server)
    return true;
  })(),
  credentials: true,
};

app.use(cors(corsOptions));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/pets', require('./routes/pets'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/uploads', require('./routes/uploads'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

// Serve client build if present
const clientDistCandidates = [
  // common places depending on how you structure frontend
  path.join(__dirname, '..', 'frontend', 'dist'),
  path.join(__dirname, '..', 'frontend', 'build'),
  path.join(__dirname, '..', 'client', 'dist'),
  path.join(__dirname, '..', 'client', 'build'),
  path.join(__dirname, 'client', 'dist'),
  path.join(__dirname, 'client', 'build'),
];

let clientDistPath = null;
for (const p of clientDistCandidates) {
  if (fs.existsSync(p)) {
    clientDistPath = p;
    break;
  }
}

if (clientDistPath) {
  console.log('Serving client from', clientDistPath);
  app.use(express.static(clientDistPath));

  // All other GET requests should return the React app
  app.get('*', (req, res) => {
    const indexHtml = path.join(clientDistPath, 'index.html');
    if (fs.existsSync(indexHtml)) {
      res.sendFile(indexHtml);
    } else {
      res.status(404).send('Not found');
    }
  });
} else {
  console.log('No client build found. Skipping static serve.');
}

const PORT = parseInt(process.env.PORT, 10) || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT} (env=${process.env.NODE_ENV || 'development'})`);
});

module.exports = app;
