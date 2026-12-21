import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import { InvariantError, NotFoundError } from '../../exceptions/index.js';

export const categoryRepository = {
  async createCategory({ name }) {
    const id = `category-${nanoid(16)}`;
    const result = await pool.query(
      'INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING id',
      [id, name],
    );

    if (!result.rows.length) {
      throw new InvariantError('Kategori gagal ditambahkan');
    }

    return result.rows[0].id;
  },

  async getCategories() {
    const result = await pool.query(
      'SELECT id, name, created_at, updated_at FROM categories',
    );
    return result.rows;
  },

  async getCategoryById(id) {
    const result = await pool.query(
      'SELECT id, name, created_at, updated_at FROM categories WHERE id = $1',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Kategori tidak ditemukan');
    }

    return result.rows[0];
  },

  async updateCategoryById(id, { name }) {
    const result = await pool.query(
      'UPDATE categories SET name = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id',
      [name, id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui kategori. Id tidak ditemukan');
    }
  },

  async deleteCategoryById(id) {
    const result = await pool.query(
      'DELETE FROM categories WHERE id = $1 RETURNING id',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('Kategori gagal dihapus. Id tidak ditemukan');
    }
  },
};
