import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const jobRepository = {
  async createJob({
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city = null,
    salary_min = null,
    salary_max = null,
    is_salary_visible = true,
    status = 'open',
    owner = null,
  }) {
    const id = `job-${nanoid(16)}`;

    try {
      const result = await pool.query(
        `INSERT INTO jobs (
          id, company_id, category_id, title, description,
          job_type, experience_level, location_type, location_city,
          salary_min, salary_max, is_salary_visible, status, owner
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        RETURNING id`,
        [
          id,
          company_id,
          category_id,
          title,
          description,
          job_type,
          experience_level,
          location_type,
          location_city,
          salary_min,
          salary_max,
          is_salary_visible,
          status,
          owner,
        ],
      );

      if (!result.rows.length) {
        throw new InvariantError('Lowongan gagal ditambahkan');
      }

      return result.rows[0].id;
    } catch (err) {
      if (err.code === '23503') {
        throw new InvariantError('Company atau category tidak ditemukan');
      }
      throw err;
    }
  },

  async getJobs({ title, companyName } = {}) {
    const conditions = [];
    const values = [];

    if (title && title.trim() !== '') {
      values.push(`%${title.trim()}%`);
      conditions.push(`j.title ILIKE $${values.length}`);
    }

    if (companyName && companyName.trim() !== '') {
      values.push(`%${companyName.trim()}%`);
      conditions.push(`c.name ILIKE $${values.length}`);
    }

    let query = `
      SELECT
        j.id, j.company_id, j.category_id, j.title, j.description,
        j.job_type, j.experience_level, j.location_type, j.location_city,
        j.salary_min, j.salary_max, j.status,
        c.name AS company_name
      FROM jobs j
      JOIN companies c ON j.company_id = c.id
    `;

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    const result = await pool.query(query, values);
    return result.rows;
  },

  async getJobsByCompanyId(companyId) {
    const result = await pool.query(
      `SELECT j.*, c.name AS company_name
       FROM jobs j
       JOIN companies c ON j.company_id = c.id
       WHERE j.company_id = $1`,
      [companyId],
    );
    return result.rows;
  },

  async getJobsByCategoryId(categoryId) {
    const result = await pool.query(
      `SELECT j.*, c.name AS company_name
       FROM jobs j
       JOIN companies c ON j.company_id = c.id
       WHERE j.category_id = $1`,
      [categoryId],
    );
    return result.rows;
  },

  async getJobById(id) {
    const result = await pool.query(
      `SELECT j.*, c.name AS company_name
       FROM jobs j
       JOIN companies c ON j.company_id = c.id
       WHERE j.id = $1`,
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Lowongan tidak ditemukan');
    }

    return result.rows[0];
  },

  async updateJobById(
    id,
    {
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city = null,
      salary_min = null,
      salary_max = null,
      is_salary_visible = true,
      status = 'open',
    },
  ) {
    try {
      const result = await pool.query(
        `UPDATE jobs SET
          company_id = $1,
          category_id = $2,
          title = $3,
          description = $4,
          job_type = $5,
          experience_level = $6,
          location_type = $7,
          location_city = $8,
          salary_min = $9,
          salary_max = $10,
          is_salary_visible = $11,
          status = $12,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = $13
        RETURNING id`,
        [
          company_id,
          category_id,
          title,
          description,
          job_type,
          experience_level,
          location_type,
          location_city,
          salary_min,
          salary_max,
          is_salary_visible,
          status,
          id,
        ],
      );

      if (!result.rows.length) {
        throw new NotFoundError('Gagal memperbarui lowongan. Id tidak ditemukan');
      }
    } catch (err) {
      if (err.code === '23503') {
        throw new InvariantError('Company atau category tidak ditemukan');
      }
      throw err;
    }
  },

  async deleteJobById(id) {
    const result = await pool.query(
      'DELETE FROM jobs WHERE id = $1 RETURNING id',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Lowongan gagal dihapus. Id tidak ditemukan');
    }
  },
};
