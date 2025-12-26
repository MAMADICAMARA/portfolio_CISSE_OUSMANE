import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// configure cloudinary from env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

router.post('/', requireAdmin, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Missing file' });
  const isVideo = req.file.mimetype.startsWith('video');
  const resource_type = isVideo ? 'video' : 'image';
  const folder = process.env.CLOUDINARY_FOLDER || 'portfolio';

  try {
    const streamUpload = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder, resource_type, eager_async: true },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(fileBuffer).pipe(uploadStream);
      });
    };

    const result = await streamUpload(req.file.buffer);
    res.json({ ok: true, result });
  } catch (err) {
    console.error('Upload failed', err);
    res.status(500).json({ error: 'Upload failed', details: err.message });
  }
});

export default router;
