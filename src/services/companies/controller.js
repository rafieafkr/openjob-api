import { companyRepository } from './repository.js';

export const createCompany = async (req, res, next) => {
  try {
    const id = await companyRepository.createCompany(req.body);
    return res.status(201).json({
      status: 'success',
      message: 'Perusahaan berhasil ditambahkan',
      data: { id },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await companyRepository.getCompanies();
    return res.status(200).json({
      status: 'success',
      data: { companies },
    });
  } catch (err) {
    return next(err);
  }
};

export const getCompanyById = async (req, res, next) => {
  try {
    const company = await companyRepository.getCompanyById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: company,
    });
  } catch (err) {
    return next(err);
  }
};

export const updateCompanyById = async (req, res, next) => {
  try {
    await companyRepository.updateCompanyById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil diperbarui',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteCompanyById = async (req, res, next) => {
  try {
    await companyRepository.deleteCompanyById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil dihapus',
    });
  } catch (err) {
    return next(err);
  }
};
