/**
 * Pet controller - manage pet profiles
 */

const Pet = require('../models/Pet');
const Activity = require('../models/Activity');

/**
 * Create a pet for the authenticated user.
 * Expects `name`, `species`, `breed`, `age`, `notes`, and optionally `imageUrl` in req.body.
 */
exports.createPet = async (req, res) => {
  try {
    const { name, species, breed, age, notes, imageUrl, public_id } = req.body;
    const pet = new Pet({ owner: req.user._id, name, species, breed, age, notes, imageUrl, public_id });
    await pet.save();
    return res.status(201).json(pet);
  } catch (err) {
    console.error('createPet error', err);
    return res.status(500).json({ error: true, message: 'Server error' });
  }
};

/**
 * Get all pets for the authenticated user.
 */
exports.getPetsForUser = async (req, res) => {
  try {
    const pets = await Pet.find({ owner: req.user._id }).sort({ createdAt: -1 });
    return res.json(pets);
  } catch (err) {
    console.error('getPetsForUser error', err);
    return res.status(500).json({ error: true, message: 'Server error' });
  }
};

/**
 * Get a single pet by id (must be owned by user).
 */
exports.getPetById = async (req, res) => {
  try {
    const pet = await Pet.findOne({ _id: req.params.id, owner: req.user._id });
    if (!pet) return res.status(404).json({ error: true, message: 'Pet not found' });
    return res.json(pet);
  } catch (err) {
    console.error('getPetById error', err);
    return res.status(500).json({ error: true, message: 'Server error' });
  }
};

/**
 * Update a pet (owner only).
 */
exports.updatePet = async (req, res) => {
  try {
    const update = req.body;
    const pet = await Pet.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, update, { new: true });
    if (!pet) return res.status(404).json({ error: true, message: 'Pet not found' });
    return res.json(pet);
  } catch (err) {
    console.error('updatePet error', err);
    return res.status(500).json({ error: true, message: 'Server error' });
  }
};

/**
 * Delete a pet and optionally its related activities. Ownership enforced.
 */
exports.deletePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!pet) return res.status(404).json({ error: true, message: 'Pet not found' });

    // Optionally remove related activities
    await Activity.deleteMany({ pet: pet._id, user: req.user._id });

    return res.json({ message: 'Pet deleted' });
  } catch (err) {
    console.error('deletePet error', err);
    return res.status(500).json({ error: true, message: 'Server error' });
  }
};
