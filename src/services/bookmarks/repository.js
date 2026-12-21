import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const bookmarkRepository = {
  async createBookmark({ userId, jobId }) {
    const id = `bookmark-${nanoid(16)}`;

    try {
      const result = await pool.query(
        'INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3) RETURNING id',
        [id, userId, jobId],
      );

      if (!result.rows.length) {
        throw new InvariantError('Bookmark gagal ditambahkan');
      }

      return result.rows[0].id;
    } catch (err) {
      if (err.code === '23505') {
        throw new InvariantError('Lowongan sudah di-bookmark');
      }
      if (err.code === '23503') {
        throw new NotFoundError('Lowongan tidak ditemukan');
      }
      throw err;
    }
  },

  async getBookmarksByUserId(userId) {
    const result = await pool.query(
      `SELECT b.id, b.user_id, b.job_id, b.created_at, j.title AS job_title
       FROM bookmarks b
       JOIN jobs j ON b.job_id = j.id
       WHERE b.user_id = $1`,
      [userId],
    );
    return result.rows;
  },

  async getBookmarkById(id, jobId) {
    const result = await pool.query(
      'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE id = $1 AND job_id = $2',
      [id, jobId],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Bookmark tidak ditemukan');
    }

    return result.rows[0];
  },

  async deleteBookmark({ userId, jobId }) {
    const result = await pool.query(
      'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
      [userId, jobId],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Bookmark gagal dihapus. Data tidak ditemukan');
    }
  },
};
