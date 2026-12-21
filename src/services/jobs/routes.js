import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { jobSchema } from './validator.js';
import {
  createJob,
  getJobs,
  getJobsByCompanyId,
  getJobsByCategoryId,
  getJobById,
  updateJobById,
  deleteJobById,
} from './controller.js';

const router = Router();

router.get('/', getJobs);
router.get('/company/:companyId', getJobsByCompanyId);
router.get('/category/:categoryId', getJobsByCategoryId);
router.get('/:id', getJobById);
router.post('/', auth, validate(jobSchema), createJob);
router.put('/:id', auth, validate(jobSchema), updateJobById);
router.delete('/:id', auth, deleteJobById);

export default router;
