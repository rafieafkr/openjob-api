import { Router } from 'express';
import { auth } from '../../middlewares/auth.js';
import { upload } from './upload.js';
import {
  uploadDocument,
  getDocuments,
  getDocumentById,
  deleteDocumentById,
} from './controller.js';

const router = Router();

router.post('/', auth, upload.single('document'), uploadDocument);
router.get('/', getDocuments);
router.get('/:id', getDocumentById);
router.delete('/:id', auth, deleteDocumentById);

export default router;
