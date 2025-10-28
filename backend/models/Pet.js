const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  species: { type: String },
  breed: { type: String },
  age: { type: Number },
  notes: { type: String },
  imageUrl: { type: String },
  public_id: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Pet', PetSchema);
