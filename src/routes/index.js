import { Router } from 'express';
import userRoutes from '../services/users/routes.js';
import authenticationRoutes from '../services/authentications/routes.js';
import companyRoutes from '../services/companies/routes.js';
import categoryRoutes from '../services/categories/routes.js';
import jobRoutes from '../services/jobs/routes.js';

const router = Router();

router.use('/users', userRoutes);
router.use('/authentications', authenticationRoutes);
router.use('/companies', companyRoutes);
router.use('/categories', categoryRoutes);
router.use('/jobs', jobRoutes);

export default router;
