const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const uploadController = require('../controllers/uploadController');

// Configure multer for memory storage (for Cloudinary streaming)
const upload = multer({ storage: multer.memoryStorage() });

// Protected route
router.post('/', auth, upload.single('image'), uploadController.uploadImage);

module.exports = router;