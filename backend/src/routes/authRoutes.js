import express from 'express';
import { login, getMe, updatePassword } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', authenticate, getMe);
router.put('/update-password', authenticate, updatePassword);

export default router;
