import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { companySchema } from './validator.js';
import {
  createCompany,
  getCompanies,
  getCompanyById,
  updateCompanyById,
  deleteCompanyById,
} from './controller.js';

const router = Router();

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', auth, validate(companySchema), createCompany);
router.put('/:id', auth, validate(companySchema), updateCompanyById);
router.delete('/:id', auth, deleteCompanyById);

export default router;
