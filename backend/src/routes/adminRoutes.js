import express from 'express';
import { getDashboardAnalytics } from '../controllers/dashboardController.js';
import { getSettings, updateSettings } from '../controllers/settingController.js';
import { uploadImage, listUploadedImages } from '../controllers/mediaController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Analytics
router.get('/analytics', authenticate, getDashboardAnalytics);

// Settings
router.get('/settings', getSettings); // Public read for contact info & footer
router.put('/settings', authenticate, updateSettings);

// Media Uploads & Image Gallery
router.get('/media', authenticate, listUploadedImages);
router.post('/media/upload', authenticate, upload.single('image'), uploadImage);

export default router;
