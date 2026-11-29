import express from 'express';
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getTestimonials);
router.post('/', authenticate, createTestimonial);
router.put('/:id', authenticate, updateTestimonial);
router.delete('/:id', authenticate, deleteTestimonial);

export default router;
