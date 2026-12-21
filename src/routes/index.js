import { Router } from 'express';
import userRoutes from '../services/users/routes.js';
import authenticationRoutes from '../services/authentications/routes.js';

const router = Router();

router.use('/users', userRoutes);
router.use('/authentications', authenticationRoutes);

export default router;
