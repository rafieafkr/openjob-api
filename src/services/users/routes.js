import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { createUserSchema, updateUserSchema } from './validator.js';
import { createUser, getUserById, updateUserById } from './controller.js';

const router = Router();

router.post('/', validate(createUserSchema), createUser);
router.get('/:id', getUserById);
router.put('/:id', auth, validate(updateUserSchema), updateUserById);

export default router;
