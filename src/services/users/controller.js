import { userRepository } from './repository.js';
import { cacheService } from '../redis/cache-service.js';

export const createUser = async (req, res, next) => {
  try {
    const id = await userRepository.createUser(req.body);
    return res.status(201).json({
      status: 'success',
      message: 'User berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const cacheKey = `users:${req.params.id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: JSON.parse(cached),
      });
    } catch {
      const user = await userRepository.getUserById(req.params.id);
      await cacheService.set(cacheKey, JSON.stringify(user));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: user,
      });
    }
  } catch (err) {
    return next(err);
  }
};

export const updateUserById = async (req, res, next) => {
  try {
    await userRepository.updateUserById(req.params.id, req.body);
    await cacheService.delete(`users:${req.params.id}`);
    return res.status(200).json({
      status: 'success',
      message: 'User berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};
