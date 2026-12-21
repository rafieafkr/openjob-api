import { bookmarkRepository } from './repository.js';

export const createBookmark = async (req, res, next) => {
  try {
    const id = await bookmarkRepository.createBookmark({
      userId: req.user.id,
      jobId: req.params.jobId,
    });
    return res.status(201).json({
      status: 'success',
      message: 'Bookmark berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getBookmarks = async (req, res, next) => {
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

export const getBookmarkById = async (req, res, next) => {
  try {
    const bookmark = await bookmarkRepository.getBookmarkById(
      req.params.id,
      req.params.jobId,
    );
    return res.status(200).json({
      status: 'success',
      data: bookmark,
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteBookmark = async (req, res, next) => {
  try {
    await bookmarkRepository.deleteBookmark({
      userId: req.user.id,
      jobId: req.params.jobId,
    });
    return res.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
