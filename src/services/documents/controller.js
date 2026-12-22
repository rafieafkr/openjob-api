import fs from 'node:fs';
import path from 'node:path';
import { documentRepository } from './repository.js';
import { uploadDir } from './upload.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const uploadDocument = async (req, res, next) => {
  try {
    if (req.invalidFileType) {
      throw new InvariantError('File is required and must be a PDF');
    }

    if (!req.file) {
      throw new InvariantError('File is required');
    }

    const doc = await documentRepository.createDocument({
      userId: req.user.id,
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
    });

    return res.status(201).json({
      status: 'success',
      message: 'Dokumen berhasil diunggah',
      data: {
        documentId: doc.id,
        filename: doc.filename,
        originalName: doc.original_name,
        size: doc.size,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getDocuments = async (req, res, next) => {
  try {
    const documents = await documentRepository.getDocuments();
    return res.status(200).json({
      status: 'success',
      data: { documents },
    });
  } catch (err) {
    return next(err);
  }
};

export const getDocumentById = async (req, res, next) => {
  try {
    const doc = await documentRepository.getDocumentById(req.params.id);
    const filePath = path.join(uploadDir, doc.filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundError('Berkas dokumen tidak ditemukan');
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${doc.original_name}"`);
    return res.sendFile(filePath);
  } catch (err) {
    return next(err);
  }
};

export const deleteDocumentById = async (req, res, next) => {
  try {
    const deleted = await documentRepository.deleteDocumentById(req.params.id);
    const filePath = path.join(uploadDir, deleted.filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.status(200).json({
      status: 'success',
      message: 'Dokumen berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
