/**
 * Activity controller
 *
 * Provides CRUD operations for pet activities. Each activity belongs to a pet and a user.
 * This file includes JSDoc comments for documentation and editor tooling.
 */

const Activity = require('../models/Activity');
const Pet = require('../models/Pet');

/**
 * Create a new activity for a pet.
 * @param {import('express').Request} req - Express request object. Expects `req.user` to be set by auth middleware and body to contain `pet`, `type`, `notes`, and `date`.
 * @param {import('express').Response} res - Express response object.
 */
exports.createActivity = async (req, res) => {
  try {
    const { pet: petId, type, notes, date } = req.body;

    // Ensure pet belongs to user
    const pet = await Pet.findOne({ _id: petId, owner: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found or not owned by user' });

    const activity = new Activity({ pet: petId, user: req.user._id, type, notes, date });
    await activity.save();

    res.status(201).json(activity);
  } catch (err) {
    console.error('createActivity error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Get recent activities for the authenticated user.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getActivitiesForUser = async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user._id }).populate('pet').sort({ date: -1 }).limit(50);
    res.json(activities);
  } catch (err) {
    console.error('getActivitiesForUser error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Get activities for a specific pet (must belong to the user).
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.getActivitiesForPet = async (req, res) => {
  try {
    const { petId } = req.params;
    const pet = await Pet.findOne({ _id: petId, owner: req.user._id });
    if (!pet) return res.status(404).json({ message: 'Pet not found or not owned by user' });

    const activities = await Activity.find({ pet: petId, user: req.user._id }).sort({ date: -1 }).limit(200);
    res.json(activities);
  } catch (err) {
    console.error('getActivitiesForPet error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Get a single activity by id (must belong to user).
 */
exports.getActivityById = async (req, res) => {
  try {
    const { id } = req.params;
    const activity = await Activity.findOne({ _id: id, user: req.user._id }).populate('pet');
    if (!activity) return res.status(404).json({ message: 'Activity not found' });
    return res.json(activity);
  } catch (err) {
    console.error('getActivityById error', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Update an activity. Only the owner can update.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.updateActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body;

    const activity = await Activity.findOneAndUpdate({ _id: id, user: req.user._id }, update, { new: true });
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    res.json(activity);
  } catch (err) {
    console.error('updateActivity error', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/**
 * Delete an activity belonging to the authenticated user.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
exports.deleteActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const activity = await Activity.findOneAndDelete({ _id: id, user: req.user._id });
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    res.json({ message: 'Activity deleted' });
  } catch (err) {
    console.error('deleteActivity error', err);
    res.status(500).json({ message: 'Server error' });
  }
};
