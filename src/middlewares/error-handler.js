import multer from 'multer';
import { ClientError } from '../exceptions/index.js';

export const errorHandler = (err, req, res, next) => {
  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'failed',
      message: 'Format JSON tidak valid',
    });
  }

  if (err instanceof multer.MulterError) {
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? 'File size exceeds 5MB limit'
      : err.message;
    return res.status(400).json({
      status: 'failed',
      message,
    });
  }

  console.error(err);
  return res.status(500).json({
    status: 'error',
    message: 'Terjadi kegagalan pada server kami',
  });
};
