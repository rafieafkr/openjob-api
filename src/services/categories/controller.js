import { categoryRepository } from './repository.js';

export const createCategory = async (req, res, next) => {
  try {
    const id = await categoryRepository.createCategory(req.body);
    return res.status(201).json({
      status: 'success',
      message: 'Kategori berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryRepository.getCategories();
    return res.status(200).json({
      status: 'success',
      data: { categories },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const category = await categoryRepository.getCategoryById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: category,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateCategoryById = async (req, res, next) => {
  try {
    await categoryRepository.updateCategoryById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Kategori berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteCategoryById = async (req, res, next) => {
  try {
    await categoryRepository.deleteCategoryById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Kategori berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
