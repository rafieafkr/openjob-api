import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import {
  getProfile,
  getProfileApplications,
  getProfileBookmarks,
} from './controller.js';

const router = Router();

router.use(auth);
router.get('/', getProfile);
router.get('/applications', getProfileApplications);
router.get('/bookmarks', getProfileBookmarks);

export default router;
