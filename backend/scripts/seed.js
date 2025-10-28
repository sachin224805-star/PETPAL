/**
 * Sample data seeder for PetPal
 *
 * Usage: set MONGO_URI in environment (or create .env) then run:
 *   node scripts/seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = require('../config/db');
const User = require('../models/User');
const Pet = require('../models/Pet');
const Activity = require('../models/Activity');

async function seed() {
  await connectDB();

  // Simple helpers
  const clear = async () => {
    await Activity.deleteMany({});
    await Pet.deleteMany({});
    await User.deleteMany({});
  };

  await clear();

  const password = await bcrypt.hash('password123', 10);
  const user = await User.create({ name: 'Demo User', email: 'demo@petpal.local', password });

  const pets = await Pet.create([
    { owner: user._id, name: 'Mochi', species: 'Cat', breed: 'Domestic Shorthair', age: 3, notes: 'Loves naps' },
    { owner: user._id, name: 'Buddy', species: 'Dog', breed: 'Beagle', age: 5, notes: 'Enjoys walks' },
  ]);

  const activities = [
    { pet: pets[0]._id, user: user._id, type: 'Feeding', notes: 'Wet food - 1/4 can', date: new Date() },
    { pet: pets[0]._id, user: user._id, type: 'Medication', notes: 'Vitamin dose', date: new Date() },
    { pet: pets[1]._id, user: user._id, type: 'Walk', notes: '30 minute walk', date: new Date() },
  ];

  await Activity.insertMany(activities);

  console.log('Seed complete. Created demo user:', user.email);
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed', err);
  process.exit(1);
});
