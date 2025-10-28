const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const activityController = require('../controllers/activityController');

// All routes are protected
router.use(auth);

router.route('/:petId/activities')
  .post(activityController.createActivity)
  .get(activityController.getActivitiesForPet);

router.route('/:petId/activities/:id')
  .get(activityController.getActivityById)
  .put(activityController.updateActivity)
  .delete(activityController.deleteActivity);

router.get('/pet/:petId', activityController.getActivitiesForPet);

router.route('/:id')
  .put(activityController.updateActivity)
  .delete(activityController.deleteActivity);

module.exports = router;