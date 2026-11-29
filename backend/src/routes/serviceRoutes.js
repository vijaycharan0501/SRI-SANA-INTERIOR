import express from 'express';
import {
  getServices,
  getServiceById,
  updateService,
} from '../controllers/serviceController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getServiceById);
router.put('/:id', authenticate, updateService);

export default router;
