/**
 * Upload controller - handles file upload and forwards to Cloudinary (optional)
 */

const streamifier = require('streamifier');
const cloudinary = require('../utils/cloudinary');

/**
 * Upload an image from memory (multer memoryStorage) to Cloudinary.
 * Expects `req.file` to be present.
 */
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const uploadStream = cloudinary.uploader.upload_stream({ folder: 'petpal' }, (error, result) => {
      if (error) {
        console.error('Cloudinary upload error', error);
        return res.status(500).json({ message: 'Upload failed' });
      }
      res.json({ imageUrl: result.secure_url, public_id: result.public_id });
    });

    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (err) {
    console.error('uploadImage error', err);
    res.status(500).json({ message: 'Server error' });
  }
};
