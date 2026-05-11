// Importing packages
import { Router } from 'express';
import multer from 'multer';

// Importing controllers
import uploadController from '../controllers/upload.controller';

// Importing middlewares
import authMiddleware from '../middlewares/auth.middleware';

// Multer config — store file in memory buffer for S3 upload
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Defining router
const router = Router();

// Upload profile photo (requires auth)
router.post(
  '/profile-photo',
  authMiddleware,
  upload.single('profilePhoto'),
  uploadController.handleUploadProfilePhoto
);

export default router;
