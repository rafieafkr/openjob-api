import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const companyRepository = {
  async createCompany({ name, location, description = null, owner = null }) {
    const id = `company-${nanoid(16)}`;
    const result = await pool.query(
      'INSERT INTO companies (id, name, location, description, owner) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [id, name, location, description, owner],
    );

    if (!result.rows.length) {
      throw new InvariantError('Perusahaan gagal ditambahkan');
    }

    return result.rows[0].id;
  },

  async getCompanies() {
    const result = await pool.query(
      'SELECT id, name, location, description, created_at, updated_at FROM companies',
    );
    return result.rows;
  },

  async getCompanyById(id) {
    const result = await pool.query(
      'SELECT id, name, location, description, created_at, updated_at FROM companies WHERE id = $1',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Perusahaan tidak ditemukan');
    }

    return result.rows[0];
  },

  async updateCompanyById(id, { name, location, description = null }) {
    const result = await pool.query(
      'UPDATE companies SET name = $1, location = $2, description = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING id',
      [name, location, description, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui perusahaan. Id tidak ditemukan');
    }
  },

  async deleteCompanyById(id) {
    const result = await pool.query(
      'DELETE FROM companies WHERE id = $1 RETURNING id',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Perusahaan gagal dihapus. Id tidak ditemukan');
    }
  },
};
