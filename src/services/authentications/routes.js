import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { loginSchema, refreshTokenSchema } from './validator.js';
import { login, refreshToken, logout } from './controller.js';

const router = Router();

router.post('/', validate(loginSchema), login);
router.put('/', validate(refreshTokenSchema), refreshToken);
router.delete('/', auth, validate(refreshTokenSchema), logout);

export default router;
