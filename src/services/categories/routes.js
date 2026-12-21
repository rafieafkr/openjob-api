import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { categorySchema } from './validator.js';
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategoryById,
  deleteCategoryById,
} from './controller.js';

const router = Router();

router.get('/', getCategories);
router.get('/:id', getCategoryById);
router.post('/', auth, validate(categorySchema), createCategory);
router.put('/:id', auth, validate(categorySchema), updateCategoryById);
router.delete('/:id', auth, deleteCategoryById);

export default router;
