const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createPet, getPetsForUser, getPetById, updatePet, deletePet } = require('../controllers/petController');

// All routes are protected
router.use(auth);

router.route('/')
  .post(createPet)
  .get(getPetsForUser);

router.route('/:id')
  .get(getPetById)
  .put(updatePet)
  .delete(deletePet);

module.exports = router;