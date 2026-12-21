import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import {
  createApplicationSchema,
  updateApplicationSchema,
} from './validator.js';
import {
  createApplication,
  getApplications,
  getApplicationById,
  getApplicationsByUserId,
  getApplicationsByJobId,
  updateApplicationStatus,
  deleteApplicationById,
} from './controller.js';

const router = Router();

router.use(auth);
router.post('/', validate(createApplicationSchema), createApplication);
router.get('/', getApplications);
router.get('/user/:userId', getApplicationsByUserId);
router.get('/job/:jobId', getApplicationsByJobId);
router.get('/:id', getApplicationById);
router.put('/:id', validate(updateApplicationSchema), updateApplicationStatus);
router.delete('/:id', deleteApplicationById);

export default router;
