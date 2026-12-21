import { pool } from '../../utils/pool.js';
import { InvariantError } from '../../exceptions/index.js';

export const authenticationRepository = {
  async addRefreshToken(token, userId) {
    await pool.query(
      'INSERT INTO authentications (token, user_id) VALUES ($1, $2)',
      [token, userId],
    );
  },

  async verifyRefreshToken(token) {
    const result = await pool.query(
      'SELECT token FROM authentications WHERE token = $1',
      [token],
    );

    if (!result.rows.length) {
      throw new InvariantError('Refresh token tidak valid');
    }
  },

  async deleteRefreshToken(token) {
    await pool.query('DELETE FROM authentications WHERE token = $1', [token]);
  },
};
