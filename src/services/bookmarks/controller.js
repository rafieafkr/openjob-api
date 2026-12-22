import { bookmarkRepository } from './repository.js';
import { cacheService } from '../redis/cache-service.js';

export const createBookmark = async (req, res, next) => {
  try {
    const id = await bookmarkRepository.createBookmark({
      userId: req.user.id,
      jobId: req.params.jobId,
    });
    await cacheService.delete(`bookmarks:${req.user.id}`);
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
    const cacheKey = `bookmarks:${req.user.id}`;

    try {
      const cached = await cacheService.get(cacheKey);
      res.setHeader('X-Data-Source', 'cache');
      return res.status(200).json({
        status: 'success',
        data: { bookmarks: JSON.parse(cached) },
      });
    } catch {
      const bookmarks = await bookmarkRepository.getBookmarksByUserId(req.user.id);
      await cacheService.set(cacheKey, JSON.stringify(bookmarks));
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { bookmarks },
      });
    }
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
    await cacheService.delete(`bookmarks:${req.user.id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
