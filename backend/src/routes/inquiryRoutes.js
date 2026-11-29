import express from 'express';
import {
  getInquiries,
  createInquiry,
  updateInquiryStatus,
  deleteInquiry,
} from '../controllers/inquiryController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Public submission
router.post('/', createInquiry);

// Protected admin review
router.get('/', authenticate, getInquiries);
router.patch('/:id', authenticate, updateInquiryStatus);
router.delete('/:id', authenticate, deleteInquiry);

export default router;
