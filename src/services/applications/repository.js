import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const applicationRepository = {
  async createApplication({ user_id, job_id, status = 'pending' }) {
    const id = `application-${nanoid(16)}`;

    try {
      const result = await pool.query(
        `INSERT INTO applications (id, user_id, job_id, status)
         VALUES ($1, $2, $3, $4)
         RETURNING id, user_id, job_id, status, created_at, updated_at`,
        [id, user_id, job_id, status],
      );

      if (!result.rows.length) {
        throw new InvariantError('Lamaran gagal dikirim');
      }

      return result.rows[0];
    } catch (err) {
      if (err.code === '23505') {
        throw new InvariantError('Anda sudah melamar pada lowongan ini');
      }
      if (err.code === '23503') {
        throw new InvariantError('User atau job tidak ditemukan');
      }
      throw err;
    }
  },

  async getApplications() {
    const result = await pool.query(
      `SELECT
        a.id, a.user_id, a.job_id, a.status, a.created_at, a.updated_at,
        j.title AS job_title, j.job_type, j.experience_level,
        j.location_type, j.location_city, c.name AS company_name,
        u.name AS user_name
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       JOIN users u ON a.user_id = u.id`,
    );
    return result.rows;
  },

  async getApplicationById(id) {
    const result = await pool.query(
      'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE id = $1',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Lamaran tidak ditemukan');
    }

    return result.rows[0];
  },

  async getApplicationsByUserId(userId) {
    const result = await pool.query(
      'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE user_id = $1',
      [userId],
    );
    return result.rows;
  },

  async getProfileApplicationsByUserId(userId) {
    const result = await pool.query(
      `SELECT
        a.id, a.user_id, a.job_id, a.status, a.created_at, a.updated_at,
        j.title AS job_title, j.description AS job_description,
        j.job_type, j.experience_level, j.location_type, j.location_city,
        j.salary_min, j.salary_max, c.name AS company_name
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.user_id = $1`,
      [userId],
    );
    return result.rows;
  },

  async getApplicationsByJobId(jobId) {
    const result = await pool.query(
      'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE job_id = $1',
      [jobId],
    );
    return result.rows;
  },

  async updateApplicationStatus(id, status) {
    const result = await pool.query(
      `UPDATE applications
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, user_id, job_id`,
      [status, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui lamaran. Id tidak ditemukan');
    }

    return result.rows[0];
  },

  async deleteApplicationById(id) {
    const result = await pool.query(
      'DELETE FROM applications WHERE id = $1 RETURNING id, user_id, job_id',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Lamaran gagal dihapus. Id tidak ditemukan');
    }

    return result.rows[0];
  },
};
