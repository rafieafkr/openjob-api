import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const documentRepository = {
  async createDocument({ userId, filename, originalName, mimeType, size }) {
    const id = `document-${nanoid(16)}`;
    const result = await pool.query(
      `INSERT INTO documents (id, user_id, filename, original_name, mime_type, size)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, user_id, filename, original_name, mime_type, size, created_at`,
      [id, userId, filename, originalName, mimeType, size],
    );

    if (!result.rows.length) {
      throw new InvariantError('Dokumen gagal disimpan');
    }

    return result.rows[0];
  },

  async getDocuments() {
    const result = await pool.query(
      `SELECT id, user_id, filename, original_name, mime_type, size, created_at
       FROM documents
       ORDER BY created_at DESC`,
    );
    return result.rows;
  },

  async getDocumentById(id) {
    const result = await pool.query(
      `SELECT id, user_id, filename, original_name, mime_type, size, created_at
       FROM documents
       WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Dokumen tidak ditemukan');
    }

    return result.rows[0];
  },

  async deleteDocumentById(id) {
    const result = await pool.query(
      'DELETE FROM documents WHERE id = $1 RETURNING id, filename',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Dokumen gagal dihapus. Id tidak ditemukan');
    }

    return result.rows[0];
  },
};
