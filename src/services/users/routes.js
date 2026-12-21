import { Router } from 'express';
import { validate } from '../../middlewares/validate.js';
import { createUserSchema } from './validator.js';
import { createUser, getUserById } from './controller.js';

const router = Router();

router.post('/', validate(createUserSchema), createUser);
router.get('/:id', getUserById);

export default router;
