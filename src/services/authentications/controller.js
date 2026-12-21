import { authenticationRepository } from './repository.js';
import { userRepository } from '../users/repository.js';
import { tokenManager } from '../../security/token-manager.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const id = await userRepository.verifyUserCredential(email, password);

    const accessToken = tokenManager.generateAccessToken({ id });
    const refreshToken = tokenManager.generateRefreshToken({ id });

    await authenticationRepository.addRefreshToken(refreshToken, id);

    return res.status(200).json({
      status: 'success',
      message: 'Authentication berhasil ditambahkan',
      data: {
        accessToken,
        refreshToken,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken: token } = req.body;

    await authenticationRepository.verifyRefreshToken(token);
    const { id } = tokenManager.verifyRefreshToken(token);

    const accessToken = tokenManager.generateAccessToken({ id });

    return res.status(200).json({
      status: 'success',
      message: 'Access Token berhasil diperbarui',
      data: { accessToken },
    });
  } catch (err) {
    return next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const { refreshToken: token } = req.body;

    await authenticationRepository.verifyRefreshToken(token);
    await authenticationRepository.deleteRefreshToken(token);

    return res.status(200).json({
      status: 'success',
      message: 'Refresh token berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
