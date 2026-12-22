import { userRepository } from '../users/repository.js';
import { applicationRepository } from '../applications/repository.js';
import { bookmarkRepository } from '../bookmarks/repository.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await userRepository.getUserById(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};

export const getProfileApplications = async (req, res, next) => {
  try {
    const applications = await applicationRepository.getProfileApplicationsByUserId(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (err) {
    return next(err);
  }
};

export const getProfileBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await bookmarkRepository.getBookmarksByUserId(req.user.id);
    return res.status(200).json({
      status: 'success',
      data: { bookmarks },
    });
  } catch (err) {
    return next(err);
  }
};
