import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import {
  createBookmark,
  getBookmarks,
  getBookmarkById,
  deleteBookmark,
} from './controller.js';

const bookmarkRoutes = Router();
bookmarkRoutes.get('/', auth, getBookmarks);

export const jobBookmarkRoutes = Router();
jobBookmarkRoutes.post('/:jobId/bookmark', auth, createBookmark);
jobBookmarkRoutes.get('/:jobId/bookmark/:id', auth, getBookmarkById);
jobBookmarkRoutes.delete('/:jobId/bookmark', auth, deleteBookmark);

export default bookmarkRoutes;
