import { Router } from 'express';
import userRoutes from '../services/users/routes.js';
import authenticationRoutes from '../services/authentications/routes.js';
import companyRoutes from '../services/companies/routes.js';
import categoryRoutes from '../services/categories/routes.js';
import jobRoutes from '../services/jobs/routes.js';
import applicationRoutes from '../services/applications/routes.js';
import bookmarkRoutes, { jobBookmarkRoutes } from '../services/bookmarks/routes.js';
import profileRoutes from '../services/profile/routes.js';
import documentRoutes from '../services/documents/routes.js';

const router = Router();

router.use('/users', userRoutes);
router.use('/authentications', authenticationRoutes);
router.use('/companies', companyRoutes);
router.use('/categories', categoryRoutes);
router.use('/jobs', jobBookmarkRoutes);
router.use('/jobs', jobRoutes);
router.use('/applications', applicationRoutes);
router.use('/bookmarks', bookmarkRoutes);
router.use('/profile', profileRoutes);
router.use('/documents', documentRoutes);

export default router;
