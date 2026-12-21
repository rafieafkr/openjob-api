import { userRepository } from './repository.js';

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
    const user = await userRepository.getUserById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};
