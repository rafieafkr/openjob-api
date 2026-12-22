import bcrypt from 'bcrypt';
import { nanoid } from 'nanoid';
import { pool } from '../../utils/pool.js';
import {
  InvariantError,
  NotFoundError,
  AuthenticationError,
} from '../../exceptions/index.js';

export const userRepository = {
  async checkEmailExists(email) {
    const result = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );

    if (result.rows.length > 0) {
      throw new InvariantError('Gagal menambahkan user. Email sudah digunakan.');
    }
  },

  async createUser({ name, email, password, role }) {
    await this.checkEmailExists(email);

    const id = `user-${nanoid(16)}`;
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [id, name, email, hashedPassword, role],
    );

    if (!result.rows.length) {
      throw new InvariantError('User gagal ditambahkan');
    }

    return result.rows[0].id;
  },

  async getUserById(id) {
    const result = await pool.query(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
      [id],
    );

    if (!result.rows.length) {
      throw new NotFoundError('User tidak ditemukan');
    }

    return result.rows[0];
  },

  async updateUserById(id, { name, email, role }) {
    try {
      const result = await pool.query(
        `UPDATE users
         SET name = $1, email = $2, role = COALESCE($3, role), updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING id`,
        [name, email, role ?? null, id],
      );

      if (!result.rows.length) {
        throw new NotFoundError('Gagal memperbarui user. Id tidak ditemukan');
      }
    } catch (err) {
      if (err.code === '23505') {
        throw new InvariantError('Gagal memperbarui user. Email sudah digunakan.');
      }
      throw err;
    }
  },

  async verifyUserCredential(email, password) {
    const result = await pool.query(
      'SELECT id, password FROM users WHERE email = $1',
      [email],
    );

    if (!result.rows.length) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }

    const { id, password: hashedPassword } = result.rows[0];
    const match = await bcrypt.compare(password, hashedPassword);

    if (!match) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }

    return id;
  },
};
